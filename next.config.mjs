/** The old thin routes now live as sections of the home page. */
const to = (source, hash) => ({ source, destination: `/${hash}`, permanent: false });

const nextConfig = {
  async redirects() {
    return [
      to("/emi-calculator", "#emi"),
      to("/eligibility-calculator", "#top"),
      to("/apply-now", "#callback"),
      to("/callback", "#callback"),
      to("/contact", "#callback"),
      to("/sign-in", "#callback"),
      to("/partner-banks", "#lenders"),
      to("/compare-loans", "#lenders"),
      to("/faq", "#questions"),
      to("/personal-loan", ""),
      to("/about", ""),
      to("/blog", "")
    ];
  }
};

export default nextConfig;
