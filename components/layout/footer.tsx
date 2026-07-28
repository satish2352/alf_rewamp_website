import Link from "next/link";
import { Mail, Phone, Linkedin, Youtube, Facebook } from "lucide-react";
import { navItems, siteConfig } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="border-t-4 border-alf-red bg-[#050505] pb-8 pt-20 text-white/70">
      <div className="container">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Brand column */}
          <div>
            <div className="font-heading text-[40px] font-extrabold leading-none tracking-[-0.04em] text-alf-red">
              ALF
            </div>
            <div className="mt-1 font-heading text-[11px] font-bold uppercase tracking-[0.18em] text-white">
              Engineering Pvt Ltd
            </div>
            <p className="mt-5 text-sm leading-7">
              ALF Engineering Pvt Ltd — established 1980. A leading OE
              manufacturer of automotive chassis, hydroformed components,
              hot-stamped parts and suspension assemblies.
            </p>
            <div className="mt-5 flex gap-2.5">
              <SocialLink href={siteConfig.socials.linkedin} label="LinkedIn">
                <Linkedin className="h-4 w-4" />
              </SocialLink>
              <SocialLink href={siteConfig.socials.youtube} label="YouTube">
                <Youtube className="h-4 w-4" />
              </SocialLink>
              <SocialLink href={siteConfig.socials.facebook} label="Facebook">
                <Facebook className="h-4 w-4" />
              </SocialLink>
            </div>
          </div>

          {/* Company column */}
          <div>
            <FooterHeading>Company</FooterHeading>
            <div className="flex flex-col gap-2.5 text-[15px]">
              {navItems.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className="hover:text-alf-red transition-colors"
                >
                  {n.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Highlights */}
          <div>
            <FooterHeading>Highlights</FooterHeading>
            <div className="flex flex-col gap-2.5 text-[15px]">
              <Link
                href="/about"
                className="hover:text-alf-red transition-colors"
              >
                40+ Years of Expertise
              </Link>
              <Link
                href="/about"
                className="hover:text-alf-red transition-colors"
              >
                14 Manufacturing Facilities
              </Link>
              <Link
                href="/hydroforming"
                className="hover:text-alf-red transition-colors"
              >
                7 Hydroforming Presses
              </Link>
              <Link
                href="/hot-forming"
                className="hover:text-alf-red transition-colors"
              >
                Hot Stamping Plant
              </Link>
              <Link
                href="/about"
                className="hover:text-alf-red transition-colors"
              >
                CRISIL SME 1 · Highest
              </Link>
              <Link
                href="/about"
                className="hover:text-alf-red transition-colors"
              >
                EcoVadis Sustainability
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <FooterHeading>Get in Touch</FooterHeading>
            <div className="text-[14px] leading-7">
              <strong className="font-heading font-bold text-white">
                Registered Office
              </strong>
              <br />
              {siteConfig.registeredOffice.line1}
              <br />
              {siteConfig.registeredOffice.line2}
            </div>
            <div className="mt-4 space-y-2">
              <ContactRow icon={<Phone className="h-3.5 w-3.5" />}>
                {siteConfig.phone}
              </ContactRow>
              <ContactRow icon={<Mail className="h-3.5 w-3.5" />}>
                <Link
                  href={`mailto:${siteConfig.rfqContact.email}`}
                  className="hover:text-alf-red"
                >
                  {siteConfig.rfqContact.email}
                </Link>
              </ContactRow>
              <ContactRow icon={<Mail className="h-3.5 w-3.5" />}>
                <Link
                  href={`mailto:${siteConfig.careersEmail}`}
                  className="hover:text-alf-red"
                >
                  {siteConfig.careersEmail}
                </Link>
              </ContactRow>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-7 text-xs text-white/50">
          <div>
            © {new Date().getFullYear()} ALF Engineering Pvt Ltd. All rights
            reserved.
          </div>
          <div className="font-heading uppercase tracking-[0.14em]">
            ALF Engineering Pvt Ltd
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h5 className="mb-5 font-heading text-[13px] font-bold uppercase tracking-[0.18em] text-white">
      {children}
    </h5>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-white transition-all hover:-translate-y-0.5 hover:bg-alf-red"
    >
      {children}
    </Link>
  );
}

function ContactRow({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-2.5 text-[14px]">
      <span className="text-alf-red shrink-0">{icon}</span>
      {children}
    </div>
  );
}
