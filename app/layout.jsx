import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import MobileActions from "../components/MobileActions";

export const metadata = {
  title: "V2F Future Finance | Loan Comparison and Eligibility",
  description:
    "Compare personal loan offers, estimate EMI and check eligibility with Vitt Future Finance."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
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
