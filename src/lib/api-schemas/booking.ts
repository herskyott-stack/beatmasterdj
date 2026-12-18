// Schemas of the phone app's booking API. Client-safe: imports no server module.
import { z } from "zod/v4";

export const CatalogPackage = z.object({
  id: z.string(),
  name: z.string(),
  price: z.number(),
  description: z.string(),
  features: z.array(z.string()),
  featured: z.boolean(),
});

export const CatalogCategory = z.object({
  id: z.string(),
  title: z.string(),
  packages: z.array(CatalogPackage),
});

export const CatalogAddon = z.object({
  id: z.string(),
  name: z.string(),
  price: z.number(),
  description: z.string(),
  popular: z.boolean(),
});

export const Catalog = z.object({
  categories: z.array(CatalogCategory),
  addons: z.array(CatalogAddon),
  hstRate: z.number(),
  depositRate: z.number(),
  contact: z.object({
    phone: z.string(),
    email: z.string(),
    website: z.string(),
    privacyUrl: z.string(),
    termsUrl: z.string(),
  }),
});

export const ReviewList = z.object({
  rating: z.number(),
  count: z.number(),
  googleUrl: z.string(),
  note: z.string(),
  reviews: z.array(z.object({ id: z.string(), name: z.string(), event: z.string(), paragraphs: z.array(z.string()) })),
});

export const BookingCheckoutInput = z.object({
  packageId: z.string().min(1).max(80),
  addonIds: z.array(z.string().min(1).max(80)).max(12),
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80),
  email: z.email().max(200),
  phone: z.string().trim().min(7).max(40),
  eventDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  eventTime: z.string().trim().max(40).optional(),
  eventLocation: z.string().trim().min(1).max(300),
  eventType: z.string().trim().max(120).optional(),
  notes: z.string().trim().max(2000).optional(),
  // The typed full name on the service agreement; the box must be ticked.
  signature: z.string().trim().min(2).max(160),
  agreed: z.literal(true),
});

export const BookingCheckout = z.object({
  checkoutUrl: z.string(),
  sessionId: z.string(),
  subtotal: z.number(),
  hst: z.number(),
  total: z.number(),
  deposit: z.number(),
  balance: z.number(),
});

export const BookingPaymentStatus = z.object({ paid: z.boolean() });
