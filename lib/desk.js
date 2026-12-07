// Server-side: the DSA desk's sign-in. One shared staff password (DSA_DESK_PASSWORD); a signed
// cookie proves the browser has entered it. No password set means the desk stays closed.
import { createHmac, timingSafeEqual } from "node:crypto";

export const DESK_COOKIE = "v2f_desk";
export const DESK_MAX_AGE = 60 * 60 * 12; // 12 hours

const password = () => process.env.DSA_DESK_PASSWORD || "";
const token = () => createHmac("sha256", password()).update("v2f-desk-v1").digest("hex");

const same = (a, b) => {
  const x = Buffer.from(String(a));
  const y = Buffer.from(String(b));
  return x.length === y.length && timingSafeEqual(x, y);
};

export const deskEnabled = () => password().length >= 8;
export const passwordMatches = (attempt) => deskEnabled() && same(attempt ?? "", password());
export const sessionToken = () => token();
export const isSignedIn = (cookieValue) => deskEnabled() && Boolean(cookieValue) && same(cookieValue, token());
