import "./globals.css";

export const metadata = {
  title: "Capable",
  description: "Understand your Ends & Means",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
