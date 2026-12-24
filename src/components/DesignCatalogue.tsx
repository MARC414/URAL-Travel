import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { ArrowRight, X } from "lucide-react";
import {
  Accordion,
  Badge,
  Button,
  Card,
  CardExcerpt,
  CardMeta,
  CardTitle,
  CheckedStamp,
  CrossRule,
  DataTable,
  DeadlineStrip,
  FilterTabs,
  type FilterTab,
} from "./ui";

/**
 * Design system v2 — living catalogue (internal, owner/operator only).
 *
 * Opened from any page with `?admin&design` (for example `/tools?admin&design`).
 * It is lazy-loaded behind the `isAdmin` gate in src/App.tsx, is never listed
 * in a sitemap or the site-search index, and is not a route of its own. The
 * overlay is the visual companion to DESIGN.md: tokens, type scale, radii,
 * shadows and every primitive in src/components/ui/ with its real states.
 *
 * Not linked from any public page. `data-design-catalogue` is the marker the
 * verify:build guard checks for in built HTML.
 */

const COLOUR_TOKENS: Array<{ name: string; value: string; swatch: string; note: string }> = [
  { name: "brand-navy", value: "#0B1426", swatch: "bg-brand-navy", note: "Primary surface and ink" },
  { name: "brand-ivory", value: "#F5F1E8", swatch: "bg-brand-ivory", note: "Page background" },
  { name: "brand-gold", value: "#F6B73C", swatch: "bg-brand-gold", note: "Highlights and the one primary action" },
  { name: "brand-gold-dark", value: "#D4941A", swatch: "bg-brand-gold-dark", note: "Primary hover / pressed, focus ring" },
  { name: "brand-gold-ink", value: "#8A5A00", swatch: "bg-brand-gold-ink", note: "Text-safe gold on light surfaces" },
  { name: "brand-gold-light", value: "#FDF0CC", swatch: "bg-brand-gold-light", note: "Badge fill on light surfaces" },
  { name: "brand-gold-bright", value: "#FFD783", swatch: "bg-brand-gold-bright", note: "Gold highlight on navy" },
  { name: "brand-emerald", value: "#0F4A3F", swatch: "bg-brand-emerald", note: "Secondary accent" },
  { name: "brand-red", value: "#CE1124", swatch: "bg-brand-red", note: "St George's red — shapes and >=24px only" },
  { name: "brand-red-dark", value: "#A50D1C", swatch: "bg-brand-red-dark", note: "Red link hover / pressed" },
  { name: "brand-red-ink", value: "#B01020", swatch: "bg-brand-red-ink", note: "All red TEXT on light surfaces" },
  { name: "brand-red-soft", value: "#FBE3E5", swatch: "bg-brand-red-soft", note: "Deadline strip surface" },
  { name: "brand-red-on-navy", value: "#FF8A8A", swatch: "bg-brand-red-on-navy", note: "Red on navy" },
];

const TYPE_SCALE: Array<{ role: string; sample: string; className: string; note: string }> = [
  { role: "Meta", sample: "Checked 24 November 2026 · 3 sources", className: "text-xs font-semibold leading-normal", note: "12px / 600 / tracking 0" },
  { role: "Eyebrow", sample: "TRAVEL INTELLIGENCE", className: "text-xs font-semibold uppercase tracking-[0.12em]", note: "12px / 600 / 0.12em — one per page" },
  { role: "Caption", sample: "Secondary prose, card excerpts and form hints", className: "text-sm font-normal leading-normal", note: "14px / 400 / 1.5" },
  { role: "Body", sample: "Prose, navigation and controls set at sixteen pixels", className: "text-base font-normal leading-relaxed", note: "16px / 400 / 1.6" },
  { role: "Body-lg", sample: "Lead paragraphs and QuickAnswer body copy", className: "text-lg font-normal leading-relaxed", note: "18px / 400 / 1.55" },
  { role: "Card title", sample: "Card and list titles clamp to two lines", className: "text-xl font-bold leading-snug", note: "20px / 600–700 / 1.35" },
  { role: "Section", sample: "Section headings (H2)", className: "ural-section-title text-[clamp(1.5rem,1.25rem_+_1vw,2rem)]", note: "Source Serif 4, 24–32px / 700" },
  { role: "Page title", sample: "Route headings (H1)", className: "ural-page-title text-[clamp(1.75rem,1.5rem_+_1.4vw,2.5rem)]", note: "Source Serif 4, 28–40px / 700" },
];

