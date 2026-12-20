/** Company contact details and legal links, used by the footer. */
export const site = {
  name: "The Collective",
  /** Where it's deployed: makes shared links, their pictures and canonical addresses absolute. */
  url: "https://thecollectiveweb.netlify.app",
  phone: "+44 (0) 207 183 5478",
  /** For tel: links: international format, without the "(0)" (which would dial a wrong number). */
  phoneLink: "tel:+442071835478",
  email: "hello@thecollective.com",
  /** Press enquiries. */
  pressEmail: "press@thecollective.com",
  address: ["The Collective", "14 Bedford Square", "London", "WC1B 3JA"],
  legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
    { label: "Cookies", href: "/cookies" },
  ],
};
