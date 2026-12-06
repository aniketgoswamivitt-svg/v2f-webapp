import ProductPage from "../../components/ProductPage";
import { productBySlug } from "../../data/products";

// Kept at its old address (it is in the main navigation); same content as /loans/personal-loan.
export const metadata = {
  title: "Personal Loan | V2F Future Finance",
  description: "Unsecured loan, mostly for salaried people. What lenders check, how the amount is worked out, documents, and which lenders offer it."
};

export default function PersonalLoanPage() {
  return <ProductPage product={productBySlug["personal-loan"]} />;
}
