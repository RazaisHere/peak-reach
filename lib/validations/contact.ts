import { z } from "zod";

import { BUDGET_OPTIONS, SERVICE_OPTIONS } from "@/constants/contact";

export const contactFormSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  companyName: z.string().min(1, "Please enter your company name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  service: z.enum(SERVICE_OPTIONS, { message: "Please select a service" }),
  budget: z.enum(BUDGET_OPTIONS, { message: "Please select a budget range" }),
  website: z
    .string()
    .trim()
    .refine((val) => val === "" || z.string().url().safeParse(val).success, {
      message: "Please enter a valid URL",
    }),
  message: z.string().min(10, "Please tell us a bit more about your project"),
  privacyAccepted: z.boolean().refine((val) => val === true, {
    message: "You must agree to the Privacy Policy",
  }),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

export type NewsletterFormValues = z.infer<typeof newsletterSchema>;
