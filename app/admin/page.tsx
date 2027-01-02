import type { Metadata } from "next";
import { LogOut, RefreshCw } from "lucide-react";
import { db, isAdmin, type Lead } from "@/lib/store";
import { statuses } from "@/lib/content";
import { recipients } from "@/lib/mail";
import { changeStatus, logout } from "../actions";
import { Brand } from "../Brand";
import { Alerts } from "./Alerts";
import { Login } from "./Login";
import "./admin.css";

export const metadata: Metadata = {
  title: "Leads | Skovento Admin",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

type Filters = { q?: string; status?: string; page?: string };

export default async function Admin({
  searchParams,
}: {
  searchParams: Promise<Filters>;
}) {
  if (!(await isAdmin())) {
    return (
      <main className="login">
        <Brand />
        {(process.env.ADMIN_PASSWORD?.length || 0) >= 16 ? (
          <Login />
        ) : (
          <p>Admin sign-in is not configured. Check the server setup.</p>
        )}
      </main>
    );
  }
  const params = await searchParams;
  const q = String(params.q || "")
    .trim()
    .slice(0, 100);
  const status = statuses.find((value) => value === params.status) || "";
  const where =
    "WHERE (?='' OR status=?) AND instr(lower(name||' '||business||' '||phone||' '||goal||' '||details),lower(?))>0";
  const args = [status, status, q];
  const total = Number(
    db()
      .prepare("SELECT count(*) AS count FROM leads " + where)
      .get(...args)?.count,
  );
  const pages = Math.max(1, Math.ceil(total / 25));
  const page = Math.min(
    pages,
    Math.max(1, parseInt(String(params.page), 10) || 1),
  );
  const link = (n: number) =>
    "/admin?" + new URLSearchParams({ page: String(n), q, status });
  const leads = db()
    .prepare(
      "SELECT * FROM leads " + where + " ORDER BY id DESC LIMIT 25 OFFSET ?",
    )
    .all(...args, (page - 1) * 25) as Lead[];
  return (
    <main className="admin wrap">
      <div className="bar">
        <Brand />
        <form action={logout}>
          <button>
            Sign out <LogOut size={18} />
          </button>
        </form>
      </div>
      <div className="bar">
        <h1>
          Leads <span>{total}</span>
        </h1>
        <a href={link(page)}>
          <RefreshCw size={17} /> Refresh
        </a>
      </div>
      <Alerts to={recipients()} />
      <form className="filters">
        <input
          type="search"
          aria-label="Search leads"
          name="q"
          placeholder="Search name, phone, service or notes"
          maxLength={100}
          defaultValue={q}
        />
        <select
          name="status"
          aria-label="Filter by status"
          defaultValue={status}
        >
          <option value="">All statuses</option>
          {statuses.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <button className="btn blue">Search</button>
        {(q || status) && <a href="/admin">Clear</a>}
      </form>
      {!leads.length && (
        <p className="empty">
          {q || status
            ? "No matching enquiries."
            : "New enquiries will appear here."}
        </p>
      )}
      {leads.map((lead) => (
        <article key={lead.id}>
          <div>
            <h2>{lead.name}</h2>
            <p>{lead.business}</p>
            <a href={"tel:" + lead.phone.replace(/[^+0-9]/g, "")}>
              {lead.phone}
            </a>
          </div>
          <div>
            <small>
              {new Date(lead.created).toLocaleString("en-IN", {
                dateStyle: "medium",
                timeStyle: "short",
                timeZone: "Asia/Kolkata",
              })}{" "}
              IST
            </small>
            <h3>{lead.goal}</h3>
            <p>{lead.details}</p>
          </div>
          <form action={changeStatus}>
            <input type="hidden" name="id" value={lead.id} />
            <select
              aria-label={"Status for " + lead.name}
              name="status"
              defaultValue={lead.status}
            >
              {statuses.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <button className="btn ink">Save</button>
          </form>
        </article>
      ))}
      {pages > 1 && (
        <div className="bar">
          {page > 1 && <a href={link(page - 1)}>Previous</a>}
          <span>
            Page {page} of {pages}
          </span>
          {page < pages && <a href={link(page + 1)}>Next</a>}
        </div>
      )}
    </main>
  );
}
