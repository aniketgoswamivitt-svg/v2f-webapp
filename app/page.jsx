import Arrow from "../components/Arrow";
import EligibilityWindow from "../components/EligibilityWindow";
import EmiFrame from "../components/EmiFrame";
import Footer from "../components/Footer";
import Nav from "../components/Nav";
import WhatsAppLink from "../components/WhatsAppLink";
import { leadsConfigured, TIMES } from "../lib/leads";
import { contact, documents, faqs, lenderLogos, loanTypes, mainAction, otherLenders } from "../data/site";

/* type: software (fintech: the calculators are the product's own UI)
   deal: hero centred, nav nav-centre (nav-cards dealt, re-dealt: no photographs), close close-type,
         footer footer-columns, rhythm surface-pairs plus one dark band (#loans), buttons solid, mark arc, ground sand,
         palette: the client's own white, navy and orange (start.mjs brand), type instrument
   moments: pinned-chapters in #steps */

export default function HomePage() {
  // Read when the site is built: with the Supabase keys set the form saves leads, else it opens email.
  const saves = leadsConfigured();
  return (
    <>
      <Nav />
      <main id="top">
        <section className="hero hero--centred" data-enter="" aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text">
              <div className="hero__c">
                <h1 id="hero-h">Compare personal loans at 16 lenders</h1>
                <p className="hero__lead">
                  Enter your salary and current EMIs to see what you can borrow. V2F then runs the
                  whole loan process with you, from the lender match to the payout.
                </p>
                <div className="btn-row">
                  <a className="btn btn--primary" href="#callback">{mainAction}<Arrow /></a>
                  <a className="btn btn--secondary" href="#emi">Calculate an EMI</a>
                </div>
              </div>
              <div className="hero__window" data-fx="gradient-mesh" data-fx-seed="16">
                <EligibilityWindow />
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="emi" aria-labelledby="emi-h">
          <div className="wrap">
            <div className="grid grid--top">
              <h2 className="span-5" id="emi-h">EMI calculator with the full schedule</h2>
              <p className="span-6 start-7 emi__lead">
                Set the amount, the rate a lender quotes and the months you want to repay over. The
                window shows the monthly EMI, the interest you pay in total and the balance after
                every instalment.
              </p>
            </div>
            <EmiFrame />
          </div>
        </section>

        <section className="section ground-inverse" id="loans" aria-labelledby="loans-h">
          <div className="wrap grid grid--top">
            <div className="span-5 stack-4">
              <h2 id="loans-h">Seven kinds of loan, handled from start to finish</h2>
              <p className="loans__lead">
                One V2F expert stays with your file: the eligibility check, the lender comparison,
                the documents, the application and the follow-up until the loan is paid out.
              </p>
              <p><a className="link" href="#steps">See the loan process</a></p>
            </div>
            <ul className="rows span-6 start-7">
              {loanTypes.map((loan) => (
                <li key={loan.name}>
                  <span className="rows__name">{loan.name}</span>
                  <p>{loan.line}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section ground-surface" id="lenders" aria-labelledby="lenders-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="lenders-h">
                16 banks and NBFCs. <span className="muted">One application through V2F.</span>
              </h2>
            </div>
            <ul className="lenders lenders--panel" data-visual="">
              {lenderLogos.map((lender) => (
                <li className="lenders__tile" key={lender.name}>
                  <img src={lender.logo} alt={lender.name} loading="lazy" />
                </li>
              ))}
            </ul>
            <p className="lenders__more">
              Also {otherLenders.slice(0, -1).join(", ")} and {otherLenders.at(-1)}. Rates and rules
              differ by lender and change often, so V2F checks the current policy before you apply. NBFCs
              are non-bank lenders such as Bajaj Finance and Tata Capital.
            </p>
          </div>
        </section>

        <section
          className="section ground-surface"
          id="steps"
          style={{ "--h": 2 }}
          data-moment="pinned-chapters"
          aria-labelledby="steps-h"
        >
          <div className="wrap mo-pc__grid">
            <div className="mo-pc__text">
              <h2 id="steps-h">The loan process in 4 steps</h2>
              <ol className="mo-pc__steps">
                <li className="mo-pc__step">
                  <h3>Check your loan eligibility</h3>
                  <p>Enter your salary, the EMIs you already pay and the amount you need. The estimate appears as you type.</p>
                  <figure className="mo-pc__visual">
                    <div className="shot" role="img" aria-label="The eligibility check showing an estimated loan of ₹18,41,000">
                      <p className="shot__title">Eligibility check</p>
                      <dl>
                        <div><dt>In-hand salary</dt><dd>₹75,000</dd></div>
                        <div><dt>Current EMIs</dt><dd>₹12,000</dd></div>
                        <div><dt>EMI you can afford</dt><dd>₹40,500</dd></div>
                        <div className="is-key"><dt>Estimated loan</dt><dd>₹18,41,000</dd></div>
                      </dl>
                    </div>
                  </figure>
                </li>
                <li className="mo-pc__step">
                  <h3>Compare the lenders that fit you</h3>
                  <p>A V2F expert calls you, checks each lender’s current policy against your profile and explains the rate, tenure and fees of each match.</p>
                  <figure className="mo-pc__visual">
                    <div className="shot" role="img" aria-label="A comparison of lenders: HDFC Bank, ICICI Bank, Bajaj Finance and Tata Capital">
                      <p className="shot__title">Lenders to compare</p>
                      <ul>
                        {lenderLogos.filter((l) => /HDFC|ICICI|Bajaj|Tata/.test(l.name)).map((l) => (
                          <li key={l.name}><img src={l.logo} alt="" loading="lazy" /><span>{l.name}</span></li>
                        ))}
                      </ul>
                    </div>
                  </figure>
                </li>
                <li className="mo-pc__step">
                  <h3>Submit the loan application</h3>
                  <p>You get the list of documents before anything is submitted, and V2F files the application with the lender you choose.</p>
                  <figure className="mo-pc__visual">
                    <div className="shot" role="img" aria-label="A document list: identity, income, employment and bank statements">
                      <p className="shot__title">Documents to keep ready</p>
                      <dl>
                        <div><dt>Identity proof</dt><dd>Ready</dd></div>
                        <div><dt>Income proof</dt><dd>Ready</dd></div>
                        <div><dt>Employment proof</dt><dd>Ready</dd></div>
                        <div className="is-key"><dt>Bank statements</dt><dd>To add</dd></div>
                      </dl>
                    </div>
                  </figure>
                </li>
                <li className="mo-pc__step">
                  <h3>Track the loan until it is paid out</h3>
                  <p>V2F follows up with the lender on verification, the sanction letter and the agreement, and tells you where the file stands.</p>
                  <figure className="mo-pc__visual">
                    <div className="shot" role="img" aria-label="The stages of a loan file: applied, verified, sanctioned and paid out">
                      <p className="shot__title">Where your file stands</p>
                      <dl>
                        <div><dt>Application filed</dt><dd>Done</dd></div>
                        <div><dt>Lender verification</dt><dd>Done</dd></div>
                        <div><dt>Sanction letter</dt><dd>Done</dd></div>
                        <div className="is-key"><dt>Loan paid out</dt><dd>Next</dd></div>
                      </dl>
                    </div>
                  </figure>
                </li>
              </ol>
            </div>
            <div className="mo-pc__visuals frame"></div>
          </div>
        </section>

        <section className="section" id="questions" aria-labelledby="questions-h">
          <div className="wrap grid grid--top">
            <div className="span-5 stack-4">
              <h2 id="questions-h">Questions</h2>
              <p>What people ask before they apply.</p>
              <p><a className="link" href="#callback">Ask a loan expert</a></p>
            </div>
            <div className="faq span-6 start-7">
              {faqs.map((faq) => (
                <div className="faq__item" key={faq.question}>
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="callback" style={{ "--hm": 2 }} aria-labelledby="callback-h">
          <div className="wrap grid grid--top">
            <div className="span-5 stack-4">
              <h2 id="callback-h">Request a callback from V2F</h2>
              <p className="callback__lead">
                Share five details and pick a time. A loan expert calls you to go through the lenders
                that fit.
              </p>
              <p className="t-label callback__docs-h">Documents a lender usually asks for</p>
              <ul className="rows callback__docs">
                {documents.map((doc) => (
                  <li key={doc.name}><span className="rows__name">{doc.name}</span><p>{doc.line}</p></li>
                ))}
              </ul>
              <ul className="callback__direct">
                <li><WhatsAppLink /></li>
                <li><a className="link" href={`tel:+91${contact.phone}`}>Call {contact.phone}</a></li>
                <li><a className="link" href={`tel:+91${contact.phone2}`}>Call {contact.phone2}</a></li>
                <li><a className="link" href={`mailto:${contact.email}`}>Email {contact.email}</a></li>
              </ul>
            </div>
            <form
              className="form span-6 start-7"
              action={`mailto:${contact.email}`}
              method="post"
              encType="text/plain"
              data-endpoint={saves ? "/api/leads" : ""}
              data-sent="Your callback request is in. A V2F loan expert will call you at the time you chose."
              data-failed="We couldn’t send your request. Your details are still here, so try again, or call or WhatsApp us."
              noValidate
            >
              <div className="field">
                <label htmlFor="f-name">Full name</label>
                <input id="f-name" name="name" type="text" autoComplete="name" required aria-describedby="f-name-err" />
                <p className="field__error" id="f-name-err" hidden>Write your full name.</p>
              </div>
              <div className="field">
                <label htmlFor="f-mobile">Mobile number</label>
                <input id="f-mobile" name="mobile" type="tel" autoComplete="tel" inputMode="tel" pattern="[6-9][0-9]{9}" required aria-describedby="f-mobile-err" />
                <p className="field__error" id="f-mobile-err" hidden>Enter your 10-digit mobile number, without +91.</p>
              </div>
              <div className="field">
                <label htmlFor="f-city">City</label>
                <input id="f-city" name="city" type="text" autoComplete="address-level2" required aria-describedby="f-city-err" />
                <p className="field__error" id="f-city-err" hidden>Write the city you live in.</p>
              </div>
              <div className="field">
                <label htmlFor="f-salary">Monthly in-hand salary (₹)</label>
                <input id="f-salary" name="salary" type="text" inputMode="numeric" autoComplete="off" required aria-describedby="f-salary-err" />
                <p className="field__error" id="f-salary-err" hidden>Write your monthly salary as a number.</p>
              </div>
              <div className="field">
                <label htmlFor="f-amount">Loan amount (₹)</label>
                <input id="f-amount" name="amount" type="text" inputMode="numeric" autoComplete="off" required aria-describedby="f-amount-err" />
                <p className="field__error" id="f-amount-err" hidden>Write the loan amount as a number.</p>
              </div>
              <div className="field">
                <label htmlFor="f-time">Best time to call</label>
                <select id="f-time" name="time" required aria-describedby="f-time-err" defaultValue="">
                  <option value="" disabled>Choose a time</option>
                  {TIMES.map((time) => <option key={time}>{time}</option>)}
                </select>
                <p className="field__error" id="f-time-err" hidden>Choose a time for the call.</p>
              </div>
              <div className="field field--full callback__consent">
                <input id="f-consent" name="consent" type="checkbox" value="yes" required aria-describedby="f-consent-err" />
                <label htmlFor="f-consent">I agree that V2F may call me about loan comparison and my application.</label>
                <p className="field__error" id="f-consent-err" hidden>Tick the box so V2F may call you.</p>
              </div>
              <div className="callback__trap" aria-hidden="true">
                <label htmlFor="f-website">Leave this empty</label>
                <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              <div className="btn-row">
                <button className="btn btn--primary" type="submit">{mainAction}</button>
              </div>
              <p className="form__status" role="status" data-form-status=""></p>
              {!saves && <p className="t-small">The button opens your email app with these details, ready to send to V2F.</p>}
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
