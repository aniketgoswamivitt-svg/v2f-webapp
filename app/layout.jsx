import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ScoutMascot from "../components/ScoutMascot";

export const metadata = {
  title: "V2F Future Finance | Loan Comparison and Eligibility",
  description:
    "Compare personal loan offers, estimate EMI and check eligibility with Vitt Future Finance."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <ScoutMascot />
      </body>
    </html>
  );
}
