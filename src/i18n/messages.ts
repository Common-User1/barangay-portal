import { commonEn, commonFil } from "@/i18n/messages/common";

export type Lang = "en" | "fil";

// Isasama rito ang mga susunod na bahagi ng mga salin (requests, auth, admin)
const en = { ...commonEn };

export type MessageKey = keyof typeof en;

// Kung may kulang o sobrang susi sa Filipino, magkakaroon ng error ang TypeScript
const fil: Record<MessageKey, string> = { ...commonFil };

export const messages: Record<Lang, Record<MessageKey, string>> = { en, fil };
