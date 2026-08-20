import { z } from "zod";

export const homepageQuoteSchema = z.object({
  companyType: z.string().min(1, "Company type is required"),
  monthlyVolume: z.string().min(1, "Monthly volume is required"),
  region: z.string().min(1, "Region is required"),
  email: z.string().email("Please enter a valid work email address"),
});

export const contactEnquirySchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  companyName: z.string().min(1, "Company name is required"),
  email: z.string().email("Please enter a valid work email address"),
  phone: z.string().optional(),
  subject: z.string().optional(),
  message: z.string().optional(),
});

export type HomepageQuoteInput = z.infer<typeof homepageQuoteSchema>;
export type ContactEnquiryInput = z.infer<typeof contactEnquirySchema>;
