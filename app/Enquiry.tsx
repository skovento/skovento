"use client";

import { useState, useTransition } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { goals, number, type Goal } from "@/lib/content";
import { sendEnquiry } from "./actions";

export function Enquire({
  goal,
  children,
  className = "textLink",
}: {
  goal: Goal;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href="#contact"
      className={className}
      onClick={() => {
        const field = document.querySelector<HTMLSelectElement>("#goal");
        if (field) field.value = goal;
      }}
    >
      {children}
      <ArrowUpRight aria-hidden="true" />
    </a>
  );
}

export function Enquiry({ goal: initial = "Help me decide" }: { goal?: Goal }) {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [pending, start] = useTransition();
  return (
    <form
      method="post"
      className="form"
      onSubmit={(event) => {
        event.preventDefault();
        if (pending) return;
        const form = event.currentTarget;
        const data = new FormData(form);
        setError("");
        setSuccess(false);
        start(async () => {
          try {
            const message = await sendEnquiry(data);
            if (message) return setError(message);
            form.reset();
            setSuccess(true);
          } catch {
            setError("Unable to connect. Check your connection and try again.");
          }
        });
      }}
      onChange={() => setSuccess(false)}
    >
      <h3>Book a free consultation</h3>
      <noscript>
        Please enable JavaScript to send this form, or call {number}.
        <style>
          {".form button[type=submit], .form button.btn {display:none}"}
        </style>
      </noscript>
      <div className="pair">
        <label>
          Your name
          <input
            required
            autoComplete="name"
            name="name"
            minLength={2}
            maxLength={100}
            placeholder="Full name"
          />
        </label>
        <label>
          Phone number
          <input
            required
            autoComplete="tel"
            name="phone"
            type="tel"
            minLength={7}
            maxLength={26}
            placeholder="+91 00000 00000"
          />
        </label>
      </div>
      <label>
        Business name (optional)
        <input name="business" autoComplete="organization" maxLength={140} />
      </label>
      <label>
        How can we help?
        <select id="goal" name="goal" defaultValue={initial}>
          {goals.map((goal) => (
            <option key={goal}>{goal}</option>
          ))}
        </select>
      </label>
      <label>
        Project details (optional)
        <textarea
          name="details"
          rows={3}
          placeholder="Your goals, timeline or budget"
          maxLength={2000}
        />
      </label>
      <input
        hidden
        autoComplete="off"
        name="website"
        tabIndex={-1}
        aria-hidden="true"
      />
      <small>We’ll use these details to contact you about your enquiry.</small>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      {success ? (
        <p className="success" role="status">
          <CheckCircle2 />
          Thanks! We’ve received your enquiry and will call you back.
        </p>
      ) : (
        <button disabled={pending} className="btn primary">
          {pending ? "Sending…" : "Send enquiry"} <ArrowUpRight />
        </button>
      )}
    </form>
  );
}
