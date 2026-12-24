import React from "react";

import { GuideJumpNav } from "../components/GuideJumpNav";
import { QuickAnswer } from "../components/QuickAnswer";

import { CheckCircle2, AlertTriangle, Plane, ArrowRight } from "lucide-react";

import {
  ALWAYS_CARRY,
  COMMONLY_MISREAD,
  LAST_VERIFIED,
  REMOTE_VISA_FREE,
  REMOTE_VOA,
  USABLE_NOW,
  VISA_COUNT_RECONCILIATION,
  VISA_FREE_FAQS,
} from "../data/visaFreeData";

type RouteViewProps = { context: Record<string, any> };

const JUMP_LINKS = [
  { id: "answer", en: "Quick answer", bn: "সংক্ষিপ্ত উত্তর" },
  { id: "usable", en: "Use it from Dhaka", bn: "ঢাকা থেকে যেগুলো সম্ভব" },
  { id: "remote", en: "The rest of the list", bn: "বাকি তালিকা" },
  { id: "transit", en: "Transit visas", bn: "ট্রানজিট ভিসা" },
  { id: "counts", en: "Why counts differ", bn: "সংখ্যা কেন আলাদা" },
  { id: "misread", en: "Assumed easy, isn't", bn: "সহজ ভাবা হলেও নয়" },
  { id: "carry", en: "Always carry", bn: "সবসময় সঙ্গে রাখুন" },
  { id: "faq", en: "Questions", bn: "প্রশ্নোত্তর" },
];

/**
 * Renders the entry-type badge.
 *
 * `entry` is always the English `EntryType`, because the colour carries
 * meaning and must not depend on translated wording. `label` is what the
 * reader sees, so a Bengali page shows Bengali without losing its tone.
 */
function EntryBadge({ entry, label }: { entry: string; label?: string }) {
  const isGood = entry === "Visa on arrival" || entry === "Visa-free";
  const isWarning = entry === "Visa required";
  const tone = isGood
    ? "bg-emerald-50 text-emerald-900 ring-emerald-600/20"
    : isWarning
      ? "bg-slate-100 text-slate-700 ring-slate-400/30"
      : "bg-[#FDF0CC] text-[#8A5A00] ring-[#D4941A]/30";
  return (
    <span
      className={`inline-block whitespace-nowrap rounded-full px-2.5 py-1 font-sans text-[11px] font-bold ring-1 ${tone}`}
    >
      {label ?? entry}
    </span>
  );
}

const TABLE_ROWS = [...USABLE_NOW, ...COMMONLY_MISREAD];

const TH_CLASS =
  "px-3 py-2.5 font-sans text-[11px] font-bold uppercase tracking-[0.08em] text-slate-500";
const TD_CLASS = "px-3 py-3 text-sm leading-relaxed text-slate-700";

/**
 * The comparison table the page was missing. Every cell comes from the same
 * `VisaFreeEntry` the cards render, so the table and the cards cannot disagree.
 * The source column is deliberately the long published string, not a short
 * label: a table of visa rules without a named source is the thing this page
 * exists to replace.
 */
