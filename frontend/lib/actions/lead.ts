"use server";

import { pool } from "@/lib/db";
import { homepageQuoteSchema, contactEnquirySchema, quotePageSchema, sampleRequestSchema } from "@/lib/schemas/lead";

export async function submitQuoteAction(formData: {
  companyType: string;
  monthlyVolume: string;
  region: string;
  email: string;
  consent: boolean;
}) {
  try {
    const validated = homepageQuoteSchema.parse(formData);

    const query = `
      INSERT INTO leads (email, company_type, monthly_volume, region, source, consent)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING id;
    `;
    const values = [
      validated.email,
      validated.companyType,
      validated.monthlyVolume,
      validated.region,
      "homepage_quote",
      validated.consent,
    ];

    const result = await pool.query(query, values);
    return { success: true, id: result.rows[0].id };
  } catch (error: any) {
    console.error("submitQuoteAction error:", error);
    return {
      success: false,
      error: error.issues ? error.issues[0]?.message : error.message || "Failed to submit quote request",
    };
  }
}

export async function submitContactAction(formData: {
  fullName: string;
  companyName: string;
  email: string;
  phone?: string;
  message?: string;
}) {
  try {
    const validated = contactEnquirySchema.parse(formData);

    const query = `
      INSERT INTO leads (email, full_name, company_name, phone, message, source)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING id;
    `;
    const values = [
      validated.email,
      validated.fullName,
      validated.companyName,
      validated.phone || null,
      validated.message || null,
      "contact_page",
    ];

    const result = await pool.query(query, values);
    return { success: true, id: result.rows[0].id };
  } catch (error: any) {
    console.error("submitContactAction error:", error);
    return {
      success: false,
      error: error.issues ? error.issues[0]?.message : error.message || "Failed to submit contact enquiry",
    };
  }
}

export async function submitQuotePageAction(formData: {
  fullName: string;
  companyName: string;
  companyType: string;
  productInterest: string;
  monthlyVolume: string;
  region: string;
  email: string;
  phone: string;
  consent: boolean;
}) {
  try {
    const validated = quotePageSchema.parse(formData);

    const query = `
      INSERT INTO leads (email, full_name, company_name, company_type, monthly_volume, region, phone, message, source)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING id;
    `;
    const values = [
      validated.email,
      validated.fullName,
      validated.companyName,
      validated.companyType,
      validated.monthlyVolume,
      validated.region,
      validated.phone,
      `Product Interest: ${validated.productInterest}`,
      "quote_page",
    ];

    const result = await pool.query(query, values);
    return { success: true, id: result.rows[0].id };
  } catch (error: any) {
    console.error("submitQuotePageAction error:", error);
    return {
      success: false,
      error: error.issues ? error.issues[0]?.message : error.message || "Failed to submit quote request",
    };
  }
}

export async function submitSampleRequestAction(formData: {
  products: string[];
  companyName: string;
  useCase: string;
  city: string;
  address: string;
  fullName: string;
  email: string;
  phone: string;
  consent: boolean;
}) {
  try {
    const validated = sampleRequestSchema.parse(formData);

    const query = `
      INSERT INTO leads (email, full_name, company_name, phone, region, message, source)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING id;
    `;
    const values = [
      validated.email,
      validated.fullName,
      validated.companyName,
      validated.phone,
      "India",
      `Products to Sample: ${validated.products.join(", ")} | Use Case: ${validated.useCase} | City: ${validated.city} | Shipping Address: ${validated.address}`,
      "sample_page",
    ];

    const result = await pool.query(query, values);
    return { success: true, id: result.rows[0].id };
  } catch (error: any) {
    console.error("submitSampleRequestAction error:", error);
    return {
      success: false,
      error: error.issues ? error.issues[0]?.message : error.message || "Failed to submit sample request",
    };
  }
}
