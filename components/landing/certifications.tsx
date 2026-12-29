import { ArrowUpRight } from "@/components/shared/site-icons";
import { ExpandableGrid } from "@/components/landing/expandable-grid";
import { siteConfig } from "@/config/site";
import type { Certification } from "@/config/types";
import Link from "next/link";

const DEFAULT_VISIBLE_ITEMS = 4;

function renderCertificationItem(item: Certification) {
  const content = (
    <div className="relative z-10 flex min-w-0 flex-1 items-center gap-4">
      {item.icon && <item.icon size={18} className="shrink-0 text-muted-foreground" />}
      <div className="min-w-0 grow">
        <h3 className="text-sm font-medium tracking-tight text-foreground">{item.title}</h3>
        <p className="font-mono text-[10px] tracking-wider text-muted-foreground">
          {item.domain}{item.date ? ` · ${item.date}` : ""}
        </p>
      </div>
      {item.url && <ArrowUpRight className="ml-auto size-3.5 text-muted-foreground" />}
    </div>
  );
  return (
    <div key={item.id} className="group relative">
      {item.url ? (
        <Link href={item.url} target="_blank" rel="noopener noreferrer" className="flex h-full px-4 py-5 hover:bg-muted/10">{content}</Link>
      ) : (
        <div className="flex h-full px-4 py-5">{content}</div>
      )}
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-muted-foreground/5" />
    </div>
  );
}

export function Certifications() {
  const { title, items } = siteConfig.certifications;
  if (!items.length) return null;
  return (
    <section className="cv-auto border-t border-dashed pt-8">
      <h2 className="no-js-visible section-heading mb-3">{title}</h2>
      <ExpandableGrid
        initialItems={items.slice(0, DEFAULT_VISIBLE_ITEMS).map(renderCertificationItem)}
        extraItems={items.length > DEFAULT_VISIBLE_ITEMS ? items.slice(DEFAULT_VISIBLE_ITEMS).map(renderCertificationItem) : null}
        totalCount={items.length}
        itemLabel="certifications"
      />
    </section>
  );
}
