import { Shell } from "@/components/shell";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en");

export default function EnLayout({
  children,
}: Readonly<LayoutProps<"/en">>) {
  return <Shell locale="en">{children}</Shell>;
}
