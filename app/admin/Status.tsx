"use client";

import { useOptimistic, useState, useTransition } from "react";
import { statuses } from "@/lib/content";
import { changeStatus } from "../actions";
import { Dropdown } from "./Dropdown";

const choices = statuses.map((value) => ({ value, label: value }));

/** A lead's status. Choosing one saves it straight away. */
export function Status({
  id,
  name,
  status,
}: {
  id: number;
  name: string;
  status: string;
}) {
  const [value, setValue] = useOptimistic(status);
  const [note, setNote] = useState("");
  const [pending, start] = useTransition();
  function save(next: string) {
    setNote("");
    start(async () => {
      setValue(next);
      const saved = await changeStatus(id, next).catch(() => false);
      setNote(saved ? "Saved" : "Not saved. Try again.");
    });
  }
  return (
    <div className="status">
      <Dropdown
        label={"Status for " + name}
        choices={choices}
        value={value}
        busy={pending}
        onChange={save}
      />
      <small role="status">{pending ? "Saving…" : note}</small>
    </div>
  );
}
