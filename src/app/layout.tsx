import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mobile Auto Detailing Austin TX | Ceramic Coating | Book in 10 Sec",
  description:
    "Austin Elite Detailing — mobile auto detailing & ceramic coating in Austin, TX. We come to your driveway. Showroom shine in 90 mins. 127+ Google reviews. Book in 10 seconds.",
  keywords:
    "mobile auto detailing Austin TX, ceramic coating Austin, car detailing Austin, mobile car wash Austin, Tesla detailing Austin",
  openGraph: {
    title: "Austin Elite Detailing | Showroom Shine at Your Doorstep",
    description:
      "Mobile detailing for busy owners in Austin, TX. We come to your driveway, you pay after shine. $150–$800.",
    type: "website",
    locale: "en_US",
    siteName: "Austin Elite Detailing",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        {/* LocalBusiness Schema Markup */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "AutoRepair",
              name: "Austin Elite Detailing",
              description:
                "Mobile auto detailing and ceramic coating service in Austin, TX.",
              url: "https://austinelitedetailing.com",
              telephone: "+15125551234",
              address: {
                "@type": "PostalAddress",
                streetAddress: "5700 Manchaca Rd",
                addressLocality: "Austin",
                addressRegion: "TX",
                postalCode: "78745",
                addressCountry: "US",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 30.2122,
                longitude: -97.7972,
              },
              priceRange: "$150-$800",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                reviewCount: "127",
              },
              areaServed: {
                "@type": "City",
                name: "Austin",
              },
              openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                ],
                opens: "07:00",
                closes: "19:00",
              },
            }),
          }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
