"use client";

import { useActionState } from "react";
import { ArrowUpRight } from "lucide-react";
import { login } from "../actions";

export function Login() {
  const [error, action, pending] = useActionState(login, "");
  return (
    <form action={action} className="form">
      <h1>Admin sign in</h1>
      <label>
        Admin password
        <input
          name="password"
          required
          type="password"
          autoComplete="current-password"
        />
      </label>
      {error && (
        <p role="alert" className="error">
          {error}
        </p>
      )}
      <button disabled={pending} className="btn primary">
        {pending ? "Signing in…" : "Sign in"}
        <ArrowUpRight />
      </button>
    </form>
  );
}
