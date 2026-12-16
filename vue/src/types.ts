// The shapes the server hands to the screen (Controller::index): a plugin row
// (PluginStatusRow) and an item of the "Aufgaben" tab (Core/ActionItems).

// What an install or update changes in the database (Core/DbChangePlan): heavy false = only the
// plugin's own tables change; missing counts as heavy.
export interface DbChange {
  migrations: string[];
  columns: string[];
  // installed log table columns whose definition the build changes (missing from older servers)
  changed?: string[];
  note: string|null;
  heavy?: boolean;
}

export interface PluginRow {
  slug: string;
  displayName: string;
  tier: string;
  installedVersion: string|null;
  latestVersion: string|null;
  status: string;
  needsLicense: boolean;
  license: { status: string, valid_until: string|null, trial?: boolean }|null;
  licenseClaimable: boolean;
  url?: string|null;
  dbChange?: DbChange|null;
  description?: string|null;
  devCheckout?: boolean;
  switching?: boolean;
  inactive?: boolean;
  beta?: boolean;
  trialAvailable?: boolean;
  trialEndedOn?: string|null;
}

export interface ActionItem {
  kind: string;
  severity: string;
  slug: string|null;
  date: string|null;
  components: string[];
}

// The first-step card after connecting (StarterCard).
export interface Starter {
  slug: string;
  name: string;
  line: string;
  version: string;
  artworkUrl: string|null;
  closeUrl: string;
  closeNonce: string;
}

// The recommendation banner (PromoBanner, Recommendation::current).
export interface Promo {
  slug: string;
  name: string;
  description: string;
  artworkUrl: string|null;
  tier: string;
  priceFrom: { amount_eur: string, interval: string, vat_rate?: number }|null;
  // "Switch recommendations off" right here (Recommendation::current).
  offUrl?: string;
  offNonce?: string;
  // An admin who is no super user (admin home): the public store page instead of the plugin window.
  forAdmin?: boolean;
  storeUrl?: string;
}

// The feedback question at the end of the page (FeedbackBar).
export interface FeedbackSettings {
  enabled: boolean;
  supportUrl: string;
  version: string;
}
