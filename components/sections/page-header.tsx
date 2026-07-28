import Image from "next/image";
import Link from "next/link";

type Crumb = { label: string; href?: string };

type Props = {
  crumbs?: Crumb[];
  title: React.ReactNode;
  lead?: string;
  image: string;
};

export function PageHeader({ crumbs, title, lead, image }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-alf-ink pb-12 pt-16 text-white md:pb-16 md:pt-24">
      <div className="absolute inset-0 -z-20">
        <Image
          src={image}
          alt=""
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover opacity-60"
        />
      </div>
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(135deg, rgba(10,10,10,0.85) 0%, rgba(10,10,10,0.55) 60%, rgba(215,25,32,0.35) 100%)",
        }}
      />
      <div className="container">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="inline-flex items-center gap-2 font-heading text-[12px] font-semibold uppercase tracking-[0.14em] text-white/60">
              {crumbs.map((c, i) => (
                <li key={i} className="flex items-center gap-2">
                  {c.href ? (
                    <Link href={c.href} className="hover:text-alf-red">
                      {c.label}
                    </Link>
                  ) : (
                    <span>{c.label}</span>
                  )}
                  {i < crumbs.length - 1 && (
                    <span className="text-white/30">/</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <h1 className="max-w-[22ch] text-white">{title}</h1>
        {lead && (
          <p className="mt-4 max-w-[60ch] text-lg text-white/80">{lead}</p>
        )}
      </div>
    </section>
  );
}
