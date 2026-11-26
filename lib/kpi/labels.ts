import type { FeedClass } from "@/types";

export const FEED_CLASS_LABELS: Record<FeedClass, string> = {
  A1: "Automatic — source confirmed (Zoho CRM)",
  A2: "Automatic — source access to be confirmed",
  S:  "Semi-automatic — human maintains locked Google Sheet",
  M:  "Manual — entered via dashboard form",
};
