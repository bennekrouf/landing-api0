// src/components/Security.tsx
//
// The security page, in English (/security) and French (/fr/security).
// Written from what the gateway and the store actually do. Every claim must
// stay true: when a mechanism changes, or a limit is closed, the copy in
// en.ts and fr.ts changes with it. Not on the page until it is true: Swiss
// hosting, a pen-test or certification, log export to a SIEM.

import Link from 'next/link';
import { copyFor, localePath, type Lang } from '@/i18n';

/** The authentication guides, paired by language. */
const GUIDES: Record<Lang, { inbound: string; outbound: string }> = {
  en: { inbound: 'inbound-authentication', outbound: 'outbound-authentication' },
  fr: { inbound: 'authentification-entrante', outbound: 'authentification-sortante' },
};

const link = 'text-[#FF6B00] hover:underline';

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mb-14 scroll-mt-24">
      <h2 className="text-2xl font-semibold mb-4 text-foreground">{title}</h2>
      <div className="text-muted-foreground leading-relaxed space-y-4">{children}</div>
    </section>
  );
}

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-sm">
        <thead className="bg-muted text-foreground">
          <tr>
            {head.map((h) => (
              <th key={h} className="text-left font-semibold p-3">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([first, ...rest]) => (
            <tr key={first} className="border-t border-border">
              <td className="p-3 font-medium text-foreground align-top">{first}</td>
              {rest.map((cell) => (
                <td key={cell} className="p-3 align-top">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Security({ lang = 'en' }: { lang?: Lang }) {
  const t = copyFor(lang).security;
  const guides = `${localePath(lang, '/guides')}/`;
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <header className="mb-14">
        <p className="text-sm font-medium uppercase tracking-wide text-[#FF6B00] mb-3">{t.eyebrow}</p>
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">{t.title}</h1>
        <p className="text-lg text-muted-foreground leading-relaxed">{t.lead}</p>
        <p className="text-sm text-muted-foreground mt-6">
          {t.updated} · {t.limitsLinkBefore}{' '}
          <a href="#limits" className={link}>{t.limitsLink}</a>.
        </p>
      </header>

      <Section id="path" title={t.pathTitle}>
        <p>{t.pathIntro}</p>
        <ol className="grid sm:grid-cols-2 gap-4">
          {t.steps.map((s, i) => (
            <li key={s.title} className="rounded-xl border border-border bg-card p-5">
              <div className="flex items-center gap-3 mb-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF6B00] text-sm font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="font-semibold text-foreground">{s.title}</h3>
              </div>
              <p className="text-sm">{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="identity" title={t.identityTitle}>
        <p>{t.identityIntro}</p>
        <Table head={t.identityHead} rows={t.inbound} />
        <p>
          {t.details} <Link href={guides + GUIDES[lang].inbound} className={link}>{t.inboundGuide}</Link>.
        </p>
      </Section>

      <Section id="credentials" title={t.credentialsTitle}>
        <p>{t.credentialsIntro}</p>
        <Table head={t.credentialsHead} rows={t.outbound} />
        <p>
          {t.details} <Link href={guides + GUIDES[lang].outbound} className={link}>{t.outboundGuide}</Link>.
        </p>
      </Section>

      <Section id="secrets" title={t.secretsTitle}>
        <ul className="list-disc pl-6 space-y-2">
          {t.secrets.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </Section>

      <Section id="least-privilege" title={t.privilegeTitle}>
        <ul className="list-disc pl-6 space-y-2">
          {t.privilege.map((p) => (
            <li key={p.lead}>
              <span className="text-foreground font-medium">{p.lead}</span> {p.body}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="logs" title={t.logsTitle}>
        <p>{t.logs}</p>
      </Section>

      <Section id="audit" title={t.auditTitle}>
        <p>{t.audit}</p>
      </Section>

      <Section id="limits" title={t.limitsTitle}>
        <p>{t.limitsIntro}</p>
        <div className="grid gap-4">
          {t.limits.map((l) => (
            <div key={l.title} className="rounded-xl border border-border p-5">
              <h3 className="font-semibold text-foreground mb-1">{l.title}</h3>
              <p className="text-sm">{l.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="contact" title={t.contactTitle}>
        <p>{t.contact}</p>
        <div className="bg-muted p-4 rounded-lg text-foreground">
          <p className="font-semibold">{t.company}</p>
          <p>
            <a href="mailto:contact@mayorana.ch" className={link}>contact@mayorana.ch</a>
          </p>
        </div>
        <p className="text-sm">
          {t.privacyBefore} <Link href="/privacy" className={link}>{t.privacyLink}</Link>.
        </p>
      </Section>
    </div>
  );
}
