"use client";

import { useState } from "react";
import { submitContact } from "@/app/contact/actions";
import CaptchaField from "@/components/contact/CaptchaField";

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setSuccessMessage("");
    setErrorMessage("");
    setIsSubmitting(true);
    try {
      const sent = await submitContact(formData);
      if (sent) {
        form.reset();
        setSuccessMessage("Thank you for contacting us. We will get back to you shortly.");
      } else {
        setErrorMessage("We were unable to send your message. Please try again later.");
      }
    } catch (error) {
      console.error(error);
      setErrorMessage("Something went wrong while sending your message. Please check your server settings and try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_24px_70px_rgba(15,23,42,0.08)] sm:p-8">
      <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />

      <div className="grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Name</span>
          <input
            name="name"
            required
            minLength={3}
            placeholder="Your full name"
            className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-200"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-slate-700">Company Name</span>
          <input
            name="company"
            placeholder="Your company"
            className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-200"
          />
        </label>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Email Address</span>
          <input
            name="email"
            type="email"
            required
            placeholder="you@company.com"
            className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-200"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-slate-700">Contact Number</span>
          <input
            name="phone"
            type="tel"
            inputMode="tel"
            pattern="[0-9]{10,15}"
            required
            minLength={10}
            maxLength={15}
            placeholder="8347079297"
            className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-200"
          />
        </label>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Country</span>
          <input
            name="country"
            required
            placeholder="India"
            className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-200"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-slate-700">Your Need</span>
          <input
            name="need"
            required
            placeholder="E.g. Scan to BIM, Revit Modeling"
            className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-200"
          />
        </label>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Project Type</span>
          <input
            name="projectType"
            required
            placeholder="Residential, Commercial, Industrial"
            className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-200"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-slate-700">Level of Development</span>
          <input
            name="lod"
            required
            placeholder="LOD 300, LOD 400, etc."
            className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-200"
          />
        </label>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Project Field</span>
          <input
            name="field"
            required
            placeholder="Architecture, MEP, Structure, Infrastructure"
            className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-200"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-slate-700">Describe Your Project</span>
          <textarea
            name="projectDetails"
            required
            minLength={20}
            rows={6}
            placeholder="Share your project scope, timeline, and goals."
            className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-200"
          />
        </label>
      </div>

      <CaptchaField />

      <div className="rounded-2xl border border-teal-100 bg-teal-50/70 p-4 text-sm text-slate-700">
        <div className="flex items-center gap-2 font-semibold text-teal-700">Simple verification enabled</div>
        <p className="mt-2 leading-6 text-slate-600">This lightweight captcha helps prevent spam while keeping the form simple.</p>
      </div>

      {successMessage ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
          {successMessage}
        </div>
      ) : null}

      {errorMessage ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900">
          {errorMessage}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-500"
      >
        {isSubmitting ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border border-white border-t-transparent" />
            Sending...
          </>
        ) : (
          "Send enquiry"
        )}
      </button>
    </form>
  );
}
