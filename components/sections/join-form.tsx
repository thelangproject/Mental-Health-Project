"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const interestOptions = [
  "Volunteering at events",
  "Writing or research",
  "Card-making drives",
  "Suggesting an expert to interview",
  "Partnering as an organization",
  "Something else",
];

const schema = z.object({
  name: z.string().min(1, "Please share your name."),
  email: z.string().email("Please enter a valid email address."),
  grade: z.string().optional(),
  interests: z.array(z.string()).min(1, "Select at least one way to get involved."),
  message: z.string().max(2000).optional(),
});

type FormValues = z.infer<typeof schema>;

export function JoinForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", grade: "", interests: [], message: "" },
  });

  async function onSubmit(values: FormValues) {
    setSubmitError(false);
    try {
      const res = await fetch("/api/join", {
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
          Thanks for stepping up.
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-soft">
          We&apos;ve received your interest and will be in touch soon about
          next steps.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-8">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-navy">
            Name
          </label>
          <input
            id="name"
            {...register("name")}
            className="mt-2 w-full rounded-2xl border border-blue-mist bg-cream/60 p-3 text-sm text-ink outline-none focus:border-blue-soft"
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium text-navy">
            Email
          </label>
          <input
            id="email"
            type="email"
            {...register("email")}
            className="mt-2 w-full rounded-2xl border border-blue-mist bg-cream/60 p-3 text-sm text-ink outline-none focus:border-blue-soft"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="max-w-xs">
        <label htmlFor="grade" className="text-sm font-medium text-navy">
          Grade (optional)
        </label>
        <input
          id="grade"
          {...register("grade")}
          placeholder="e.g. Sophomore"
          className="mt-2 w-full rounded-2xl border border-blue-mist bg-cream/60 p-3 text-sm text-ink outline-none focus:border-blue-soft"
        />
      </div>

      <fieldset>
        <legend className="text-sm font-medium text-navy">
          How would you like to get involved?
        </legend>
        <Controller
          control={control}
          name="interests"
          render={({ field }) => (
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {interestOptions.map((opt) => {
                const checked = field.value.includes(opt);
                return (
                  <button
                    type="button"
                    key={opt}
                    onClick={() =>
                      field.onChange(
                        checked
                          ? field.value.filter((v) => v !== opt)
                          : [...field.value, opt],
                      )
                    }
                    aria-pressed={checked}
                    className={cn(
                      "rounded-2xl border px-4 py-3 text-left text-sm font-medium transition",
                      checked
                        ? "border-sage bg-sage-mist text-navy"
                        : "border-blue-mist text-navy hover:border-blue-soft",
                    )}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          )}
        />
        {errors.interests && (
          <p className="mt-2 text-sm text-red-600">
            {errors.interests.message}
          </p>
        )}
      </fieldset>

      <div>
        <label htmlFor="message" className="text-sm font-medium text-navy">
          Anything else you&apos;d like us to know? (optional)
        </label>
        <textarea
          id="message"
          rows={4}
          {...register("message")}
          className="mt-2 w-full rounded-2xl border border-blue-mist bg-cream/60 p-4 text-sm text-ink outline-none focus:border-blue-soft"
        />
      </div>

      {submitError && (
        <p className="text-sm text-red-600">
          Something went wrong submitting your form. Please try again.
        </p>
      )}

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? "Submitting…" : "Submit Interest Form"}
      </Button>
    </form>
  );
}
