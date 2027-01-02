"use client";

import { useActionState } from "react";
import { testMail } from "../actions";

/** Shows where enquiry emails go, with a button to check that they arrive. */
export function Alerts({ to }: { to: string[] }) {
  const [result, action, pending] = useActionState(testMail, null);
  return (
    <form action={action} className="alerts">
      <p>
        {to.length
          ? "New enquiries are emailed to " + to.join(", ") + "."
          : "Enquiry emails are off. Add SMTP_PASS in .env.local and restart the website."}
      </p>
      {to.length > 0 && (
        <button className="btn ink" disabled={pending}>
          {pending ? "Sending…" : "Send test email"}
        </button>
      )}
      {result && (
        <p
          role={result.ok ? "status" : "alert"}
          className={result.ok ? "success" : "error"}
        >
          {result.text}
        </p>
      )}
    </form>
  );
}
