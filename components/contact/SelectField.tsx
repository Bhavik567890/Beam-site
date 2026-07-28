"use client";

import React from "react";

type Props = React.SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
};

export default function SelectField({ label, children, ...props }: Props) {
  return (
    <label className="space-y-2 text-sm font-medium text-slate-700">
      <span>{label}</span>
      <select {...props} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-teal-500 focus:bg-white">
        {children}
      </select>
    </label>
  );
}
