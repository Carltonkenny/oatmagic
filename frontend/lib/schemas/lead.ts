import { z } from "zod";

export const homepageQuoteSchema = z.object({
  companyType: z.string().min(1, "Company type is required"),
  monthlyVolume: z.string().min(1, "Monthly volume is required"),
  region: z.string().min(1, "Region is required"),
  email: z.string().email("Please enter a valid work email address"),
  consent: z.boolean().refine((val) => val === true, "You must agree to the privacy policy."),
});

export const contactEnquirySchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  companyName: z.string().min(1, "Company name is required"),
  email: z.string().email("Please enter a valid work email address"),
  phone: z.string().optional(),
  subject: z.string().optional(),
  message: z.string().optional(),
});

export const quotePageSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  companyName: z.string().min(1, "Company name is required"),
  companyType: z.string().min(1, "Company type is required"),
  productInterest: z.string().min(1, "Product interest is required"),
  monthlyVolume: z.string().min(1, "Monthly volume is required"),
  region: z.string().min(1, "Region is required"),
  email: z.string().email("Please enter a valid work email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  consent: z.boolean().refine((val) => val === true, "Consent is required"),
});

export const sampleRequestSchema = z.object({
  products: z.array(z.string()).min(1, "Select at least one product"),
  companyName: z.string().min(1, "Company name is required"),
  useCase: z.string().min(1, "Use case is required"),
  city: z.string().min(2, "City must be at least 2 characters"),
  address: z.string().min(5, "Address must be at least 5 characters"),
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid work email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  consent: z.boolean().refine((val) => val === true, "Consent is required"),
});

export type HomepageQuoteInput = z.infer<typeof homepageQuoteSchema>;
export type ContactEnquiryInput = z.infer<typeof contactEnquirySchema>;
export type QuotePageInput = z.infer<typeof quotePageSchema>;
export type SampleRequestInput = z.infer<typeof sampleRequestSchema>;
