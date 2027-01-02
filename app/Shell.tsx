import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { Brand } from "./Brand";
import { Install } from "./Install";
import { Navigation } from "./Navigation";
import { services } from "@/lib/services";

/** Header, main landmark and footer shared by every public page. */
export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Navigation
        services={services.map(({ slug, name, hint, scene }) => ({
          slug,
          name,
          hint,
          scene,
        }))}
      />
      <div className="ambient" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <main id="main">{children}</main>
      <footer className="wrap">
        <nav className="footerLinks" aria-label="Footer">
          <div>
            <b>Services</b>
            {services.map(({ slug, name }) => (
              <Link key={slug} href={"/" + slug}>
                {name}
              </Link>
            ))}
          </div>
          <div>
            <b>Company</b>
            <Link href="/about">About us</Link>
            <Link href="/case-studies">Case studies</Link>
            <Link href="/contact">Contact us</Link>
          </div>
          <div>
            <b>Before you start</b>
            <Link href="/#industries">Industries</Link>
            <Link href="/#process">Our process</Link>
            <Link href="/#faq">FAQs</Link>
          </div>
        </nav>
        <Brand />
        <span>© {new Date().getFullYear()} Skovento · Ahmedabad, India</span>
        <Install />
        <a href="#main">
          Back to top <ArrowUp size={17} />
        </a>
      </footer>
    </>
  );
}
