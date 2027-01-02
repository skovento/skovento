"use client";

import { ArrowUpRight, Eye, EyeOff } from "lucide-react";
import { useActionState, useState } from "react";
import { login } from "../actions";

export function Login() {
  const [error, action, pending] = useActionState(login, "");
  const [shown, setShown] = useState(false);
  return (
    <form action={action}>
      <h1>Admin sign in</h1>
      <p>See your enquiries and update their status.</p>
      <label htmlFor="password">Admin password</label>
      <div className="secret">
        <input
          id="password"
          name="password"
          required
          type={shown ? "text" : "password"}
          autoComplete="current-password"
        />
        <button
          type="button"
          aria-label={shown ? "Hide password" : "Show password"}
          onClick={() => setShown(!shown)}
        >
          {shown ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>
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
