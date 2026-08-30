import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bloom Hair Place | Hair Salon in Hougang, Singapore",
  description:
    "Personalised haircuts, colour, perms, rebonding and hair treatments at Bloom Hair Place in Hougang, Singapore.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: "Bloom Hair Place",
    telephone: "+65 6298 5207",
    openingHours: "Mo-Su 11:00-20:00",
    address: {
      "@type": "PostalAddress",
      streetAddress: "446 Hougang Avenue 8, #B1-1635",
      addressLocality: "Singapore",
      postalCode: "530446",
      addressCountry: "SG",
    },
  };
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        {children}
      </body>
    </html>
  );
}
