import "./globals.css";

export const metadata = {
  title: "Smart Trolley",
  description: "IoT Smart Shopping Cart",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}