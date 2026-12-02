import "./globals.css";

export const metadata = { title: "Funding tracker", description: "New private raises (SEC Form D filings), newest first, filtered by state, industry or size." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
