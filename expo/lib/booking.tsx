import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import { getCatalog, type GetCatalogOutput } from "@/lib/api.gen";
import { bookingTotals, type Totals } from "@/lib/totals";

export type Catalog = GetCatalogOutput;
export type Category = Catalog["categories"][number];
export type Package = Category["packages"][number];
export type Addon = Catalog["addons"][number];

export type Details = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  eventDate: string;
  eventTime: string;
  eventLocation: string;
  eventType: string;
  notes: string;
};

export type PendingPayment = {
  sessionId: string;
  checkoutUrl: string;
  deposit: number;
  balance: number;
  packageName: string;
};

type Draft = { packageId: string | null; addonIds: string[]; details: Details; pending: PendingPayment | null };

const emptyDetails: Details = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  eventDate: "",
  eventTime: "",
  eventLocation: "",
  eventType: "",
  notes: "",
};
const emptyDraft: Draft = { packageId: null, addonIds: [], details: emptyDetails, pending: null };
const STORAGE_KEY = "booking-draft-v1";

type CatalogState = { status: "loading" | "error"; data: null } | { status: "ready"; data: Catalog };

type BookingValue = {
  catalog: CatalogState;
  reloadCatalog: () => void;
  draft: Draft;
  selected: { category: Category; pkg: Package } | null;
  selectedAddons: Addon[];
  totals: Totals | null;
  choosePackage: (id: string) => void;
  toggleAddon: (id: string) => void;
  setDetails: (patch: Partial<Details>) => void;
  setPending: (pending: PendingPayment | null) => void;
  reset: () => void;
};

const BookingContext = createContext<BookingValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [catalog, setCatalog] = useState<CatalogState>({ status: "loading", data: null });
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const restored = useRef(false);

  const reloadCatalog = useCallback(() => {
    setCatalog({ status: "loading", data: null });
    getCatalog()
      .then((data) => setCatalog({ status: "ready", data }))
      .catch(() => setCatalog({ status: "error", data: null }));
  }, []);

  useEffect(() => {
    reloadCatalog();
  }, [reloadCatalog]);

  // A booking left half-way waits where it was.
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!raw) return;
        const saved = JSON.parse(raw) as Partial<Draft>;
        setDraft({
          packageId: typeof saved.packageId === "string" ? saved.packageId : null,
          addonIds: Array.isArray(saved.addonIds) ? saved.addonIds.filter((a) => typeof a === "string") : [],
          details: { ...emptyDetails, ...(saved.details ?? {}) },
          pending: saved.pending ?? null,
        });
      })
      .catch(() => {})
      .finally(() => {
        restored.current = true;
      });
  }, []);

  useEffect(() => {
    if (!restored.current) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(draft)).catch(() => {});
  }, [draft]);

  const value = useMemo<BookingValue>(() => {
    const data = catalog.data;
    let selected: BookingValue["selected"] = null;
    if (data && draft.packageId) {
      for (const category of data.categories) {
        const pkg = category.packages.find((p) => p.id === draft.packageId);
        if (pkg) selected = { category, pkg };
      }
    }
    const selectedAddons = data ? data.addons.filter((a) => draft.addonIds.includes(a.id)) : [];
    const totals =
      data && selected
        ? bookingTotals(
            selected.pkg.price + selectedAddons.reduce((sum, a) => sum + a.price, 0),
            data.hstRate,
            data.depositRate,
          )
        : null;
    return {
      catalog,
      reloadCatalog,
      draft,
      selected,
      selectedAddons,
      totals,
      choosePackage: (id) => setDraft((d) => (d.packageId === id ? d : { ...d, packageId: id, pending: null })),
      toggleAddon: (id) =>
        setDraft((d) => ({
          ...d,
          pending: null,
          addonIds: d.addonIds.includes(id) ? d.addonIds.filter((a) => a !== id) : [...d.addonIds, id],
        })),
      setDetails: (patch) => setDraft((d) => ({ ...d, details: { ...d.details, ...patch } })),
      setPending: (pending) => setDraft((d) => ({ ...d, pending })),
      reset: () => setDraft(emptyDraft),
    };
  }, [catalog, draft, reloadCatalog]);

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking(): BookingValue {
  const value = useContext(BookingContext);
  if (!value) throw new Error("useBooking needs BookingProvider");
  return value;
}
