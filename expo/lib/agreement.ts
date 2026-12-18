import { money } from "@/lib/format";

/** The service agreement, word for word as on the website checkout. */
export function agreementSections(deposit: number, balance: number): { title: string; body: string }[] {
  return [
    {
      title: "1. Deposit & payment",
      body: `A non-refundable deposit of 50% (${money(deposit)}) is required to secure the booking date. The remaining balance (${money(balance)}) is due on the day of the event, prior to the start of services.`,
    },
    {
      title: "2. Cancellation policy",
      body: "If the Client cancels the event more than 30 days before the event date, the deposit may be applied to a future booking within 12 months. Cancellations within 30 days of the event date will result in forfeiture of the deposit. If Beatmaster DJ cancels, a full refund will be provided.",
    },
    {
      title: "3. Equipment & setup",
      body: "Beatmaster DJ will provide all necessary equipment as outlined in the selected package. The Client agrees to provide adequate space and access to electrical outlets (standard 110V). Setup will begin approximately 1-2 hours before the event start time.",
    },
    {
      title: "4. Music & content",
      body: "The Client may provide song requests and do-not-play lists. Beatmaster DJ reserves the right to modify selections to maintain appropriate event atmosphere and comply with venue policies.",
    },
    {
      title: "5. Liability",
      body: "Beatmaster DJ is not responsible for any injuries or damages caused by guests or third parties. The Client is responsible for ensuring the venue permits amplified music and agrees to indemnify Beatmaster DJ against any claims arising from the event.",
    },
    {
      title: "6. Force majeure",
      body: "Neither party shall be liable for failure to perform due to circumstances beyond their control, including but not limited to: natural disasters, pandemics, government restrictions, or venue cancellations.",
    },
    {
      title: "7. Overtime",
      body: "If the Client requests DJ services beyond the contracted hours, additional time is charged at $200 per hour when pre-booked at least 7 days before the event, or $250 per hour for day-of extensions (subject to availability), billed in 30-minute increments.",
    },
    {
      title: "8. Agreement",
      body: "By signing below, both parties agree to the terms and conditions outlined in this agreement.",
    },
  ];
}
