/** Lets any button open a side panel without sharing state. */
export type QuickTarget = { design: string; piece: string };

export const openQuickView = (target: QuickTarget) => window.dispatchEvent(new CustomEvent<QuickTarget>("krithi:quick-view", { detail: target }));
export const openReviews = () => window.dispatchEvent(new Event("krithi:open-reviews"));
