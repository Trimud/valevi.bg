import Image from "next/image";
import type { ReactNode } from "react";
import binders from "@/images/binders.jpg";
import signing from "@/images/signing.jpg";
import { company } from "@/lib/company";
import { content, type Locale } from "@/lib/content";

const HALF_PAGE = "(max-width: 900px) 100vw, 50vw";

type DetailProps = Readonly<{ missing: string; children: ReactNode }>;

function Detail({ missing, children }: DetailProps) {
  return children ?? <span className="todo">{missing}</span>;
}

type SiteProps = Readonly<{ locale: Locale }>;

export function Site({ locale }: SiteProps) {
  const t = content[locale];
  const other: Locale = locale === "bg" ? "en" : "bg";
  const { phone, email, street, city, hours } = company;
  const chapters = ["services", "questions", "meeting"] as const;

  return (
    <div className="book">
      <header className="spine">
        <div className="spine-in">
          <a className="brand" href="#main" aria-label={t.home}>
            {t.brand}
          </a>
          <span className="tagline">{t.tagline}</span>
          <a
            className="lang"
            href={content[other].path}
            hrefLang={other}
            lang={other}
          >
            {t.otherLanguage}
          </a>
        </div>
      </header>

      <div>
        <main id="main" tabIndex={-1}>
          <section className="spread open">
            <div className="leaf">
              <div>
                <h1>{t.headline}</h1>
                <p className="lead">{t.lead}</p>
                <a className="act" href="#meeting">
                  {t.action}
                </a>
              </div>
              <nav aria-label={t.contents}>
                <ul className="toc">
                  {chapters.map((id, i) => (
                    <li key={id}>
                      <a href={`#${id}`}>
                        <span>{t[id].title}</span>
                        <i className="dots" aria-hidden="true" />
                        <span>
                          {t.chapter} {i + 1}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
            <figure>
              <Image
                src={binders}
                alt={t.heroAlt}
                fill
                sizes={HALF_PAGE}
                preload
                fetchPriority="high"
              />
            </figure>
          </section>

          <section className="spread tint" id="services">
            <div className="leaf">
              <h2>{t.services.title}</h2>
              <p className="note">{t.services.note}</p>
            </div>
            <dl className="leaf">
              {t.services.items.map(({ name, when, text }) => (
                <div className="entry" key={name}>
                  <dt>
                    <span>{name}</span>
                    <i className="dots" aria-hidden="true" />
                    <span>{when}</span>
                  </dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="spread plate">
            <figure>
              <Image src={signing} alt={t.advice.alt} fill sizes={HALF_PAGE} />
            </figure>
            <div className="leaf">
              <h2>{t.advice.title}</h2>
              <p>{t.advice.text}</p>
            </div>
          </section>

          <section id="questions">
            <h2 className="chapter">{t.questions.title}</h2>
            <dl className="qa">
              {t.questions.items.map(({ q, a }) => (
                <div className="spread" key={q}>
                  <dt>{q}</dt>
                  <dd>{a}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="spread tint" id="meeting">
            <div className="leaf">
              <h2>{t.meeting.title}</h2>
              <ul className="bring">
                {t.meeting.bring.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
            <dl className="leaf contact">
              <dt>{t.contact.phone}</dt>
              <dd>
                <Detail missing={t.contact.missing.phone}>
                  {phone && (
                    <a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a>
                  )}
                </Detail>
              </dd>
              <dt>{t.contact.email}</dt>
              <dd>
                <Detail missing={t.contact.missing.email}>
                  {email && <a href={`mailto:${email}`}>{email}</a>}
                </Detail>
              </dd>
              <dt>{t.contact.address}</dt>
              <dd>
                <Detail missing={t.contact.missing.street}>
                  {street?.[locale]}
                </Detail>
                , {city[locale]}
              </dd>
              <dt>{t.contact.hours}</dt>
              <dd>
                <Detail missing={t.contact.missing.hours}>
                  {hours?.[locale]}
                </Detail>
              </dd>
            </dl>
          </section>
        </main>

        <footer className="colophon">
          <p>
            <span lang="bg">{company.legalName}</span>
            <br />
            {t.eik} {company.eik}
          </p>
        </footer>
      </div>
    </div>
  );
}
