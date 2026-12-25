import type { ReactNode } from "react";
import { content, type Locale } from "@/lib/content";
import { piazzolla } from "@/lib/font";
import "@/app/site.css";

type ShellProps = Readonly<{ locale: Locale; children: ReactNode }>;

export function Shell({ locale, children }: ShellProps) {
  return (
    <html lang={locale} className={piazzolla.variable}>
      <body>
        <a className="skip" href="#main">
          {content[locale].skip}
        </a>
        {children}
      </body>
    </html>
  );
}
