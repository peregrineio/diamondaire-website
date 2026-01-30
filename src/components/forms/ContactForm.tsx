"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { trackFormSubmission } from "@/lib/analytics";
import { submitContactForm, type ContactFormData } from "@/app/actions/contact";
import { CONTACT_INFO } from "@/lib/constants/site";

/* =============================================================================
   FORM SCHEMA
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

type ContactFormValues = z.infer<typeof contactFormSchema>;

/* =============================================================================
   SERVICE OPTIONS
   ============================================================================= */

const SERVICE_OPTIONS = [
  { value: "ac-repair", label: "AC Repair" },
  { value: "ac-installation", label: "AC Installation" },
  { value: "ac-tune-up", label: "AC Tune-Up" },
  { value: "mini-split", label: "Mini Split" },
  { value: "heating-service", label: "Heating Service" },
  { value: "other", label: "Other" },
] as const;

/* =============================================================================
   CONTACT FORM COMPONENT
   ============================================================================= */

export interface ContactFormProps {
  showPreferredDate?: boolean;
  title?: string;
  subtitle?: string;
  className?: string;
  successTitle?: string;
  successMessage?: string;
}

export function ContactForm({
  showPreferredDate = false,
  title = "Request a Quote",
  subtitle = "Fill out the form below and we\u2019ll get back to you within 24 hours.",
  className,
  successTitle = "Thank You!",
  successMessage = "Your request has been submitted successfully. We\u2019ll contact you within 24 hours.",
}: ContactFormProps) {
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      service: "",
      preferredDate: "",
      message: "",
    },
  });

  async function onSubmit(data: ContactFormValues) {
    setIsSubmitting(true);

    try {
      const result = await submitContactForm(data as ContactFormData);

      if (result.success) {
        toast.success("Thank you! We\u2019ll contact you shortly.", {
          description: "We typically respond within 24 hours.",
          duration: 5000,
        });

        trackFormSubmission("contact_form", {
          service: data.service,
          has_preferred_date: !!data.preferredDate,
          has_message: !!data.message,
        });

        setIsSubmitted(true);

        setTimeout(() => {
          setIsSubmitted(false);
          form.reset();
        }, 5000);
      } else {
        toast.error(result.message || "Something went wrong.", {
          description: `Please try again or call us at ${CONTACT_INFO.phone}.`,
          duration: 6000,
        });

        if (result.errors) {
          Object.entries(result.errors).forEach(([field, messages]) => {
            form.setError(field as keyof ContactFormValues, {
              type: "server",
              message: messages[0],
            });
          });
        }
      }
    } catch (error) {
      console.error("Form submission error:", error);
      toast.error("Something went wrong. Please call us.", {
        description: `Call us directly at ${CONTACT_INFO.phone} for immediate assistance.`,
        duration: 6000,
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const today = new Date().toISOString().split("T")[0];

  /* ---- Shared input styling ---- */
  const inputClasses =
    "bg-gray-50/80 border-gray-200 rounded-lg font-body text-sm placeholder:text-muted-foreground/40 focus:border-primary/40 focus:ring-primary/10 transition-colors duration-200";

  return (
    <div className={className}>
      {/* Form Header */}
      <div className="mb-6">
        <h3 className="font-heading text-xl font-bold text-foreground mb-1.5">
          {title}
        </h3>
        <p className="font-body text-sm text-muted-foreground leading-relaxed">
          {subtitle}
        </p>
      </div>

      {/* Success Message */}
      {isSubmitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center justify-center py-14 text-center"
        >
          <div className="
            w-14 h-14 rounded-full
            bg-green-50 border border-green-100
            flex items-center justify-center mb-4
          ">
            <CheckCircle2 className="w-7 h-7 text-green-600" />
          </div>
          <h4 className="font-heading text-lg font-bold text-foreground mb-2">
            {successTitle}
          </h4>
          <p className="font-body text-sm text-muted-foreground max-w-sm leading-relaxed">
            {successMessage}
          </p>
        </motion.div>
      ) : (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {/* Name Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-heading text-xs font-medium text-foreground/70">
                      First Name *
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="John"
                        {...field}
                        className={inputClasses}
                        disabled={isSubmitting}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="lastName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-heading text-xs font-medium text-foreground/70">
                      Last Name *
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Doe"
                        {...field}
                        className={inputClasses}
                        disabled={isSubmitting}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Phone */}
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-heading text-xs font-medium text-foreground/70">
                    Phone Number *
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="tel"
                      placeholder="(281) 555-0123"
                      {...field}
                      className={inputClasses}
                      disabled={isSubmitting}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Email */}
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-heading text-xs font-medium text-foreground/70">
                    Email Address *
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="john@example.com"
                      {...field}
                      className={inputClasses}
                      disabled={isSubmitting}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Service Select */}
            <FormField
              control={form.control}
              name="service"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-heading text-xs font-medium text-foreground/70">
                    Service Needed *
                  </FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    disabled={isSubmitting}
                  >
                    <FormControl>
                      <SelectTrigger className={`${inputClasses} w-full`}>
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {SERVICE_OPTIONS.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Preferred Date */}
            {showPreferredDate && (
              <FormField
                control={form.control}
                name="preferredDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-heading text-xs font-medium text-foreground/70">
                      Preferred Date (Optional)
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="date"
                        min={today}
                        {...field}
                        className={inputClasses}
                        disabled={isSubmitting}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            {/* Message */}
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-heading text-xs font-medium text-foreground/70">
                    Message (Optional)
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Tell us about your HVAC needs..."
                      className={`${inputClasses} min-h-[100px] resize-none`}
                      {...field}
                      disabled={isSubmitting}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="
                group w-full flex items-center justify-center gap-2
                h-12 rounded-lg
                bg-diamond-gold hover:bg-diamond-gold/90
                text-diamond-dark-blue
                font-heading font-semibold text-sm
                transition-all duration-300
                shadow-sm hover:shadow-[0_4px_16px_rgba(255,215,0,0.25)]
                disabled:opacity-50 disabled:cursor-not-allowed
              "
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Submitting...
                </span>
              ) : (
                <>
                  Request a Quote
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </>
              )}
            </button>

            {/* Privacy Note */}
            <p className="font-body text-[11px] text-muted-foreground/50 text-center leading-relaxed pt-1">
              By submitting this form, you agree to be contacted about your
              service request. We respect your privacy and will never share
              your information.
            </p>
          </form>
        </Form>
      )}
    </div>
  );
}

ContactForm.displayName = "ContactForm";

export default ContactForm;
