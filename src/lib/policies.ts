/**
 * SAMPLE TERMS in the style of small handmade shops. Read every line and change
 * the days and rules to what you will really do, then set ready.policies in site.ts.
 */
export const policies = [
  {
    slug: "shipping",
    title: "Shipping",
    intro: "Orders are confirmed on WhatsApp. We tell you the delivery charge and the expected date before you pay.",
    sections: [
      ["When we send it", "Pieces in stock are packed and sent within 3 to 5 working days of payment. Large and custom orders take longer, and we agree a date with you first."],
      ["How long it takes", "Within India, usually 3 to 7 working days after it leaves us, depending on your pincode."],
      ["Tracking", "We send you the tracking number on WhatsApp once the parcel is with the courier."],
      ["Your address", "Please check your address and phone number before you confirm. If a parcel comes back because either was wrong, sending it again costs a second delivery charge."],
      ["Outside India", "Message us before ordering and we will tell you whether we can send there and what it costs."],
    ],
  },
  {
    slug: "returns",
    title: "Returns and refunds",
    intro: "If something reaches you damaged or wrong, we will put it right.",
    sections: [
      ["Damaged or wrong items", "Message us on WhatsApp within 48 hours of delivery with photos. A video of you opening the parcel helps. We replace the item, or refund you if we cannot."],
      ["Handmade differences", "Small differences in colour, gold and cutting are part of handmade work and are not faults."],
      ["Change of mind", "We make pieces in small numbers, so we do not take back unused items because of a change of mind."],
      ["Cancelling", "You can cancel for a full refund until the parcel is sent. Custom orders cannot be cancelled once work has started."],
      ["Refunds", "Refunds go back the way you paid, within 5 to 7 working days of our confirmation."],
      ["Your rights", "Nothing here limits your rights under Indian consumer law."],
    ],
  },
  {
    slug: "privacy",
    title: "Privacy",
    intro: "This site has no accounts, no payment forms and no advertising or tracking cookies.",
    sections: [
      ["Your basket", "Your basket is saved in your own browser so it is still there when you come back. We do not receive it until you send us the message."],
      ["WhatsApp", "Ordering or chatting opens WhatsApp. What you send there, such as your name, phone number and address, reaches us, and WhatsApp handles it under its own privacy policy."],
      ["How we use it", "We use your details to handle your order and answer you. We share your address and phone number with the courier who delivers. We do not sell your details."],
      ["Website logs", "The company that hosts this site may keep standard server records, such as IP address and pages visited, to keep it running."],
      ["Reviews", "We ask before showing your name or your words on this site."],
      ["Removing your details", "Message us on WhatsApp and ask us to delete them."],
    ],
  },
];
