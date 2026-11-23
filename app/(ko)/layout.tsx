import type { Viewport } from "next";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "@fontsource-variable/inter/wght.css";
import "../globals.css";
import Shell, { siteMetadata } from "@/components/Shell";

export const metadata = siteMetadata("ko");
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell locale="ko">{children}</Shell>;
}
