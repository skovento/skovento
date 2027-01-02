"use client";

import { Mail, MailWarning } from "lucide-react";
import { useActionState } from "react";
import { testMail } from "../actions";

/** Shows where enquiry emails go, with a button to check that they arrive. */
export function Alerts({ to }: { to: string[] }) {
  const [result, action, pending] = useActionState(testMail, null);
  return (
    <form action={action} className="alerts sheet">
      {to.length ? <Mail size={22} /> : <MailWarning size={22} />}
      <div>
        <h2>{to.length ? "Email alerts are on" : "Email alerts are off"}</h2>
        <p>
          {to.length
            ? to.join(", ")
            : "Set SMTP_PASS and ENQUIRY_TO in the website’s environment settings, then restart or redeploy."}
        </p>
        {result && (
          <p
            role={result.ok ? "status" : "alert"}
            className={result.ok ? "success" : "error"}
          >
            {result.text}
          </p>
        )}
      </div>
      {to.length > 0 && (
        <button className="btn glass" disabled={pending}>
          {pending ? "Sending…" : "Send test email"}
        </button>
      )}
    </form>
  );
}
