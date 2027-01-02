import Link from "next/link";
import { Fragment } from "react";

const link = /\[([^\]]+)\]\(([^)]+)\)/;

/** Renders the [label](/path) links allowed in lib/services.ts. */
export function Rich({ children }: { children: string }) {
  const parts = children.split(new RegExp(link, "g"));
  return parts.map((part, i) => {
    if (i % 3 === 1)
      return (
        <Link key={i} className="inline" href={parts[i + 1]}>
          {part}
        </Link>
      );
    return i % 3 === 2 ? null : <Fragment key={i}>{part}</Fragment>;
  });
}

export const plain = (text: string) =>
  text.replace(new RegExp(link, "g"), "$1");
