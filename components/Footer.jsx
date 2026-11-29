import Arrow from "./Arrow";
import { contact, mainAction } from "../data/site";

export default function Footer({ base = "" }) {
  return (
    <footer className="footer closing" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">Talk to a V2F loan expert</h2>
            <p className="t-small muted">Final approval, rate and amount are the lender’s decision.</p>
          </div>
          <a className="btn btn--primary btn--xl btn--wide" href={`${base}#callback`}>
            {mainAction}
            <Arrow />
          </a>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <a className="nav__logo" href={`${base}#top`}>
                <span className="mark" data-mark="arc" aria-hidden="true"></span>
                {contact.brand}
              </a>
              <p className="footer__lede">Loan comparison from Vitt Future Finance.</p>
            </div>
            <div className="span-2 footer__col">
              <h3>Calculator</h3>
              <ul>
                <li><a href={`${base}#top`}>Eligibility check</a></li>
                <li><a href={`${base}#emi`}>EMI schedule</a></li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Loans</h3>
              <ul>
                <li><a href={`${base}#loans`}>Loan types</a></li>
                <li><a href={`${base}#lenders`}>Banks and NBFCs</a></li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Steps</h3>
              <ul>
                <li><a href={`${base}#steps`}>The loan process</a></li>
                <li><a href={`${base}#callback`}>Documents needed</a></li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Questions</h3>
              <ul>
                <li><a href={`${base}#questions`}>Common questions</a></li>
              </ul>
            </div>
          </div>
          <div className="footer__legal">
            <span>
              &copy; 2026 {contact.company} &nbsp; <a href="/privacy-policy">Privacy</a> &nbsp; <a href="/terms">Terms</a>
            </span>
            <div className="socials"></div>
            <span className="credits">Product names and logos are trademarks of their owners</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
