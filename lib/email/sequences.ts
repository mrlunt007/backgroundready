/**
 * Architecture stub for future automated email sequences.
 * Not activated — checklist delivery and newsletter confirm remain the only sends.
 */

export type EmailSequenceId =
  | "checklist_nurture"
  | "newsletter_onboarding"
  | "service_follow_up";

export type EmailSequenceStep = {
  id: string;
  delayHours: number;
  templateAlias: string;
  requiresMarketingConsent: boolean;
};

export type EmailSequenceDefinition = {
  id: EmailSequenceId;
  description: string;
  steps: EmailSequenceStep[];
};

export const EMAIL_SEQUENCES: EmailSequenceDefinition[] = [
  {
    id: "checklist_nurture",
    description:
      "Optional tips after checklist delivery — only for contacts who opted into marketing.",
    steps: [
      {
        id: "day_3_tip",
        delayHours: 72,
        templateAlias: "checklist-nurture-day-3",
        requiresMarketingConsent: true,
      },
    ],
  },
];

export function isEmailSequenceEnabled(id: EmailSequenceId): boolean {
  void id;
  return false;
}
