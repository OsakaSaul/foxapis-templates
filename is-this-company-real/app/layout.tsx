import "./globals.css";

export const metadata = { title: "Is this company real?", description: "Type a UK company name and see whether it is on the official register: status, incorporation date, address and who controls it." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
