"use client";

import React, { useState } from "react";

type Props = {
  name?: string;
  answerName?: string;
  onRefresh?: () => void;
};

export default function CaptchaField({ name = "captcha", answerName = "captchaAnswer", onRefresh }: Props) {
  const [seed, setSeed] = useState(0);
  const first = Math.floor(Math.random() * 9) + 1;
  const second = Math.floor(Math.random() * 9) + 1;
  const answer = first + second;

  return (
    <label className="space-y-2 text-sm font-medium text-slate-700">
      <span>Captcha</span>
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
        <div className="font-semibold text-slate-900">What is {first} + {second}?</div>
        <button
          type="button"
          onClick={() => {
            setSeed((v) => v + 1);
            onRefresh?.();
          }}
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 transition hover:border-teal-500 hover:text-teal-700"
        >
          New
        </button>
      </div>
      <input name={name} required className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-teal-500" placeholder="Enter the answer" autoComplete="off" />
      <input type="hidden" name={answerName} value={answer} />
    </label>
  );
}