const RADIUS_STEPS: Array<{ token: string; value: string; className: string; use: string }> = [
  { token: "rounded-chip", value: "6px", className: "rounded-chip", use: "Chips, tags, tiny controls" },
  { token: "rounded-control", value: "10px", className: "rounded-control", use: "Inputs, tabs, secondary buttons" },
  { token: "rounded-action", value: "12px", className: "rounded-action", use: "Primary buttons, filter-tab container" },
  { token: "rounded-card", value: "16px", className: "rounded-card", use: "Cards" },
  { token: "rounded-panel", value: "24px", className: "rounded-panel", use: "Large panels, hero search widget" },
  { token: "rounded-pill", value: "9999px", className: "rounded-pill", use: "Status badges and labels" },
];

const FILTER_DEMO_TABS: FilterTab[] = [
  { id: "all", label: "All guides", count: 48 },
  { id: "umrah", label: "Umrah", count: 12 },
  { id: "hajj", label: "Hajj", count: 6 },
  { id: "visas", label: "Visas", count: 9 },
  { id: "flights", label: "Flights", count: 7 },
  { id: "money", label: "Money", count: 4 },
  { id: "halal", label: "Halal travel", count: 3 },
  { id: "passports", label: "Passports", count: 5 },
  { id: "family", label: "Family travel", count: 2 },
];

const ACCORDION_DEMO = [
  {
    id: "catalogue-faq-1",
    question: "How does the shared accordion work?",
    answer:
      "It is a native details/summary element, so the answer is readable with JavaScript disabled. The 48px summary is the touch target and the plus mark rotates to a close cross.",
  },
  {
    id: "catalogue-faq-2",
    question: "When should an answer be open by default?",
    answer:
      "Rarely. Keep FAQ answers closed so the page stays short, and open one only when the answer is the page's core instruction and the layout is not a filterable list.",
  },
];

function Section({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-6 space-y-5">
      <div className="space-y-1.5">
        <h2 id={`${id}-heading`} className="ural-section-title text-2xl text-text-primary">
          {title}
        </h2>
        {intro ? <p className="max-w-2xl text-sm leading-normal text-text-secondary">{intro}</p> : null}
      </div>
      {children}
    </section>
  );
}

