import Link from "next/link";

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Skovento home">
      <svg
        width="46"
        height="46"
        viewBox="0 0 100 100"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M1 40 19 11h48L55 30H27l28 14-12 18L8 49Q2 47 1 40Z" />
        <path fill="#ff4a00" d="M74 11H98L50 91H26L5 56l34 16Z" />
        <path fill="#c63902" d="m5 56 34 16-13 19Z" />
      </svg>
      Skovento
    </Link>
  );
}
