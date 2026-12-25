import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/shell";

export const metadata: Metadata = {
  title: "Страницата не е намерена | Page not found",
};

export default function GlobalNotFound() {
  return (
    <Shell locale="bg">
      <main id="main" className="lost">
        <h1>Тази страница я няма</h1>
        <p>
          <Link href="/">Към началото на Вълеви Акаунтинг</Link>
        </p>
        <p lang="en">
          This page does not exist. <Link href="/en">Go to the Valevi Accounting home page</Link>
        </p>
      </main>
    </Shell>
  );
}
