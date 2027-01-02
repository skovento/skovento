import type { Metadata } from "next";
import Link from "next/link";
import {
  DatabaseZap,
  Inbox,
  LogOut,
  MessageCircle,
  Phone,
  RefreshCw,
} from "lucide-react";
import { statuses } from "@/lib/content";
import { recipients } from "@/lib/mail";
import { dial, whatsApp } from "@/lib/phone";
import { adminReady, isAdmin, query, type Lead } from "@/lib/store";
import { logout } from "../actions";
import { Brand } from "../Brand";
import { Alerts } from "./Alerts";
import { Filters } from "./Filters";
import { Login } from "./Login";
import { Status } from "./Status";
import "./admin.css";

export const metadata: Metadata = {
  title: "Leads | Skovento Admin",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

const size = 25;
type Params = { q?: string; status?: string; page?: string };

async function find(params: Params) {
  const q = String(params.q || "")
    .trim()
    .slice(0, 100);
  const status = statuses.find((value) => value === params.status) || "";
  const matches =
    "instr(lower(name||' '||business||' '||phone||' '||goal||' '||details),lower(?))>0";
  const counts = new Map(
    (
      await query<{ status: string; count: number }>(
        "SELECT status, count(*) AS count FROM leads WHERE " +
          matches +
          " GROUP BY status",
        q,
      )
    ).map((row) => [row.status, Number(row.count)]),
  );
  const all = [...counts.values()].reduce((sum, count) => sum + count, 0);
  const total = status ? (counts.get(status) ?? 0) : all;
  const pages = Math.max(1, Math.ceil(total / size));
  const page = Math.min(
    pages,
    Math.max(1, parseInt(String(params.page), 10) || 1),
  );
  const leads = await query<Lead>(
    "SELECT * FROM leads WHERE (?='' OR status=?) AND " +
      matches +
      " ORDER BY id DESC LIMIT ? OFFSET ?",
    status,
    status,
    q,
    size,
    (page - 1) * size,
  );
  return { q, status, counts, all, total, pages, page, leads };
}

function Backdrop() {
  return (
    <div className="ambient" aria-hidden="true">
      <i />
      <i />
      <i />
    </div>
  );
}

export default async function Admin({
  searchParams,
}: {
  searchParams: Promise<Params>;
}) {
  if (!(await isAdmin()))
    return (
      <main className="login">
        <Backdrop />
        <Brand />
        <div className="loginCard sheet">
          {adminReady() ? (
            <Login />
          ) : (
            <>
              <h1>Sign-in is not set up</h1>
              <p>
                Set ADMIN_PASSWORD to at least 16 characters in the website’s
                environment settings, then restart or redeploy.
              </p>
            </>
          )}
        </div>
      </main>
    );

  const params = await searchParams;
  const result = await find(params).catch((error) => {
    console.error("Leads could not be read:", error);
    return null;
  });
  const link = (page: number) =>
    "/admin?" +
    new URLSearchParams({
      q: result!.q,
      status: result!.status,
      page: String(page),
    });
  return (
    <main className="admin wrap">
      <Backdrop />
      <header className="adminBar sheet">
        <Brand />
        <form action={logout}>
          <button className="btn ink">
            Sign out <LogOut />
          </button>
        </form>
      </header>
      <div className="adminTitle">
        <h1>Leads {result && <span>{result.total}</span>}</h1>
        {result && (
          <Link href={link(result.page)} className="btn glass" prefetch={false}>
            Refresh <RefreshCw />
          </Link>
        )}
      </div>
      <Alerts to={recipients()} />
      {!result ? (
        <section className="empty sheet" role="alert">
          <DatabaseZap size={34} />
          <h2>The lead database is not connected</h2>
          <p>
            Enquiries cannot be listed here yet. Connect a Turso database so
            that TURSO_DATABASE_URL and TURSO_AUTH_TOKEN are set for this
            website, then redeploy. Until then, an enquiry is accepted only if
            the email alert is sent.
          </p>
        </section>
      ) : (
        <>
          <Filters
            q={result.q}
            status={result.status}
            choices={[
              { value: "", label: "All statuses", count: result.all },
              ...statuses.map((value) => ({
                value,
                label: value,
                count: result.counts.get(value) ?? 0,
              })),
            ]}
          />
          {!result.leads.length && (
            <section className="empty sheet">
              <Inbox size={34} />
              <h2>
                {result.q || result.status
                  ? "No matching enquiries."
                  : "New enquiries will appear here."}
              </h2>
            </section>
          )}
          {result.leads.map((lead) => (
            <article key={lead.id} className="enquiry sheet">
              <div>
                <h2>{lead.name}</h2>
                {lead.business && <p>{lead.business}</p>}
                <p className="number">{lead.phone}</p>
                <div className="reach">
                  <a href={dial(lead.phone)}>
                    <Phone size={16} /> Call
                  </a>
                  <a
                    href={whatsApp(lead.phone)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle size={16} /> WhatsApp
                  </a>
                </div>
              </div>
              <div>
                <h3>{lead.goal}</h3>
                <p className="details">{lead.details || "No details given."}</p>
                <time dateTime={new Date(lead.created).toISOString()}>
                  {new Date(lead.created).toLocaleString("en-IN", {
                    dateStyle: "medium",
                    timeStyle: "short",
                    timeZone: "Asia/Kolkata",
                  })}{" "}
                  IST
                </time>
              </div>
              <Status id={lead.id} name={lead.name} status={lead.status} />
            </article>
          ))}
          {result.pages > 1 && (
            <nav className="pages" aria-label="Pages">
              {result.page > 1 && (
                <Link className="btn glass" href={link(result.page - 1)}>
                  Previous
                </Link>
              )}
              <span>
                Page {result.page} of {result.pages}
              </span>
              {result.page < result.pages && (
                <Link className="btn glass" href={link(result.page + 1)}>
                  Next
                </Link>
              )}
            </nav>
          )}
        </>
      )}
    </main>
  );
}
