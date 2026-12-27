import Image from "next/image";
import type { ReactNode } from "react";
import paper from "@/images/paper.jpg";
import signing from "@/images/signing.jpg";
import street from "@/images/street.jpg";
import { company } from "@/lib/company";
import { content, type Locale } from "@/lib/content";
import { Hero } from "./hero";
import { Wires } from "./wires";

const after = (seconds: number) => ({ animationDelay: `${seconds}s` });

type DetailProps = Readonly<{ missing: string; children: ReactNode }>;

function Detail({ missing, children }: DetailProps) {
  return children ?? <span className="todo">{missing}</span>;
}

type SiteProps = Readonly<{ locale: Locale }>;

export function Site({ locale }: SiteProps) {
  const t = content[locale];
  const other: Locale = locale === "bg" ? "en" : "bg";
  const { phone, email, city, hours } = company;
  const chapters = ["services", "questions", "meeting"] as const;

  return (
    <>
      <Hero>
        <Image className="photo" src={paper} alt="" fill sizes="100vw" preload fetchPriority="high" />
        <header className="top">
          <div className="bar">
            <a className="logo" href="#top">
              {t.brand}
            </a>
            <nav aria-label={t.contents}>
              {chapters.map((id) => (
                <a key={id} href={`#${id}`}>
                  {t[id].nav}
                </a>
              ))}
            </nav>
            <a className="lang" href={content[other].path} hrefLang={other} lang={other} title={t.otherLanguage.full}>
              {t.otherLanguage.short}
            </a>
          </div>
          <a className="btn" href="#meeting">
            {t.meeting.title}
          </a>
        </header>

        <div className="copy">
          <h1>
            <span className="up">{t.headline[0]}</span>{" "}
            <span className="up" style={after(0.1)}>
              {t.headline[1]}
            </span>
          </h1>
          <p className="up" style={after(0.2)}>
            {t.tagline}
          </p>
          <div className="acts up" style={after(0.3)}>
            <a className="btn" href="#meeting">
              {t.action}
            </a>
            <a className="btn light" href="#services">
              {t.services.title}
            </a>
          </div>
        </div>

        <div className="band">
          <Wires locale={locale} />
        </div>

        <div className="foot">
          <p className="up" style={after(0.4)}>
            {t.lead[0]} <span>{t.lead[1]}</span>
          </p>
          <div className="cards">
            <section className="card up" style={after(0.5)}>
              <div className="year" aria-hidden="true">
                {t.year.months.map((month, i) => (
                  <i key={month} className={i === 5 ? "due jun" : i === 8 ? "due sep" : undefined}>
                    {month}
                  </i>
                ))}
              </div>
              <div>
                <h2>{t.year.title}</h2>
                <ul>
                  {t.year.items.map(({ name, when, turn, delay }) => (
                    // The second delay belongs to the 14s round in site.css
                    <li key={name} className={turn} style={{ animationDelay: `${delay}s, 1s` }}>
                      {name} <span>{when}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>
        </div>
      </Hero>

      <main id="main" tabIndex={-1}>
        <section className="advice">
          <h2 className="in">{t.advice.title}</h2>
          <p>
            <span className="fill">{t.advice.text}</span>
          </p>
          <figure>
            <Image src={signing} alt={t.advice.alt} fill sizes="100vw" />
          </figure>
        </section>

        <section className="services" id="services">
          <div className="stick">
            <h2 className="in">{t.services.title}</h2>
            <p className="in">{t.services.note}</p>
          </div>
          <dl>
            {t.services.items.map(({ name, when, text }) => (
              <div className="row in" key={name}>
                <dt>{name}</dt>
                <dd className="when">{when}</dd>
                <dd className="what">{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="ask" id="questions">
          <div>
            <h2 className="in">{t.questions.title}</h2>
            {t.questions.items.map(({ q, a }, i) => (
              <details className="in" name="questions" key={q} open={i === 0}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="meet" id="meeting">
          <figure>
            <Image src={street} alt={t.meeting.alt} fill sizes="(max-width: 900px) 100vw, 50vw" />
          </figure>
          <div>
            <h2 className="in">{t.meeting.title}</h2>
            <ul className="in">
              {t.meeting.bring.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <dl className="in">
              <dt>{t.contact.phone}</dt>
              <dd>
                <Detail missing={t.contact.missing.phone}>
                  {phone && <a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a>}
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
                <Detail missing={t.contact.missing.street}>{company.street?.[locale]}</Detail>
                , {city[locale]}
              </dd>
              <dt>{t.contact.hours}</dt>
              <dd>
                <Detail missing={t.contact.missing.hours}>{hours?.[locale]}</Detail>
              </dd>
            </dl>
          </div>
        </section>
      </main>
    </>
  );
}
