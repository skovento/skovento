"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Dropdown, type Choice } from "./Dropdown";

export function Filters({
  q,
  status,
  choices,
}: {
  q: string;
  status: string;
  choices: Choice[];
}) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const go = (next: { q?: string; status?: string }) =>
    start(() =>
      router.push("/admin?" + new URLSearchParams({ q, status, ...next })),
    );
  return (
    <form
      className="filters"
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        go({ q: String(new FormData(event.currentTarget).get("q")).trim() });
      }}
    >
      <label className="searchBox sheet">
        <Search size={20} aria-hidden="true" />
        <input
          key={q}
          type="search"
          aria-label="Search leads"
          name="q"
          placeholder="Search name, phone, service or notes"
          maxLength={100}
          defaultValue={q}
        />
        <button className="btn ink" disabled={pending}>
          Search
        </button>
      </label>
      <Dropdown
        label="Filter by status"
        choices={choices}
        value={status}
        busy={pending}
        onChange={(status) => go({ status })}
      />
      {(q || status) && (
        <Link href="/admin" className="clear">
          Clear
        </Link>
      )}
    </form>
  );
}