function DestinationTable({ isBn }: { isBn: boolean }) {
  const pick = <T,>(english: T, bengali: T): T => (isBn ? bengali : english);
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
      <table className="w-full min-w-[780px] border-collapse text-left">
        <caption className="sr-only">
          {isBn
            ? "বাংলাদেশি পাসপোর্টে প্রবেশের নিয়ম, গন্তব্য অনুযায়ী"
            : "Entry rules for a Bangladeshi passport, by destination"}
        </caption>
        <thead className="bg-bg-subtle">
          <tr>
            {[
              isBn ? "দেশ" : "Country",
              isBn ? "প্রবেশের ধরন" : "Entry",
              isBn ? "সর্বোচ্চ অবস্থান" : "Max stay",
              isBn ? "খরচ" : "Cost",
              isBn ? "ঢাকা থেকে" : "From Dhaka",
              isBn ? "সূত্র" : "Source",
            ].map((label) => (
              <th key={label} scope="col" className={TH_CLASS}>
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {TABLE_ROWS.map((entry) => (
            <tr key={entry.country} className="align-top">
              <th scope="row" className={`${TD_CLASS} font-semibold text-slate-900`}>
                <span aria-hidden="true" className="mr-1.5">
                  {entry.flag}
                </span>
                {pick(entry.country, entry.bn.country)}
              </th>
              <td className={TD_CLASS}>
                <EntryBadge entry={entry.entry} label={pick(entry.entry, entry.bn.entry)} />
              </td>
              <td className={`${TD_CLASS} whitespace-nowrap font-mono text-xs`}>
                {pick(entry.maxStay, entry.bn.maxStay)}
              </td>
              <td className={TD_CLASS}>{pick(entry.cost, entry.bn.cost)}</td>
              <td className={`${TD_CLASS} text-xs`}>{pick(entry.reach, entry.bn.reach)}</td>
              <td className={`${TD_CLASS} text-xs text-slate-500`}>
                {pick(entry.source, entry.bn.source)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * The reconciliation table. It explains why the same question produces six
 * different published answers. It names no publisher: the argument is about the
 * definition, and naming a domain would invite a fight instead of settling one.
 */
function CountReconciliationTable({ isBn }: { isBn: boolean }) {
  const pick = <T,>(english: T, bengali: T): T => (isBn ? bengali : english);
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
      <table className="w-full min-w-[640px] border-collapse text-left">
        <caption className="sr-only">
          {isBn
            ? "একই প্রশ্নে প্রকাশিত ভিন্ন সংখ্যা এবং তার কারণ"
            : "Published visa-free counts and why they differ"}
        </caption>
        <thead className="bg-bg-subtle">
          <tr>
            <th scope="col" className={TH_CLASS}>
              {isBn ? "প্রকাশিত সংখ্যা" : "Figure you will see"}
            </th>
            <th scope="col" className={TH_CLASS}>
              {isBn ? "কী গোনা হয়" : "What it counts"}
            </th>
            <th scope="col" className={TH_CLASS}>
              {isBn ? "কেন আলাদা" : "Why it differs"}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {VISA_COUNT_RECONCILIATION.map((row) => (
            <tr key={row.figure} className="align-top">
              <th
                scope="row"
                className={`${TD_CLASS} whitespace-nowrap font-mono text-base font-bold text-slate-900`}
              >
                {pick(row.figure, row.figureBn)}
              </th>
              <td className={`${TD_CLASS} font-semibold text-slate-800`}>
                {pick(row.counts, row.countsBn)}
              </td>
              <td className={TD_CLASS}>{pick(row.why, row.whyBn)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function VisaFreeCountriesRouteView({ context }: RouteViewProps) {
  const { isBn, navigateTo } = context;

  /**
   * Every prose field on this page has a Bengali twin held next to the English
   * original in `visaFreeData.ts`. `bn` is required on `VisaFreeEntry`, so
   * TypeScript refuses to compile an entry that has only been half written.
   */
  const pick = <T,>(english: T, bengali: T): T => (isBn ? bengali : english);

  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    navigateTo(path);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8 sm:space-y-10">
      {/* ── Header ───────────────────────────────────────────────────────── */}
      <header className="space-y-4 border-b border-slate-200 pb-6">
        <h1 className="ural-page-title font-serif text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {isBn
            ? "বাংলাদেশি পাসপোর্টে ভিসা ছাড়া যেসব দেশে যাওয়া যায় (২০২৬)"
            : "Visa-Free Countries for a Bangladeshi Passport (2026)"}
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-slate-600">
          {isBn
            ? "বাংলাদেশি পাসপোর্টে ভিসা ছাড়া বা অন-অ্যারাইভাল ভিসায় যেসব দেশে যাওয়া যায় — এবং তার মধ্যে ঢাকা থেকে বাস্তবে কোনগুলো ব্যবহার করা যায়। প্রতিটি নিয়ম যাচাই করা, তার তারিখসহ।"
            : "Which countries a Bangladeshi passport actually opens without a prior visa \u2014 and, more usefully, which of them you can realistically use from Dhaka. Every rule below is dated and sourced."}
        </p>
        <p className="text-xs font-medium text-slate-500">
          {isBn ? "সর্বশেষ যাচাই" : "Last verified"}: <time dateTime={LAST_VERIFIED}>{LAST_VERIFIED}</time>
        </p>
      </header>

      <GuideJumpNav links={JUMP_LINKS} isBn={isBn} />

      {/* ── Quick answer ─────────────────────────────────────────────────── */}
      <section id="answer" className="scroll-mt-24">
        <QuickAnswer id="visa-free-answer" label={isBn ? "সংক্ষিপ্ত উত্তর" : "Quick Answer"}>
          {isBn
            ? "বাংলাদেশি পাসপোর্টে সরাসরি ঢাকা থেকে আগে কিছু না করে যাওয়া যায় মাত্র তিনটি দেশে — নেপাল ও মালদ্বীপে ফ্রি অন-অ্যারাইভাল ভিসা, আর শ্রীলংকায় অনলাইন ETA (উড়ার আগেই অনুমোদন লাগবে; ফি সরকারি পোর্টালে আবেদনের সময় দেখানো হয়)। বাকি নামগুলো — ক্যারিবিয়ান ও প্রশান্ত মহাসাগরের দ্বীপ রাষ্ট্র — সত্যিই ভিসা-মুক্ত, কিন্তু সেখানে পৌঁছাতে যেসব দেশ দিয়ে ট্রানজিট করতে হয়, সেগুলোর জন্য বাংলাদেশিদের আগেই ভিসা নিতে হয়। তাই তালিকাটি যত বড় দেখায়, বাস্তবে ব্যবহারযোগ্য অংশটি ছোট।"
            : "Direct from Dhaka, only three destinations require nothing arranged in advance: Nepal and the Maldives on free visa on arrival, and Sri Lanka with an online ETA approved before you fly, at a fee the official portal shows when you apply. The rest of the well-publicised list \u2014 Caribbean and Pacific island states \u2014 is genuinely visa-free, but reaching them means transiting a country a Bangladeshi passport holder needs a visa for. The list is long; the usable part is not."}
        </QuickAnswer>
      </section>

      <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
        {isBn
          ? "এই পাতাটি বাংলাদেশি পাসপোর্টধারী ভ্রমণার্থীর জন্য, যিনি ঢাকা থেকে যাচ্ছেন। দ্বিতীয় পাসপোর্ট, বৈধ রেসিডেন্স পারমিট বা আমেরিকা, ব্রিটেন, শেনজেন অঞ্চল বা উপসাগরীয় দেশের বৈধ ভিসা থাকলে নিয়ম বদলাতে পারে।"
          : "This page is for a Bangladeshi passport holder travelling from Dhaka. The rules change if you hold a second passport, a residence permit, or a valid US, UK, Schengen or Gulf visa."}
      </p>

      {/* ── 1. Usable now ────────────────────────────────────────────────── */}
      <section id="usable" className="scroll-mt-24 space-y-5">
        <div className="space-y-2">
          <h2 className="ural-section-title font-serif text-2xl font-bold text-slate-900">
            {isBn
              ? "ঢাকা থেকে কোন গন্তব্যগুলো সত্যিই ব্যবহার করা যায়?"
              : "Which destinations can you actually use from Dhaka?"}
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
            {isBn
              ? "নিচের সারণিতে তিনটি ব্যবহারযোগ্য গন্তব্য এবং যেগুলো সহজ ভাবা হয় কিন্তু নয় — দুটোই একসঙ্গে আছে। প্রতিটি সারির সূত্র ও যাচাইয়ের তারিখ দেওয়া। তিনটিতেই ঢাকা থেকে সরাসরি ফ্লাইট আছে, আর কোনোটিতেই দূতাবাসে যেতে হয় না।"
              : "The table below puts the three usable destinations next to the ones people assume are easy. Every row carries its own source. All three usable destinations have direct flights from Dhaka, and none require a visit to an embassy."}
          </p>
        </div>

        <DestinationTable isBn={isBn} />

        <div className="space-y-4">
          {USABLE_NOW.map((entry) => (
            <article
              key={entry.country}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="ural-card-title font-serif text-lg font-bold text-slate-900">
                  <span aria-hidden="true" className="mr-1.5">
                    {entry.flag}
                  </span>
                  {pick(entry.country, entry.bn.country)}
                </h3>
                <EntryBadge entry={entry.entry} label={pick(entry.entry, entry.bn.entry)} />
              </div>

              <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-3">
                <div>
                  <dt className="font-sans text-[11px] font-bold uppercase tracking-[0.1em] text-slate-500">
                    {isBn ? "সর্বোচ্চ অবস্থান" : "Maximum stay"}
                  </dt>
                  <dd className="mt-0.5 font-mono text-sm font-semibold text-slate-800">{pick(entry.maxStay, entry.bn.maxStay)}</dd>
                </div>
                <div>
                  <dt className="font-sans text-[11px] font-bold uppercase tracking-[0.1em] text-slate-500">
                    {isBn ? "খরচ" : "Cost"}
                  </dt>
                  <dd className="mt-0.5 font-mono text-sm font-semibold text-slate-800">{pick(entry.cost, entry.bn.cost)}</dd>
                </div>
                <div>
                  <dt className="font-sans text-[11px] font-bold uppercase tracking-[0.1em] text-slate-500">
                    {isBn ? "ঢাকা থেকে" : "From Dhaka"}
                  </dt>
                  <dd className="mt-0.5 flex items-center gap-1.5 font-mono text-sm font-semibold text-slate-800">
                    <Plane size={14} aria-hidden="true" className="text-emerald-700" />
                    {pick(entry.reach, entry.bn.reach)}
                  </dd>
                </div>
              </dl>

              <p className="mt-4 text-sm leading-relaxed text-slate-700">{pick(entry.note, entry.bn.note)}</p>

              {pick(entry.caveat, entry.bn.caveat) ? (
                <p className="mt-3 flex gap-2 rounded-lg bg-bg-subtle p-3 text-sm leading-relaxed text-slate-700">
                  <AlertTriangle size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-[#8A5A00]" />
                  <span>{pick(entry.caveat, entry.bn.caveat)}</span>
                </p>
              ) : null}

              <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
                {isBn ? "সূত্র" : "Source"}: {pick(entry.source, entry.bn.source)}
              </p>
            </article>
          ))}
        </div>

        <p className="text-sm leading-relaxed text-slate-600">
          {isBn ? "প্রতিটি দেশের বিস্তারিত চেকলিস্ট: " : "Full step-by-step checklists for each: "}
          <a
            href="/visa/nepal-visa"
            onClick={(e) => go(e, "/visa/nepal-visa")}
            className="font-semibold text-brand-navy underline decoration-brand-gold underline-offset-4 hover:text-brand-emerald"
          >
            {isBn ? "নেপাল" : "Nepal"}
          </a>
          {", "}
          <a
            href="/visa/maldives-visa"
            onClick={(e) => go(e, "/visa/maldives-visa")}
            className="font-semibold text-brand-navy underline decoration-brand-gold underline-offset-4 hover:text-brand-emerald"
          >
            {isBn ? "মালদ্বীপ" : "Maldives"}
          </a>
          {". "}
          <a
            href="/visa"
            onClick={(e) => go(e, "/visa")}
            className="font-semibold text-brand-navy underline decoration-brand-gold underline-offset-4 hover:text-brand-emerald"
          >
            {isBn ? "সব ভিসা গাইড" : "All visa guides"}
          </a>
        </p>
      </section>

      {/* ── 2. The rest of the list ──────────────────────────────────────── */}
      <section id="remote" className="scroll-mt-24 space-y-5">
        <div className="space-y-2">
          <h2 className="ural-section-title font-serif text-2xl font-bold text-slate-900">
            {isBn
              ? "কেন ভিসা-মুক্ত তালিকার বাকি অংশটি বিভ্রান্তিকর?"
              : "Why does the rest of the visa-free list mislead?"}
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
            {isBn
              ? "নিচের দেশগুলোতে বাংলাদেশি পাসপোর্টে আগে থেকে ভিসা লাগে না। কিন্তু ঢাকা থেকে সেখানে পৌঁছাতে সাধারণত আমেরিকা, ব্রিটেন, ইউরোপ বা উপসাগরীয় দেশ দিয়ে ট্রানজিট করতে হয় — আর সেই ট্রানজিটের জন্যই বাংলাদেশিদের ভিসা লাগে। ট্রানজিট যদি বৈধ না হয়, তবে গন্তব্য ভিসা-মুক্ত হওয়া কোনো কাজে আসে না।"
              : "These destinations require no visa in advance for a Bangladeshi passport. But getting to them from Dhaka almost always means transiting the United States, the United Kingdom, Europe or the Gulf \u2014 and a Bangladeshi passport holder needs a visa for those transit countries. A visa-free destination you cannot legally reach is not visa-free in any useful sense."}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="ural-card-title font-serif text-base font-bold text-slate-900">
              {isBn ? "সম্পূর্ণ ভিসা-মুক্ত" : "Visa-free entry"}
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              {isBn ? "প্রায় সবই ক্যারিবিয়ান ও প্রশান্ত মহাসাগরীয় দ্বীপ" : "Almost entirely Caribbean and Pacific islands"}
            </p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {REMOTE_VISA_FREE.map((item) => (
                <li
                  key={item.name}
                  className="rounded-full bg-bg-subtle px-2.5 py-1 font-sans text-xs font-medium text-slate-700"
                >
                  {pick(item.name, item.nameBn)}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="ural-card-title font-serif text-base font-bold text-slate-900">
              {isBn ? "অন-অ্যারাইভাল ভিসা" : "Visa on arrival"}
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              {isBn ? "ভিসা এয়ারপোর্টেই, তবে পৌঁছানোই আসল প্রশ্ন" : "Issued at the airport \u2014 but getting there is the real question"}
            </p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {REMOTE_VOA.map((item) => (
                <li
                  key={item.name}
                  className="rounded-full bg-bg-subtle px-2.5 py-1 font-sans text-xs font-medium text-slate-700"
                >
                  {pick(item.name, item.nameBn)}
                  {pick(item.detail, item.detailBn) ? (
                    <span className="text-slate-500"> ({pick(item.detail, item.detailBn)})</span>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── 2a. Transit visas ───────────────────────────────────────────── */}
      <section id="transit" className="scroll-mt-24 space-y-5">
        <div className="space-y-2">
          <h2 className="ural-section-title font-serif text-2xl font-bold text-slate-900">
            {isBn
              ? "ভিসা-মুক্ত দেশে পৌঁছাতে ট্রানজিট ভিসা লাগবে কি?"
              : "Do I need a transit visa to reach visa-free countries?"}
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
            {isBn
              ? "গন্তব্য ভিসা-মুক্ত হওয়া মানে সেখানে পৌঁছানো যাবে — এমনটি নয়। এই তালিকার ক্যারিবিয়ান ও প্রশান্ত মহাসাগরীয় গন্তব্যগুলোতে ঢাকা থেকে যাওয়ার রুটের বেশিরভাগই আমেরিকা, ব্রিটেন, ইউরোপীয় ইউনিয়ন বা উপসাগরীয় দেশ দিয়ে যায় — আর ওই দেশে ঢুকতে বা নামতে বাংলাদেশি পাসপোর্টধারীর ভিসা লাগে। তাই 'ভিসা লাগে না' এই শব্দদ্বয়ে সিদ্ধান্ত নেবেন না: আসল প্রশ্ন হলো সেখানে বৈধভাবে পৌঁছানো যায় কি না।"
              : "A visa-free destination is not a reachable one. Most routes from Dhaka to the Caribbean and Pacific destinations on this list run through the United States, the United Kingdom, the European Union or the Gulf — and entering or landing in those countries is itself a visa requirement for a Bangladeshi passport holder. So do not decide on the words 'visa-free': the question is whether you can legally get there."}
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="p-5">
            <h3 className="ural-card-title font-serif text-base font-bold text-slate-900">
              {isBn ? "নামলেই সে দেশের প্রবেশের নিয়ম প্রযোজ্য" : "One rule: land, and that country's entry rules apply"}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {isBn
                ? "এয়ারপোর্টের ট্রানজিট জোনের নিয়ম আলাদা হতে পারে, কিন্তু যাত্রাপথে কোথাও নামলে সে দেশের পুরো প্রবেশের নিয়মই প্রযোজ্য — ভিসা, অবস্থানের মেয়াদ, সব। ভিসা-মুক্ত গন্তব্যের ক্ষেত্রে সফরটি সফল হবে কি না, তা মূলত ট্রানজিট দেশটিই ঠিক করে।"
                : "An airport's transit zone has its own rules, but the moment your itinerary lands in a country, that country's full entry rules apply — visa, permitted stay, all of it. For a visa-free destination, the transit country is the one that decides whether the trip works."}
            </p>
          </div>
          <div className="border-t border-slate-200 p-5">
            <h3 className="ural-card-title font-serif text-base font-bold text-slate-900">
              {isBn ? "চেকলিস্ট — বুক করার আগে" : "Before you book, in order"}
            </h3>
            <ol className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700">
              <li>
                {isBn
                  ? "আপনার রুটে কোন কোন দেশে নামছেন তা লিখে ফেলুন। এয়ারলাইনসের সার্চে স্টপওভার আর ট্রানজিট আলাদা জিনিস — দুটো আলাদা করে দেখুন।"
                  : "List every country your routing lands in. On the airline's search results, a stopover and a transit are not the same thing."}
              </li>
              <li>
                {isBn
                  ? "প্রতিটি নামার দেশের ট্রানজিট নিয়ম সেই দেশের নিজস্ব ইমিগ্রেশন কর্তৃপক্ষ বা ঢাকার দূতাবাস থেকে যাচাই করুন।"
                  : "For each one, check the transit rule with that country's own immigration authority or its embassy in Dhaka."}
              </li>
              <li>
                {isBn
                  ? "শুধু এয়ারসাইডে থাকার নিয়ম (যদি থাকে) আলাদা করে নিন — কিছু দেশে ট্রানজিট ভিসা লাগে, কিছুতে লাগে না।"
                  : "Separate the airside-only rule (where it exists) from the rule for entering the country — some charge a transit visa, some do not."}
              </li>
              <li>
                {isBn
                  ? "ট্রানজিটের অংশটি সমাধান না হওয়া পর্যন্ত গন্তব্যটি বুকযোগ্য হিসেবে মনে করবেন না।"
                  : "Treat the destination as bookable only once the transit leg is solved."}
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* ── 2b. Why the counts differ ───────────────────────────────────── */}
      <section id="counts" className="scroll-mt-24 space-y-5">
        <div className="space-y-2">
          <h2 className="ural-section-title font-serif text-2xl font-bold text-slate-900">
            {isBn
              ? "একই প্রশ্নে প্রকাশিত সংখ্যাগুলো কেন আলাদা?"
              : "Why do the published counts differ?"}
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
            {isBn
              ? "একই প্রশ্নের উত্তরে অনলাইনে ১৬, ১৭, ৩৫, ৩৭, ৪৯ ও ৭০ — সবগুলোই দেখা যায়। কোনোটিই নিছক ভুল নয়; প্রতিটি আলাদা প্রশ্নের উত্তর দিচ্ছে। নিচের সারণি দেখায় কোন সংখ্যা কী গোনে, আর কেন সেটি এই পাতার ৩৫ থেকে আলাদা।"
              : "Search the same question and you will find 16, 17, 35, 37, 49 and 70. None of them is simply wrong; each answers a slightly different question. The table shows what each figure counts and why it differs from the 35 used here."}
          </p>
        </div>

        <CountReconciliationTable isBn={isBn} />

        <p className="max-w-3xl text-xs leading-relaxed text-slate-500">
          {isBn
            ? "সংখ্যাগুলো ১৫ ডিসেম্বর ২০২৬-এ প্রকাশিত পাতাগুলো থেকে নেওয়া দাবি — যাচাই করা গণনা নয়। এই পাতার নিজের সংখ্যা হেনলি পাসপোর্ট সূচকের জুলাই ২০২৬ সংস্করণ অনুযায়ী ৩৫, আর ঢাকা থেকে বাস্তবে ব্যবহারযোগ্য সংখ্যা তিন।"
            : "The figures were recorded from published pages on 15 December 2026. They are claims, not verified counts. This page's own figure is 35 under the July 2026 Henley Passport Index definition; the number you can actually use from Dhaka is three."}
        </p>
      </section>

      {/* ── 3. Commonly misread ──────────────────────────────────────────── */}
      <section id="misread" className="scroll-mt-24 space-y-5">
        <div className="space-y-2">
          <h2 className="ural-section-title font-serif text-2xl font-bold text-slate-900">
            {isBn
              ? "কোন দেশগুলো সহজ ভাবা হয়, কিন্তু সহজ নয়?"
              : "Which countries do people assume are easy, but are not?"}
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
            {isBn
              ? "এই অংশটিই সবচেয়ে বেশি কাজে দেয়। বাংলাদেশি পাসপোর্টে এই গন্তব্যগুলোতে আগে থেকে ভিসা ছাড়া ওঠা যায় না — কিন্তু ধরে নেওয়া হয় যায়।"
              : "This is the part worth reading twice. None of these will admit an ordinary Bangladeshi passport without a visa arranged first \u2014 and all of them are commonly assumed to."}
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          {COMMONLY_MISREAD.map((entry, index) => (
            <div
              key={entry.country}
              className={`p-5 ${index > 0 ? "border-t border-slate-200" : ""}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="ural-card-title font-serif text-base font-bold text-slate-900">
                  <span aria-hidden="true" className="mr-1.5">
                    {entry.flag}
                  </span>
                  {pick(entry.country, entry.bn.country)}
                </h3>
                <EntryBadge entry={entry.entry} label={pick(entry.entry, entry.bn.entry)} />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">{pick(entry.note, entry.bn.note)}</p>
              {pick(entry.caveat, entry.bn.caveat) ? (
                <p className="mt-2 text-sm leading-relaxed text-[#8A5A00]">{pick(entry.caveat, entry.bn.caveat)}</p>
              ) : null}
              <p className="mt-3 font-mono text-xs text-slate-500">
                {pick(entry.cost, entry.bn.cost)} · {pick(entry.maxStay, entry.bn.maxStay)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 4. Always carry ──────────────────────────────────────────────── */}
      <section id="carry" className="scroll-mt-24 space-y-5">
        <h2 className="ural-section-title font-serif text-2xl font-bold text-slate-900">
          {isBn
            ? "গন্তব্য যেটিই হোক, সঙ্গে কী রাখা উচিত?"
            : "What should you carry, whatever the destination?"}
        </h2>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {ALWAYS_CARRY.map((row) => (
            <li key={row.item} className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4">
              <CheckCircle2 size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-emerald-700" />
              <div>
                <p className="font-sans text-sm font-bold text-slate-900">
                  {pick(row.item, row.itemBn)}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  {pick(row.detail, row.detailBn)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ── 5. FAQ ───────────────────────────────────────────────────────── */}
      <section id="faq" className="scroll-mt-24 space-y-4">
        <h2 className="ural-section-title font-serif text-2xl font-bold text-slate-900">
          {isBn ? "আরও কী জানতে চান ভ্রমণার্থীরা?" : "What else do travellers ask?"}
        </h2>
        <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          {VISA_FREE_FAQS.map((faq) => (
            <details key={faq.question} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6B73C]">
                <h3 className="ural-card-title font-serif text-base font-bold text-slate-900">
                  {pick(faq.question, faq.questionBn)}
                </h3>
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="shrink-0 text-slate-400 transition-transform group-open:rotate-90"
                />
              </summary>
              <p className="px-5 pb-5 text-sm leading-relaxed text-slate-700">
                {pick(faq.answer, faq.answerBn)}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* ── Verification note ────────────────────────────────────────────── */}
      <aside className="rounded-2xl bg-bg-subtle p-5 ring-1 ring-brand-navy/[0.07]">
        <p className="font-sans text-[11px] font-bold uppercase tracking-[0.1em] text-brand-navy">
          {isBn ? "যাচাই ও দায়বদ্ধতা" : "How this list was verified"}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">
          {isBn
            ? "এই পাতার প্রতিটি নিয়ম বিভিন্ন সূত্র মিলিয়ে যাচাই করা হয়েছে — সংশ্লিষ্ট দেশের ইমিগ্রেশন কর্তৃপক্ষ, দূতাবাসের নির্দেশনা এবং আন্তর্জাতিক পাসপোর্ট সূচক। ভিসা নিয়ম প্রায়ই বদলায় এবং আগে জানানো হয় না, তাই টিকিট বা হোটেল অফেরতযোগ্য করে বুক করার আগে সংশ্লিষ্ট দেশের ইমিগ্রেশন ওয়েবসাইট বা ঢাকার দূতাবাসে সর্বশেষ তথ্য যাচাই করে নিন। URAL কোনো ভিসা আবেদন প্রক্রিয়া করে না বা ভিসা দেয় না।"
            : "Every rule on this page was cross-checked against the destination's immigration authority, embassy guidance and international passport indexing. Visa rules change often and rarely with notice, so confirm the current requirement on the destination's own immigration site or at its embassy in Dhaka before you book anything non-refundable. URAL does not process visa applications or issue visas."}
        </p>
      </aside>
    </div>
  );
}
