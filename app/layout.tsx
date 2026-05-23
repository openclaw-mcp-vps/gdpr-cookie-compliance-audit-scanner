import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GDPR Cookie Compliance Audit Scanner",
  description: "Scan websites for GDPR cookie compliance violations. Detect missing consent banners, non-compliant cookies, and generate detailed compliance reports."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="72f3a97f-b13d-4483-a0c1-80ab7c002c20"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
