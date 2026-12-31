import { site } from "./site";

export type Review = { name: string; about: string; stars: 1 | 2 | 3 | 4 | 5; text: string; sample?: boolean };

/**
 * Real reviews, newest first. Add one only if the customer wrote it
 * and agreed to have their name shown.
 */
export const reviews: Review[] = [];

/** Empty layout cards. They show in preview only, never on the live site. */
const samples: Review[] = ["Full set", "Journal", "Note cards and envelopes"].map((about) => ({
  name: "Customer name",
  about,
  stars: 5,
  text: "A customer's own words go here: which design they chose and how they are using it.",
  sample: true,
}));

export const shownReviews = reviews.length ? reviews : site.preview ? samples : [];