function Specimen({ label, children, className = "" }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-card border border-border-subtle bg-bg-white p-5 ${className}`}>
      <p className="mb-3 text-xs font-semibold tracking-normal text-text-muted">{label}</p>
      {children}
    </div>
  );
}

export default function DesignCatalogue() {
  const [open, setOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("all");

  const closeHref = useMemo(() => {
    if (typeof window === "undefined") return "?";
    const url = new URL(window.location.href);
    url.searchParams.delete("design");
    return `${url.pathname}${url.search}${url.hash}`;
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // close only touches setOpen and window; it is intentionally not a dependency.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function close() {
    setOpen(false);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.delete("design");
      window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
    }
  }

  if (!open) return null;

  const activeTabLabel = FILTER_DEMO_TABS.find((tab) => tab.id === activeTab)?.label ?? "All guides";

  return (
    <div
      data-design-catalogue
      role="dialog"
      aria-modal="true"
      aria-label="URAL design system catalogue"
      className="fixed inset-0 z-[80] overflow-y-auto bg-bg-light text-text-primary"
    >
      <div className="mx-auto max-w-5xl space-y-14 px-4 py-10 sm:px-6 sm:py-14">
        <header className="space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2">
              <p className="section-eyebrow">Internal — not a public page</p>
              <h1 className="ural-page-title text-3xl text-text-primary sm:text-4xl">
                URAL design system v2 — living catalogue
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={closeHref}
                onClick={(event) => {
                  event.preventDefault();
                  close();
                }}
                className="inline-flex min-h-11 items-center gap-2 rounded-control border border-border-default bg-bg-white px-4 text-sm font-semibold text-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold-dark focus-visible:ring-offset-2"
              >
                <X size={16} strokeWidth={2} aria-hidden="true" />
                Close catalogue
              </a>
            </div>
          </div>
          <p className="max-w-3xl text-base leading-relaxed text-text-secondary">
            Gold highlights; red verifies. Every specimen below renders the real primitive from{" "}
            <code className="font-mono text-sm">src/components/ui/</code> with the tokens from{" "}
            <code className="font-mono text-sm">src/index.css</code>. The contract is{" "}
            <code className="font-mono text-sm">DESIGN.md</code>; the file-by-file map is{" "}
            <code className="font-mono text-sm">docs/design/12-design-system-code-layer.md</code>. Press
            Escape to close.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="gold" uppercase>
              Phase foundation
            </Badge>
            <Badge tone="neutral">Tokens additive only</Badge>
            <Badge tone="neutral">No public page changed</Badge>
          </div>
        </header>

        <Section
          id="catalogue-colour"
          title="Colour tokens"
          intro="Gold highlights; red verifies. Red is never a primary button, never on gold, never decorative, and one red device per viewport."
        >
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {COLOUR_TOKENS.map((colour) => (
              <div key={colour.name} className="rounded-card border border-border-subtle bg-bg-white p-3">
                <div className={`h-14 w-full rounded-control border border-border-subtle ${colour.swatch}`} />
                <p className="mt-2 font-mono text-xs font-semibold text-text-primary">{colour.name}</p>
                <p className="font-mono text-xs text-text-muted">{colour.value}</p>
                <p className="mt-1 text-xs leading-normal text-text-secondary">{colour.note}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="catalogue-type"
          title="Type scale"
          intro="Eight steps and nothing below 12px. Sentence case and tracking 0 below 16px; the single page eyebrow is the only uppercase tracked label."
        >
          <div className="divide-y divide-border-subtle rounded-card border border-border-subtle bg-bg-white">
            {TYPE_SCALE.map((row) => (
              <div key={row.role} className="grid gap-2 p-4 sm:grid-cols-[140px_1fr] sm:items-baseline">
                <div>
                  <p className="text-xs font-semibold text-text-primary">{row.role}</p>
                  <p className="text-xs text-text-muted">{row.note}</p>
                </div>
                <p className={`${row.className} text-text-primary`}>{row.sample}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="catalogue-shape"
          title="Shape, elevation and motion"
          intro="Radius scale 6 / 10 / 12 / 16 / 24 / 9999px. Three shadows only: flat, card, float — no shadow on chips, tabs or inputs. Motion names its property and stays at or under 200ms."
        >
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {RADIUS_STEPS.map((step) => (
              <div key={step.token} className="space-y-2">
                <div className={`h-20 w-full border border-border-default bg-bg-white ${step.className}`} />
                <p className="font-mono text-xs font-semibold text-text-primary">{step.token}</p>
                <p className="text-xs text-text-muted">{step.value}</p>
                <p className="text-xs leading-normal text-text-secondary">{step.use}</p>
              </div>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Specimen label="shadow-card · 0 1px 2px rgba(11,20,38,0.05)">
              <div className="h-16 rounded-card border border-border-faint bg-bg-white shadow-card" />
            </Specimen>
            <Specimen label="shadow-float · 0 12px 32px rgba(11,20,38,0.10) — hover only">
              <div className="h-16 rounded-card border border-border-subtle bg-bg-white shadow-float" />
            </Specimen>
          </div>
          <p className="text-sm text-text-secondary">
            Motion tokens: <code className="font-mono text-xs">--motion-fast: 150ms</code> and{" "}
            <code className="font-mono text-xs">--motion-base: 200ms</code>; easing{" "}
            <code className="font-mono text-xs">ease-out-soft</code> ={" "}
            <code className="font-mono text-xs">cubic-bezier(0.16, 1, 0.3, 1)</code>. Reduced motion
            disables the transitions in <code className="font-mono text-xs">src/styles/ui.css</code>.
          </p>
        </Section>

        <Section
          id="catalogue-buttons"
          title="Buttons"
          intro="One primary action per screen. Primary is gold fill, navy text, 12px radius, 48px min-height on desktop and 44px on mobile. Secondary is outlined; text actions are 44px tall with no fill."
        >
          <div className="grid gap-4 lg:grid-cols-2">
            <Specimen label="Light surface">
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary">Check flight fares</Button>
                <Button variant="secondary">Compare options</Button>
                <Button variant="text">
                  Read the guide
                  <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                </Button>
                <Button variant="primary" disabled>
                  Disabled
                </Button>
              </div>
            </Specimen>
            <div className="rounded-card bg-brand-navy p-5">
              <p className="mb-3 text-xs font-semibold tracking-normal text-brand-ivory/70">Navy surface</p>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary" tone="navy">
                  Check flight fares
                </Button>
                <Button variant="secondary" tone="navy">
                  Compare options
                </Button>
                <Button variant="text" tone="navy">
                  Read the guide
                  <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
          <p className="text-sm text-text-secondary">
            States built in: hover deepens gold to gold-dark with the float shadow; pressed stays
            gold-dark / navy-90; focus is a 2px gold-dark ring with 2px offset; disabled drops to 60%
            opacity and ignores pointer events.
          </p>
        </Section>

        <Section
          id="catalogue-badges"
          title="Badges"
          intro="Labels, not sentences — under six words. rounded-full, 12px/600, 0.12em tracking only when uppercase."
        >
          <div className="flex flex-wrap items-center gap-3">
            <Badge tone="gold">Checked</Badge>
            <Badge tone="gold" uppercase>
              Updated
            </Badge>
            <Badge tone="neutral">Guide</Badge>
            <Badge tone="neutral" uppercase>
              Visas
            </Badge>
            <span className="inline-flex rounded-panel bg-brand-navy p-3">
              <Badge tone="navy">On navy</Badge>
            </span>
          </div>
        </Section>

        <Section
          id="catalogue-cards"
          title="Cards"
          intro="Flat at rest with a 1px subtle border. Hover lifts 2px with the float shadow. Meta (12px) → title (20px, 2-line clamp) → excerpt (14px, 2-line clamp)."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Card>
              <CardMeta>Umrah · 6 min read</CardMeta>
              <CardTitle>Planning your first Umrah from Dhaka</CardTitle>
              <CardExcerpt>
                What to book first, which documents to prepare, and the checks that save the most money
                without cutting corners.
              </CardExcerpt>
              <div className="mt-4">
                <CheckedStamp updatedAt="2026-11-24" sourceCount={3} sourceHref="#catalogue-sources" />
              </div>
            </Card>
            <Card interactive>
              <CardMeta>Visas · 8 min read</CardMeta>
              <CardTitle>UAE tourist visa for Bangladeshi passport holders</CardTitle>
              <CardExcerpt>
                The document list, the official channels, and how to read a processing window without
                trusting a screenshot.
              </CardExcerpt>
              <div className="mt-4">
                <CheckedStamp updatedAt="2026-11-24" sourceCount={1} />
              </div>
            </Card>
          </div>
          <Card size="panel">
            <CardMeta>Panel specimen · 24px radius</CardMeta>
            <CardTitle>Large panels and the hero search widget</CardTitle>
            <CardExcerpt>
              Panels share the same flat border and internal padding of 24px, and sit on ivory or white
              sections without a shadow.
            </CardExcerpt>
          </Card>
        </Section>

        <Section
          id="catalogue-filter-tabs"
          title="FilterTabs"
          intro="Single row, 36px tabs, 13px/600 sentence case. Narrow the window to see the 32px edge fade and the 'More topics' chevron on hover-capable pointers; touch devices get the fade and proximity snap instead."
        >
          <div className="max-w-md space-y-3">
            <FilterTabs
              tabs={FILTER_DEMO_TABS}
              activeId={activeTab}
              onChange={setActiveTab}
              label="Catalogue topic filter demo"
              panelId="catalogue-filter-panel"
              idPrefix="catalogue-filter"
              moreLabel="More topics"
            />
            <div
              id="catalogue-filter-panel"
              role="tabpanel"
              tabIndex={0}
              aria-labelledby={`catalogue-filter-tab-${activeTab}`}
              className="rounded-card border border-border-subtle bg-bg-white p-4 text-sm text-text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold-dark focus-visible:ring-offset-2"
            >
              Active filter: <span className="font-semibold text-text-primary">{activeTabLabel}</span>. Arrow
              keys move between tabs; Home and End jump to the ends.
            </div>
          </div>
        </Section>

        <Section
          id="catalogue-stamp"
          title="The Checked Stamp"
          intro="The signature element: 28px square, 1.5px border, 14px St George cross, 12px/600 sentence-case line. The date and count come from page data; no date renders nothing, zero count omits the number."
        >
          <div className="grid gap-4 lg:grid-cols-2" id="catalogue-sources">
            <Specimen label="Light tone · anchor to sources">
              <CheckedStamp updatedAt="2026-11-24" sourceCount={3} sourceHref="#catalogue-sources" />
              <p className="mt-3 text-sm text-text-secondary">
                Rendered line: <span className="font-semibold text-text-primary">Checked 24 November 2026 · 3 sources</span>
              </p>
            </Specimen>
            <Specimen label="Light tone · aria-expanded button">
              <CheckedStamp
                updatedAt="2026-11-24"
                sourceCount={2}
                sources={[
                  { label: "GOV.UK — foreign travel advice" },
                  { label: "Saudi Ministry of Hajj and Umrah", href: "#catalogue-stamp" },
                ]}
              />
            </Specimen>
            <div className="rounded-card bg-brand-navy p-5">
              <p className="mb-3 text-xs font-semibold tracking-normal text-brand-ivory/70">Navy tone</p>
              <CheckedStamp updatedAt="2026-11-24" sourceCount={3} tone="navy" sourceHref="#catalogue-sources" />
              <div className="mt-3">
                <CheckedStamp updatedAt="2026-11-24" sourceCount={2} tone="navy" />
              </div>
            </div>
            <Specimen label="Data rule · no date or zero count">
              <CheckedStamp updatedAt={null} sourceCount={3} />
              <CheckedStamp updatedAt="2026-11-24" sourceCount={0} />
              <p className="mt-2 text-sm text-text-secondary">
                The undated call renders nothing; the zero-count call omits the count and never writes
                a number.
              </p>
            </Specimen>
          </div>
        </Section>

        <Section
          id="catalogue-deadline"
          title="Deadline strip"
          intro="red-soft surface, 2px red top rule (never a left stripe), calendar mark, red-ink 14px/600. Only for a sourced dated rule that constrains action; never in the same viewport as the Checked Stamp or the Cross Rule."
        >
          <div className="max-w-2xl">
            <DeadlineStrip>eVisa required · apply 7 days before departure</DeadlineStrip>
          </div>
        </Section>

        <Section
          id="catalogue-cross-rule"
          title="Cross Rule and Next step"
          intro="A 1px border-subtle hairline broken near the left by a 14px red cross. At most once per page, marking the move from the answer to one next step."
        >
          <div className="max-w-2xl space-y-5">
            <CrossRule />
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-gold-ink">Next step</p>
              <p className="text-xl font-bold leading-snug text-text-primary">
                Read the step-by-step eVisa guide
              </p>
              <p className="text-sm leading-normal text-text-secondary">
                One recommendation with the reason in a line, then one secondary action — never a second
                primary.
              </p>
              <Button variant="text" className="mt-1">
                Open the guide
                <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </Button>
            </div>
            <div className="rounded-card bg-brand-navy p-5">
              <CrossRule tone="navy" />
            </div>
          </div>
        </Section>

        <Section
          id="catalogue-accordion"
          title="Accordion"
          intro="Native details/summary, 48px summary, plus mark rotating to a close cross. Answers work without JavaScript. Reserved for the deferred blog-body FAQ pass."
        >
          <div className="max-w-2xl rounded-card border border-border-subtle bg-bg-white px-4 sm:px-5">
            <Accordion items={ACCORDION_DEMO} groupName="catalogue-accordion" />
          </div>
        </Section>

        <Section
          id="catalogue-table"
          title="DataTable and prose link"
          intro="Table element defaults live in src/styles/ui.css: 12px/600 head on bg-bg-subtle, hairline rows, horizontal scroll on narrow screens. Prose links are red-ink, 1.5px underline at 4px offset, thickening to 2px on hover."
        >
          <div className="max-w-2xl space-y-5">
            <DataTable caption="Specimen only — structure, not published data">
              <thead>
                <tr>
                  <th scope="col">Stage</th>
                  <th scope="col">Channel</th>
                  <th scope="col">Typical window</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Application</th>
                  <td>Official portal</td>
                  <td>7 days</td>
                </tr>
                <tr>
                  <th scope="row">Biometrics</th>
                  <td>Visa centre</td>
                  <td>Same day</td>
                </tr>
                <tr>
                  <th scope="row">Decision</th>
                  <td>Portal tracker</td>
                  <td>Varies by route</td>
                </tr>
              </tbody>
            </DataTable>
            <p className="rounded-card border border-border-subtle bg-bg-white p-5 text-base leading-relaxed text-text-primary">
              Prose links carry the verifying ink:{" "}
              <a href="#catalogue-colour" className="ural-prose-link">
                read the colour rules
              </a>{" "}
              or jump to the{" "}
              <a href="#catalogue-stamp" className="ural-prose-link">
                Checked Stamp specimen
              </a>
              . Red never marks an ordinary action.
            </p>
          </div>
        </Section>

        <footer className="border-t border-border-subtle pt-6 text-xs leading-normal text-text-muted">
          <p>
            Internal catalogue · lazy-loaded behind <code className="font-mono">?admin&design</code> · never
            prerendered, never in the sitemap or site-search index. Source of truth: DESIGN.md; mapping:
            docs/design/12-design-system-code-layer.md; audit: docs/design/10-deep-audit-2026-12-24.md.
          </p>
        </footer>
      </div>
    </div>
  );
}
