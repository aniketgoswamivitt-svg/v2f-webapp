import { cookies } from "next/headers";
import DeskLogin from "../../components/DeskLogin";
import DeskTool from "../../components/DeskTool";
import { DESK_COOKIE, deskEnabled, isSignedIn } from "../../lib/desk";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "DSA desk | V2F Future Finance",
  robots: { index: false, follow: false }
};

// Staff-only page (not linked from the site). Signed in with DSA_DESK_PASSWORD.
export default async function DeskPage() {
  const store = await cookies();
  const signedIn = isSignedIn(store.get(DESK_COOKIE)?.value);

  return (
    <section className="section soft desk-page">
      {!deskEnabled() ? (
        <div className="calc-card desk-login">
          <h2>The desk is not set up</h2>
          <p>Set DSA_DESK_PASSWORD (at least 8 characters) and the lender policy where the site runs. See docs/lender-policy.md.</p>
        </div>
      ) : signedIn ? (
        <DeskTool />
      ) : (
        <DeskLogin />
      )}
    </section>
  );
}
