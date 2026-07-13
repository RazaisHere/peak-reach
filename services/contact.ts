import type { ContactFormValues } from "@/lib/validations/contact";

export interface ContactSubmitResult {
  success: boolean;
  message: string;
}

/**
 * Submits contact form data. Replace with a real API endpoint when backend is ready.
 */
export async function submitContactForm(data: ContactFormValues): Promise<ContactSubmitResult> {
  // Simulate network request — wire to your API route or CRM integration
  await new Promise((resolve) => setTimeout(resolve, 800));

  if (process.env.NODE_ENV === "development") {
    console.info("[contact] Form submission:", data);
  }

  return {
    success: true,
    message: "Thank you! We'll be in touch within 24 hours.",
  };
}

export async function subscribeNewsletter(email: string): Promise<ContactSubmitResult> {
  await new Promise((resolve) => setTimeout(resolve, 600));

  if (process.env.NODE_ENV === "development") {
    console.info("[newsletter] Subscription:", email);
  }

  return {
    success: true,
    message: "You're subscribed! Check your inbox for a confirmation.",
  };
}
