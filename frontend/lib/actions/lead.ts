"use server";

import { pool } from "@/lib/db";
import { homepageQuoteSchema, contactEnquirySchema } from "@/lib/schemas/lead";

export async function submitQuoteAction(formData: {
  companyType: string;
  monthlyVolume: string;
  region: string;
  email: string;
}) {
  try {
    const validated = homepageQuoteSchema.parse(formData);

    const query = `
      INSERT INTO leads (email, company_type, monthly_volume, region, source)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING id;
    `;
    const values = [
      validated.email,
      validated.companyType,
      validated.monthlyVolume,
      validated.region,
      "homepage_quote",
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
