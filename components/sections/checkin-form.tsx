"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Lock, ShieldAlert } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const moods = [
  { value: "great", label: "Pretty good" },
  { value: "okay", label: "Okay, some ups and downs" },
  { value: "struggling", label: "Struggling a bit" },
  { value: "hard", label: "Having a really hard time" },
];

const supportOptions = [
  { value: "share", label: "I just wanted to share this" },
  { value: "resources", label: "Point me toward helpful resources" },
  { value: "counselor", label: "I'd like to talk to a counselor" },
  { value: "unsure", label: "I'm not sure yet" },
];

const schema = z
  .object({
    mood: z.string().min(1, "Please choose how you're feeling."),
    stressors: z.string().max(2000).optional(),
    support: z.string().min(1, "Please choose one option."),
    followUp: z.enum(["yes", "no"]),
    contactName: z.string().max(200).optional(),
    contactInfo: z.string().max(200).optional(),
  })
  .refine(
    (data) =>
      data.followUp === "no" ||
      (data.followUp === "yes" && data.contactInfo && data.contactInfo.trim().length > 0),
    {
      message: "Please share an email or phone number so we can follow up.",
      path: ["contactInfo"],
    },
  );

type FormValues = z.infer<typeof schema>;

export function CheckInForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      mood: "",
      stressors: "",
      support: "",
      followUp: "no",
      contactName: "",
      contactInfo: "",
    },
  });

  const followUp = watch("followUp");

  async function onSubmit(values: FormValues) {
    setSubmitError(false);
    try {
      const res = await fetch("/api/check-in", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Request failed");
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
          Thank you for sharing.
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-soft">
          {followUp === "yes"
            ? "Your check-in has been submitted, and someone from our team will follow up using the contact information you provided."
            : "Your check-in has been submitted anonymously. Sharing what's on your mind is a meaningful first step."}
        </p>
        <p className="mx-auto mt-4 max-w-md text-xs leading-relaxed text-ink-soft">
          If anything feels urgent right now, please don&apos;t wait for a
          response here — call or text{" "}
          <a href="tel:988" className="font-semibold text-blue">
            988
          </a>{" "}
          or reach out to a school counselor directly.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-10">
      <div className="rounded-3xl border border-blue-mist bg-blue-mist/30 p-6">
        <div className="flex gap-3">
          <Lock className="mt-0.5 h-5 w-5 shrink-0 text-blue" />
          <p className="text-sm leading-relaxed text-ink-soft">
            <strong className="text-navy">Your privacy matters.</strong> This
            check-in is anonymous by default — we don&apos;t collect your name
            or identify you unless you choose to share contact information for
            a follow-up. Responses are reviewed by our team to understand what
            students need; they are not monitored in real time, so please use
            988 or a school counselor directly for anything urgent.
          </p>
        </div>
      </div>

      <fieldset>
        <legend className="font-display text-xl text-navy">
          How are you feeling today?
        </legend>
        <Controller
          control={control}
          name="mood"
          render={({ field }) => (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {moods.map((mood) => (
                <button
                  key={mood.value}
                  type="button"
                  onClick={() => field.onChange(mood.value)}
                  aria-pressed={field.value === mood.value}
                  className={cn(
                    "rounded-2xl border px-5 py-4 text-left text-sm font-medium transition",
                    field.value === mood.value
                      ? "border-navy bg-navy text-cream"
                      : "border-blue-mist text-navy hover:border-blue-soft",
                  )}
                >
                  {mood.label}
                </button>
              ))}
            </div>
          )}
        />
        {errors.mood && (
          <p className="mt-2 text-sm text-red-600">{errors.mood.message}</p>
        )}
      </fieldset>

      <div>
        <label htmlFor="stressors" className="font-display text-xl text-navy">
          What has been most stressful recently?
        </label>
        <p className="mt-1 text-sm text-ink-soft">Optional — share as much or as little as you&apos;d like.</p>
        <textarea
          id="stressors"
          rows={5}
          {...register("stressors")}
          placeholder="You can write freely here — this is a safe, judgment-free space."
          className="mt-3 w-full rounded-2xl border border-blue-mist bg-cream/60 p-4 text-sm text-ink outline-none transition focus:border-blue-soft"
        />
      </div>

      <fieldset>
        <legend className="font-display text-xl text-navy">
          What support would help most right now?
        </legend>
        <Controller
          control={control}
          name="support"
          render={({ field }) => (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {supportOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => field.onChange(opt.value)}
                  aria-pressed={field.value === opt.value}
                  className={cn(
                    "rounded-2xl border px-5 py-4 text-left text-sm font-medium transition",
                    field.value === opt.value
                      ? "border-sage bg-sage-mist text-navy"
                      : "border-blue-mist text-navy hover:border-blue-soft",
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        />
        {errors.support && (
          <p className="mt-2 text-sm text-red-600">{errors.support.message}</p>
        )}
      </fieldset>

      <fieldset>
        <legend className="font-display text-xl text-navy">
          Would you like someone to follow up with you?
        </legend>
        <Controller
          control={control}
          name="followUp"
          render={({ field }) => (
            <div className="mt-4 flex gap-3">
              {(["no", "yes"] as const).map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => field.onChange(val)}
                  aria-pressed={field.value === val}
                  className={cn(
                    "flex-1 rounded-2xl border px-5 py-4 text-sm font-medium transition",
                    field.value === val
                      ? "border-navy bg-navy text-cream"
                      : "border-blue-mist text-navy hover:border-blue-soft",
                  )}
                >
                  {val === "yes" ? "Yes, please follow up" : "No, just sharing"}
                </button>
              ))}
            </div>
          )}
        />

        <AnimatePresence>
          {followUp === "yes" && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contactName" className="text-sm font-medium text-navy">
                    Name (optional)
                  </label>
                  <input
                    id="contactName"
                    {...register("contactName")}
                    className="mt-2 w-full rounded-2xl border border-blue-mist bg-cream/60 p-3 text-sm text-ink outline-none focus:border-blue-soft"
                  />
                </div>
                <div>
                  <label htmlFor="contactInfo" className="text-sm font-medium text-navy">
                    Email or phone number
                  </label>
                  <input
                    id="contactInfo"
                    {...register("contactInfo")}
                    className="mt-2 w-full rounded-2xl border border-blue-mist bg-cream/60 p-3 text-sm text-ink outline-none focus:border-blue-soft"
                  />
                  {errors.contactInfo && (
                    <p className="mt-2 text-sm text-red-600">
                      {errors.contactInfo.message}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </fieldset>

      <div className="rounded-3xl border border-sand/50 bg-sand/10 p-5">
        <div className="flex gap-3">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-ink-soft" />
          <p className="text-sm leading-relaxed text-ink-soft">
            This form is not monitored in real time and is not for
            emergencies. If you or someone else is in danger, call 911. For
            urgent support, call or text{" "}
            <a href="tel:988" className="font-semibold text-blue">988</a>.
          </p>
        </div>
      </div>

      {submitError && (
        <p className="text-sm text-red-600">
          Something went wrong submitting your check-in. Please try again.
        </p>
      )}

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? "Submitting…" : "Submit Anonymous Check-In"}
      </Button>
    </form>
  );
}
