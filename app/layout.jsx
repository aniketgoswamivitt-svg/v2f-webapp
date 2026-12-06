import { Anek_Latin } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import MobileActions from "../components/MobileActions";

// Anek Latin, from Indian type foundry Ek Type; its width axis gives the headings their wide cut.
const anek = Anek_Latin({ subsets: ["latin"], axes: ["wdth"], variable: "--font-anek", display: "swap" });

export const metadata = {
  title: "V2F Future Finance | Loan Comparison and Eligibility",
  description:
    "Compare personal loan offers, estimate EMI and check eligibility with Vitt Future Finance."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={anek.variable}>
      <body>
        <div className="scroll-progress" aria-hidden="true" />
        <Header />
        <main>{children}</main>
        <Footer />
        <MobileActions />
      </body>
    </html>
  );
}
