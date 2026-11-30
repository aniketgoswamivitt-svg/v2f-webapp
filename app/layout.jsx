import KitScripts from "../components/KitScripts";
import "./site.css";

const title = "V2F: personal loan comparison across 16 lenders in India";
const description =
  "Check how much you can borrow, plan the EMI and compare personal loans from 16 banks and NBFCs with Vitt Future Finance.";

export const metadata = {
  title,
  description,
  openGraph: { type: "website", title, description, images: ["/share.jpg"] },
  twitter: { card: "summary_large_image" }
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff"
};

// The hero's entrance and the moment guard, set before the first paint (the kit's head lines).
const guards =
  "document.documentElement.classList.add('m-enter','mo-js');" +
  "setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);" +
  "setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)";

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-type="software"
      data-radius="sharp"
      data-ground="sand"
      data-buttons="solid"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
        <meta name="site-kind" content="software" />
        <meta name="page-type" content="software" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wdth,wght@75..100,400..700&family=DM+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/assets/system.css" />
        <link rel="stylesheet" href="/assets/ui/cards.css" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <link rel="stylesheet" href="/assets/backgrounds/backgrounds.css" />
        <link rel="stylesheet" href="/assets/layout/layout.css" />
        <link rel="stylesheet" href="/assets/icons/icon.css" />
        <link rel="stylesheet" href="/assets/ui/base.css" />
        <link rel="stylesheet" href="/assets/moments/pinned-chapters/moment.css" />
        <link rel="stylesheet" href="/brand.css" />
        <script dangerouslySetInnerHTML={{ __html: guards }} />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
        <link rel="modulepreload" href="/assets/moments/pinned-chapters/moment.js" />
      </head>
      <body>
        {children}
        <KitScripts />
      </body>
    </html>
  );
}
