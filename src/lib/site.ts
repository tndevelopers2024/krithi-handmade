/** Shop details. Edit this file before launch. */
export const site = {
  name: "Krithi Handmade",
  /** Country code + number, digits only. Example: "919876543210" */
  whatsapp: "",
  /** Full profile link. Hidden on the site while empty. */
  instagram: "",
  email: "",
  /** Shows sample content and keeps the site out of Google. Set to false once real products are in. */
  preview: true,
  /**
   * Parts that hold sample writing. They show while `preview` is true. On the live
   * site each one stays hidden until you have made it yours and set it to true.
   */
  ready: { making: false, note: false, policies: false },
};

export const shows = (part: keyof typeof site.ready) => site.preview || site.ready[part];

/** Vercel sets this at build time. Set NEXT_PUBLIC_SITE_URL to use your own domain. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");
