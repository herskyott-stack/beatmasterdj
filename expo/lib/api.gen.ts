// lovable-skill: expo-backend-api@14. Generated from src/routes/api/public/ by `bun run gen:api`; do not edit.
import { api, setTokenProvider } from "./lovable-api";
import { getAccessToken } from "./api-auth";

export { ApiError } from "./lovable-api";

setTokenProvider(getAccessToken);

export interface CreateBookingCheckoutInput {
  packageId: string;
  /**
   * @maxItems 12
   */
  addonIds: string[];
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  eventDate: string;
  eventTime?: string;
  eventLocation: string;
  eventType?: string;
  notes?: string;
  signature: string;
  agreed: true;
}
export interface CreateBookingCheckoutOutput {
  checkoutUrl: string;
  sessionId: string;
  subtotal: number;
  hst: number;
  total: number;
  deposit: number;
  balance: number;
}
/** Signs the service agreement and opens a Stripe checkout for the 50% deposit. */
export function createBookingCheckout(input: CreateBookingCheckoutInput): Promise<CreateBookingCheckoutOutput> {
  return api.post<CreateBookingCheckoutOutput>(`/api/public/booking-checkout`, input);
}

export interface GetBookingPaymentStatusInput {
  sessionId: string;
}
export interface GetBookingPaymentStatusOutput {
  paid: boolean;
}
export function getBookingPaymentStatus(input: GetBookingPaymentStatusInput): Promise<GetBookingPaymentStatusOutput> {
  return api.get<GetBookingPaymentStatusOutput>(`/api/public/booking-status` + "?input=" + encodeURIComponent(JSON.stringify(input)));
}

export interface GetCatalogOutput {
  categories: {
    id: string;
    title: string;
    packages: {
      id: string;
      name: string;
      price: number;
      description: string;
      features: string[];
      featured: boolean;
    }[];
  }[];
  addons: {
    id: string;
    name: string;
    price: number;
    description: string;
    popular: boolean;
  }[];
  hstRate: number;
  depositRate: number;
  contact: {
    phone: string;
    email: string;
    website: string;
    privacyUrl: string;
    termsUrl: string;
  };
}
/** Packages, add-ons and deposit rules: the same ones the website sells. */
export function getCatalog(): Promise<GetCatalogOutput> {
  return api.get<GetCatalogOutput>(`/api/public/catalog`);
}

export interface ListReviewsOutput {
  rating: number;
  count: number;
  googleUrl: string;
  note: string;
  reviews: {
    id: string;
    name: string;
    event: string;
    paragraphs: string[];
  }[];
}
/** The Google reviews shown on the website, newest first, word for word. */
export function listReviews(): Promise<ListReviewsOutput> {
  return api.get<ListReviewsOutput>(`/api/public/reviews`);
}
