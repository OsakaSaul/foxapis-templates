import "./globals.css";

export const metadata = { title: "Lead finder", description: "Type a company website and a person's name and get their best work email with its verification status." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
