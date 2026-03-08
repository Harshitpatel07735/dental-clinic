/** =============================================
 *  ZOD VALIDATION SCHEMAS
 *  ============================================= */
import { z } from "zod";

/** Appointment form — Step 1: Department */
export const departmentSchema = z.object({
    department: z.enum(["dental", "dermatology"], {
        required_error: "Please select a department",
    }),
});

/** Appointment form — Step 2: Service */
export const serviceSchema = z.object({
    service: z.string().min(1, "Please select a service"),
});

/** Appointment form — Step 3: Doctor */
export const doctorSchema = z.object({
    doctor: z.string().min(1, "Please select a doctor or 'Any Available'"),
});

/** Appointment form — Step 4: Date & time */
export const dateTimeSchema = z.object({
    date: z.string().min(1, "Please select a date"),
    time: z.string().min(1, "Please select a time slot"),
});

/** Appointment form — Step 5: Patient info */
export const patientInfoSchema = z.object({
    fullName: z.string().min(2, "Name must be at least 2 characters"),
    phone: z
        .string()
        .min(10, "Phone number must be at least 10 digits")
        .regex(/^[+]?[\d\s-]{10,15}$/, "Please enter a valid phone number"),
    email: z.string().email("Please enter a valid email address"),
    age: z.string().min(1, "Please enter your age"),
    gender: z.enum(["male", "female", "other", "prefer-not-to-say"], {
        required_error: "Please select your gender",
    }),
    firstVisit: z.enum(["yes", "no"], {
        required_error: "Please indicate if this is your first visit",
    }),
    concern: z.string().optional(),
    hearAboutUs: z.string().optional(),
});

/** Appointment form — Step 6: Confirmation */
export const confirmationSchema = z.object({
    agreeTerms: z.boolean().refine((val) => val === true, {
        message: "You must agree to the terms and conditions",
    }),
});

/** Full appointment schema */
export const fullAppointmentSchema = departmentSchema
    .merge(serviceSchema)
    .merge(doctorSchema)
    .merge(dateTimeSchema)
    .merge(patientInfoSchema)
    .merge(confirmationSchema);

export type AppointmentFormData = z.infer<typeof fullAppointmentSchema>;

/** Contact form schema */
export const contactFormSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email"),
    phone: z.string().min(10, "Phone number must be at least 10 digits"),
    subject: z.string().min(3, "Subject must be at least 3 characters"),
    message: z.string().min(10, "Message must be at least 10 characters"),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

/** Newsletter schema */
export const newsletterSchema = z.object({
    email: z.string().email("Please enter a valid email address"),
});

export type NewsletterFormData = z.infer<typeof newsletterSchema>;
