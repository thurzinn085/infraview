"use client";

import { useActionState } from "react";
import { createCertification, type CertificationActionState } from "./actions";

const initialState: CertificationActionState = { status: "idle", message: "" };
const buttonClass =
  "dashboard-interactive rounded-md bg-brand-700 px-4 py-2 text-sm font-medium text-white hover:bg-brand-800 focus:outline-none focus:ring-2 focus:ring-brand-600 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60";

export default function CertificationForm({ children }: { children: React.ReactNode }) {
  const [state, formAction, isPending] = useActionState(createCertification, initialState);

  return (
    <form action={formAction} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {children}
      <button className={buttonClass} type="submit" disabled={isPending}>
        {isPending ? "Registrando..." : "Registrar medições"}
      </button>
      {state.status !== "idle" && (
        <p
          className={`sm:col-span-2 lg:col-span-4 rounded-md p-3 text-sm ${
            state.status === "success"
              ? "border border-green-300 bg-green-50 text-green-900"
              : "border border-red-300 bg-red-50 text-red-900"
          }`}
          role={state.status === "success" ? "status" : "alert"}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}
