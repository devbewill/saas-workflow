/**
 * navigation.js
 * Centralized navigation configuration.
 * Defines sidebar nav items for each app with support for sections and subitems.
 */
import {
  LayoutDashboard,
  FileText,
  Settings,
  Wallet,
  Building2,
  Network,
  FileSearch,
  UserPlus,
  Trophy,
} from "lucide-react";

/**
 * Get navigation items grouped by sections.
 * @param {string} appId
 * @returns {Array} array of sections with items and optional subitems
 */
export function getNavItems(appId) {
  switch (appId) {
    case "HD_RISTR":
      return [
        {
          text: "Principale",
          items: [
            { icon: LayoutDashboard, label: "Dashboard", path: "/" },
            { icon: FileText, label: "Progetti", path: "/projects" },
            { icon: Wallet, label: "Pagamenti", path: "/payments" },
            { icon: Building2, label: "Imprese", path: "/imprese" },
            { icon: Network, label: "Rete commerciale", path: "/rete-commerciale" },
          ],
        },
        {
          text: "Altro",
          items: [
            { icon: Settings, label: "Impostazioni", path: "/settings" },
          ],
        },
      ];
    case "HD_IMPRESE":
      return [
        {
          text: "Principale",
          items: [
            { icon: LayoutDashboard, label: "Dashboard", path: "/imprese/dashboard" },
            { icon: FileSearch, label: "Servizi HD", path: "/imprese/servizi-hd" },
            { icon: FileText, label: "Progetti", path: "/imprese/progetti" },
            { icon: UserPlus, label: "Invita", path: "/imprese/invita" },
            { icon: Trophy, label: "Gare", path: "/imprese/gare" },
          ],
        },
      ];
    default:
      return [
        {
          text: "Menu",
          items: [
            { icon: LayoutDashboard, label: "Dashboard", path: "/" },
            { icon: FileText, label: "Progetti", path: "/projects" },
            { icon: Wallet, label: "Pagamenti", path: "/payments" },
            { icon: Settings, label: "Impostazioni", path: "/settings" },
          ],
        },
      ];
  }
}
