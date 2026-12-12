import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { HOTEL } from "../lib/hotel";
import mountainHotel from "@/assets/mountain-hotel.png";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: HOTEL.name,
  url: "https://sharmahotelchail.com/",
  image: `https://sharmahotelchail.com${mountainHotel}`,
  priceRange: "₹1,800–₹3,200 per room per night",
  description:
    "A peaceful Himalayan boutique hotel in Chail, Himachal Pradesh with clean rooms, private mountain-view balconies, family-friendly facilities and warm hospitality.",
  telephone: HOTEL.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Village Dunti, Post Office Chail",
    addressLocality: HOTEL.locality,
    addressRegion: HOTEL.region,
    postalCode: HOTEL.postalCode,
    addressCountry: "IN",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: HOTEL.rating,
    bestRating: "5",
    worstRating: "1",
  },
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Free Wi-Fi" },
    { "@type": "LocationFeatureSpecification", name: "Free Parking" },
    { "@type": "LocationFeatureSpecification", name: "Restaurant" },
    { "@type": "LocationFeatureSpecification", name: "Room Service" },
    { "@type": "LocationFeatureSpecification", name: "Mountain Views" },
    { "@type": "LocationFeatureSpecification", name: "Family Rooms" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is Sharma Hotel Chail family friendly?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, the property offers family-friendly rooms and facilities.",
      },
    },
    {
      "@type": "Question",
      name: "Does the hotel have mountain views?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, selected rooms and balconies offer mountain views.",
      },
    },
    {
      "@type": "Question",
      name: "Is Wi-Fi available?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, free Wi-Fi is available throughout the property.",
      },
    },
    {
      "@type": "Question",
      name: "Is parking available?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, free private on-site parking is available for guests.",
      },
    },
    {
      "@type": "Question",
      name: "Is Chail Wildlife Sanctuary nearby?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, it is approximately 500 metres away from the property.",
      },
    },
    {
      "@type": "Question",
      name: "What are the room prices per night?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Standard Cosy Double rooms are ₹1,800–₹2,500 per room per night. Deluxe Balcony Mountain-View rooms are ₹2,500–₹3,200 per room per night. Please message us on WhatsApp for Family Room and Premium Valley-View rates.",
      },
    },
  ],
};

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        title: "Sharma Hotel Chail | Mountain View Hotel in Chail, Himachal Pradesh",
      },
      {
        name: "description",
        content:
          "Sharma Hotel Chail — a peaceful Himalayan boutique hotel in Chail, Himachal Pradesh. Clean rooms, private mountain-view balconies, family-friendly facilities, free Wi-Fi & parking. Near Chail Wildlife Sanctuary & Chail Palace.",
      },
      { name: "author", content: HOTEL.name },
      {
        name: "keywords",
        content:
          "Sharma Hotel Chail, Hotel in Chail Himachal Pradesh, Best Hotel in Chail, Hotel Near Chail Palace, Hotel Near Chail Wildlife Sanctuary, Mountain View Hotel Chail, Family Hotel in Chail, Hotel With Balcony in Chail",
      },
      { property: "og:title", content: "Sharma Hotel Chail | Mountain View Hotel in Chail" },
      {
        property: "og:description",
        content:
          "Comfortable rooms, private mountain-view balconies and warm hospitality in the hills of Chail, Himachal Pradesh.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `https://sharmahotelchail.com${mountainHotel}` },
      { property: "og:locale", content: "en_IN" },
      { property: "og:site_name", content: HOTEL.name },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Sharma Hotel Chail | Mountain View Hotel in Chail",
      },
      {
        name: "twitter:description",
        content:
          "Comfortable rooms, private mountain-view balconies and warm hospitality in the hills of Chail, Himachal Pradesh.",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500&family=Jost:wght@300;400;500&family=Playfair+Display:wght@500;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
