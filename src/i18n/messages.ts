import { adminEn, adminFil } from "@/i18n/messages/admin";
import { authEn, authFil } from "@/i18n/messages/auth";
import { certificateEn, certificateFil } from "@/i18n/messages/certificate";
import { commonEn, commonFil } from "@/i18n/messages/common";
import { overviewEn, overviewFil } from "@/i18n/messages/overview";
import { paymentEn, paymentFil } from "@/i18n/messages/payment";
import { privacyEn, privacyFil } from "@/i18n/messages/privacy";
import { requestsEn, requestsFil } from "@/i18n/messages/requests";
import { residentEn, residentFil } from "@/i18n/messages/resident";
import { reviewEn, reviewFil } from "@/i18n/messages/review";
import { shellEn, shellFil } from "@/i18n/messages/shell";
import { themeEn, themeFil } from "@/i18n/messages/theme";
import { uploadsEn, uploadsFil } from "@/i18n/messages/uploads";
import { workflowEn, workflowFil } from "@/i18n/messages/workflow";

export type Lang = "en" | "fil";

const en = {
  ...commonEn,
  ...requestsEn,
  ...authEn,
  ...adminEn,
  ...themeEn,
  ...shellEn,
  ...workflowEn,
  ...privacyEn,
  ...uploadsEn,
  ...reviewEn,
  ...residentEn,
  ...paymentEn,
  ...certificateEn,
  ...overviewEn,
};

export type MessageKey = keyof typeof en;

// Kung may kulang o sobrang susi sa Filipino, magkakaroon ng error ang TypeScript
const fil: Record<MessageKey, string> = {
  ...commonFil,
  ...requestsFil,
  ...authFil,
  ...adminFil,
  ...themeFil,
  ...shellFil,
  ...workflowFil,
  ...privacyFil,
  ...uploadsFil,
  ...reviewFil,
  ...residentFil,
  ...paymentFil,
  ...certificateFil,
  ...overviewFil,
};

export const messages: Record<Lang, Record<MessageKey, string>> = { en, fil };
