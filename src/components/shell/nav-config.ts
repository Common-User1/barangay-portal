import {
  ClipboardList,
  FileText,
  Inbox,
  Landmark,
  LayoutDashboard,
  Megaphone,
  Search,
  type LucideIcon,
} from "lucide-react";
import type { MessageKey } from "@/i18n/messages";
import type { Profile } from "@/services/auth.service";

export type NavItem = {
  href: string;
  labelKey: MessageKey;
  icon: LucideIcon;
  isActive: (pathname: string) => boolean;
  // Bilang na ipapakita sa tabi ng pangalan (halimbawa mga request na kailangan ng aksyon)
  badge?: "needsAction";
};

export type NavSection = {
  labelKey?: MessageKey;
  items: NavItem[];
};

const exact = (href: string) => (pathname: string) => pathname === href;
const within = (href: string) => (pathname: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

const HOME: NavItem = {
  href: "/",
  labelKey: "nav.home",
  icon: Landmark,
  isActive: exact("/"),
};

const REQUEST: NavItem = {
  href: "/requests/new",
  labelKey: "common.requestDocument",
  icon: FileText,
  isActive: within("/requests/new"),
};

const TRACK: NavItem = {
  href: "/track",
  labelKey: "common.trackRequest",
  icon: Search,
  isActive: within("/track"),
};

const MY_REQUESTS: NavItem = {
  href: "/dashboard",
  labelKey: "nav.myRequests",
  icon: ClipboardList,
  isActive: within("/dashboard"),
};

const OVERVIEW: NavItem = {
  href: "/admin",
  labelKey: "nav.overview",
  icon: LayoutDashboard,
  isActive: exact("/admin"),
};

const REQUESTS: NavItem = {
  href: "/admin/requests",
  labelKey: "admin.nav.requests",
  icon: Inbox,
  isActive: within("/admin/requests"),
  badge: "needsAction",
};

const ANNOUNCEMENTS: NavItem = {
  href: "/admin/announcements",
  labelKey: "admin.nav.announcements",
  icon: Megaphone,
  isActive: within("/admin/announcements"),
};

// Ang laman ng sidebar ayon sa kung sino ang gumagamit (bisita, residente, staff o admin)
export function getNavSections(profile: Profile | null): NavSection[] {
  if (!profile) {
    return [{ items: [HOME, REQUEST, TRACK] }];
  }

  if (profile.role === "staff" || profile.role === "admin") {
    return [
      {
        labelKey: "shell.section.manage",
        items: [OVERVIEW, REQUESTS, ANNOUNCEMENTS],
      },
    ];
  }

  return [{ items: [MY_REQUESTS, REQUEST, TRACK] }];
}
