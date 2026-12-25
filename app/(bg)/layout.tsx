import { Shell } from "@/components/shell";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("bg");

export default function BgLayout({
  children,
}: Readonly<LayoutProps<"/">>) {
  return <Shell locale="bg">{children}</Shell>;
}
