"use server";

import { z } from "zod";

/* =============================================================================
   CONTACT FORM SERVER ACTION

   Handles form submission with Zod validation.
   Currently logs to console - future integration with Resend for email.
   ============================================================================= */

/* =============================================================================
   VALIDATION SCHEMA
   ============================================================================= */

const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;

const contactFormSchema = z.object({
  firstName: z
    .string()
    .min(2, { message: "First name must be at least 2 characters" })
    .max(50, { message: "First name must be less than 50 characters" }),
  lastName: z
    .string()
    .min(2, { message: "Last name must be at least 2 characters" })
    .max(50, { message: "Last name must be less than 50 characters" }),
  phone: z
    .string()
    .regex(phoneRegex, { message: "Please enter a valid phone number" }),
  email: z.string().email({ message: "Please enter a valid email address" }),
  service: z.string().min(1, { message: "Please select a service" }),
  preferredDate: z.string().optional(),
  message: z.string().optional(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

/* =============================================================================
   RESPONSE TYPE
   ============================================================================= */

export interface ContactFormResponse {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
}

/* =============================================================================
   SUBMIT CONTACT FORM ACTION
   ============================================================================= */

/**
 * Server action to handle contact form submissions
 *
 * @param formData - The form data to submit
 * @returns Promise<ContactFormResponse> - Success/error status with message
 *
 * @example
 * const result = await submitContactForm({
 *   firstName: "John",
 *   lastName: "Doe",
 *   phone: "(281) 555-0123",
 *   email: "john@example.com",
 *   service: "ac-repair",
 * });
 */
export async function submitContactForm(
  formData: ContactFormData
): Promise<ContactFormResponse> {
  try {
    // Validate form data
    const validatedData = contactFormSchema.safeParse(formData);

    if (!validatedData.success) {
      // Extract error messages from Zod v4 error format
      const errors: Record<string, string[]> = {};
      const flatErrors = validatedData.error.flatten();

      // Process field errors
      Object.entries(flatErrors.fieldErrors).forEach(([field, messages]) => {
        if (messages && messages.length > 0) {
          errors[field] = messages as string[];
        }
      });

      return {
        success: false,
        message: "Please fix the errors in the form.",
        errors,
      };
    }

    // Log form data (for development/debugging)
    console.log("=".repeat(60));
    console.log("CONTACT FORM SUBMISSION");
    console.log("=".repeat(60));
    console.log("Timestamp:", new Date().toISOString());
    console.log("Name:", `${validatedData.data.firstName} ${validatedData.data.lastName}`);
    console.log("Phone:", validatedData.data.phone);
    console.log("Email:", validatedData.data.email);
    console.log("Service:", validatedData.data.service);
    if (validatedData.data.preferredDate) {
      console.log("Preferred Date:", validatedData.data.preferredDate);
    }
    if (validatedData.data.message) {
      console.log("Message:", validatedData.data.message);
    }
    console.log("=".repeat(60));

    // TODO: Future integration with Resend for email
    // const { data, error } = await resend.emails.send({
    //   from: 'Diamond Aire Website <noreply@diamondairemechanical.com>',
    //   to: ['admin@diamondairemechanical.com'],
    //   subject: `New Quote Request: ${validatedData.data.service}`,
    //   html: generateEmailTemplate(validatedData.data),
    // });

    // Simulate slight delay for realistic UX
    await new Promise((resolve) => setTimeout(resolve, 500));

    return {
      success: true,
      message: "Thank you! We'll contact you shortly.",
    };
  } catch (error) {
    console.error("Contact form submission error:", error);

    return {
      success: false,
      message: "Something went wrong. Please call us at (281) 255-4141.",
    };
  }
}

/* =============================================================================
   EMAIL TEMPLATE (For future Resend integration)
   ============================================================================= */

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function generateEmailTemplate(data: ContactFormData): string {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #1E3A5F; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background: #f9f9f9; }
          .field { margin-bottom: 15px; }
          .label { font-weight: bold; color: #1E3A5F; }
          .value { margin-top: 5px; }
          .footer { padding: 20px; text-align: center; font-size: 12px; color: #666; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>New Quote Request</h1>
          </div>
          <div class="content">
            <div class="field">
              <div class="label">Name:</div>
              <div class="value">${data.firstName} ${data.lastName}</div>
            </div>
            <div class="field">
              <div class="label">Phone:</div>
              <div class="value"><a href="tel:${data.phone.replace(/[^0-9]/g, "")}">${data.phone}</a></div>
            </div>
            <div class="field">
              <div class="label">Email:</div>
              <div class="value"><a href="mailto:${data.email}">${data.email}</a></div>
            </div>
            <div class="field">
              <div class="label">Service Requested:</div>
              <div class="value">${data.service}</div>
            </div>
            ${data.preferredDate ? `
            <div class="field">
              <div class="label">Preferred Date:</div>
              <div class="value">${data.preferredDate}</div>
            </div>
            ` : ""}
            ${data.message ? `
            <div class="field">
              <div class="label">Message:</div>
              <div class="value">${data.message}</div>
            </div>
            ` : ""}
          </div>
          <div class="footer">
            <p>This email was sent from the Diamond Aire Mechanical website contact form.</p>
          </div>
        </div>
      </body>
    </html>
  `;
}
