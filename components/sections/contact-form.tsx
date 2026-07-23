"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";

const schema = z.object({
  name: z.string().min(1, "Please share your name."),
  email: z.string().email("Please enter a valid email address."),
  subject: z.string().min(1, "Please add a subject."),
  message: z.string().min(1, "Please add a message."),
});

type FormValues = z.infer<typeof schema>;

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  async function onSubmit(values: FormValues) {
    setSubmitError(false);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error();
      setSubmitted(true);
    } catch {
      setSubmitError(true);
    }
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl border border-sage-soft bg-sage-mist/60 p-10 text-center"
      >
        <CheckCircle2 className="mx-auto h-10 w-10 text-sage" />
        <h2 className="mt-4 font-display text-2xl text-navy">
          Message sent.
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-soft">
          Thank you for reaching out — we&apos;ll respond as soon as we can.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="text-sm font-medium text-navy">
            Name
          </label>
          <input
            id="c-name"
            {...register("name")}
            className="mt-2 w-full rounded-2xl border border-blue-mist bg-cream/60 p-3 text-sm text-ink outline-none focus:border-blue-soft"
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="c-email" className="text-sm font-medium text-navy">
            Email
          </label>
          <input
            id="c-email"
            type="email"
            {...register("email")}
            className="mt-2 w-full rounded-2xl border border-blue-mist bg-cream/60 p-3 text-sm text-ink outline-none focus:border-blue-soft"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="c-subject" className="text-sm font-medium text-navy">
          Subject
        </label>
        <input
          id="c-subject"
          {...register("subject")}
          className="mt-2 w-full rounded-2xl border border-blue-mist bg-cream/60 p-3 text-sm text-ink outline-none focus:border-blue-soft"
        />
        {errors.subject && (
          <p className="mt-1 text-sm text-red-600">{errors.subject.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="c-message" className="text-sm font-medium text-navy">
          Message
        </label>
        <textarea
          id="c-message"
          rows={6}
          {...register("message")}
          className="mt-2 w-full rounded-2xl border border-blue-mist bg-cream/60 p-4 text-sm text-ink outline-none focus:border-blue-soft"
        />
        {errors.message && (
          <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>
        )}
      </div>

      {submitError && (
        <p className="text-sm text-red-600">
          Something went wrong sending your message. Please try again.
        </p>
      )}

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? "Sending…" : "Send Message"}
      </Button>
    </form>
  );
}
