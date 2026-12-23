<template>
  <div class="fwmc-manage">
    <BatchUpdate
      v-if="batchShown"
      :candidates="batchCandidates"
      :quiet="tokenRejected"
      :selected="selected"
      :nonce="batchNonce"
      :update-url="batchUpdateUrl"
      :finish-url="batchFinishUrl"
    />
    <!-- Matomo 6 pads table cells wider: a wide table scrolls inside its card. -->
    <div class="fwmc-tablewrap">
      <table class="fwmc-table entityTable">
        <thead>
          <tr>
            <!-- Selection column only with more than one to select (one has its own button). -->
            <th v-if="batchCandidates.length > 1" class="fwmc-select">
              <label>
                <input
                  type="checkbox"
                  :checked="allSelected"
                  :aria-label="translate('FeinwerkMarketplaceConnector_BatchSelectAll')"
                  @change="toggleAll"
                />
                <span></span>
              </label>
            </th>
            <th>{{ translate('FeinwerkMarketplaceConnector_ColumnPlugin') }}</th>
            <th>{{ translate('FeinwerkMarketplaceConnector_ColumnLicense') }}</th>
            <th>{{ translate('FeinwerkMarketplaceConnector_ColumnVersion') }}</th>
            <th>{{ translate('FeinwerkMarketplaceConnector_ColumnStatus') }}</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <!-- Installed plugins first, those that need the admin at the top; then the others
               under their own heading. -->
          <template v-for="group in groups" :key="group.key">
            <tr v-if="group.heading" class="fwmc-group">
              <th :colspan="columnCount" scope="rowgroup">{{ group.heading }}</th>
            </tr>
            <tr v-for="row in group.rows" :key="row.slug">
              <td v-if="batchCandidates.length > 1" class="fwmc-select">
                <label v-if="canBatch(row)">
                  <input
                    v-model="selected"
                    type="checkbox"
                    :value="row.slug"
                    :aria-label="translate(
                      'FeinwerkMarketplaceConnector_BatchSelect',
                      row.displayName,
                    )"
                  />
                  <span></span>
                </label>
              </td>
              <td class="fwmc-col-plugin">
                <div class="fwmc-plugin-cell">
                  <span class="fwmc-avatar" aria-hidden="true">
                    {{ monogram(row.displayName) }}
                  </span>
                  <div>
                    <div class="fwmc-name">{{ row.displayName }}</div>
                    <div class="fwmc-desc" v-if="row.description" :title="row.description">
                      {{ row.description }}
                    </div>
                    <a
                      v-if="row.url"
                      :href="row.url"
                      target="_blank"
                      rel="noreferrer noopener"
                      class="fwmc-learn"
                    >
                      {{ translate('FeinwerkMarketplaceConnector_LearnMore') }}&nbsp;<NewTab />
                    </a>
                  </div>
                </div>
              </td>
              <td>
                <span v-if="row.license && trialText(row)" class="fwmc-badge fwmc-badge--trial">
                  {{ trialText(row) }}
                </span>
                <span v-else-if="row.license" class="fwmc-badge fwmc-badge--license-ok">
                  {{ translate('FeinwerkMarketplaceConnector_LicenseActive') }}
                  <template v-if="row.license.valid_until">
                    · {{ translate(
                      'FeinwerkMarketplaceConnector_LicenseUntil',
                      formatDay(row.license.valid_until),
                    ) }}
                  </template>
                </span>
                <span
                  v-else-if="row.trial && row.trial.state === 'paused'"
                  class="fwmc-badge fwmc-badge--license-missing"
                >
                  {{ translate('FeinwerkMarketplaceConnector_TrialPaused') }}
                </span>
                <span
                  v-else-if="row.needsLicense && row.trialEndedOn"
                  class="fwmc-badge fwmc-badge--license-missing"
                >
                  {{ translate(
                    'FeinwerkMarketplaceConnector_TrialEnded',
                    formatDay(row.trialEndedOn),
                  ) }}
                </span>
                <span v-else-if="row.needsLicense" class="fwmc-badge fwmc-badge--license-missing">
                  {{ translate('FeinwerkMarketplaceConnector_NoLicense') }}
                </span>
                <span v-else-if="row.tier !== 'paid'" class="fwmc-meta">
                  {{ tierLabel(row.tier) }}
                </span>
                <span v-else>-</span>
              </td>
              <td class="fwmc-version">
                <template v-if="row.installedVersion">{{ row.installedVersion }}</template>
                <template v-if="row.installedVersion && row.status === 'update_available'">
                  →
                </template>
                <template v-if="!row.installedVersion || row.status === 'update_available'">
                  {{ row.latestVersion || '-' }}
                </template>
                <span
                  v-if="row.beta"
                  class="fwmc-badge fwmc-badge--beta"
                  :title="translate('FeinwerkMarketplaceConnector_BetaHint')"
                >{{ translate('FeinwerkMarketplaceConnector_Beta') }}</span>
              </td>
              <td>
                <!-- The status says it, not only the action cell. -->
                <span
                  v-if="row.switching"
                  class="fwmc-badge fwmc-status--not_installed"
                  :title="translate('FeinwerkMarketplaceConnector_SwitchingHint')"
                >{{ translate('FeinwerkMarketplaceConnector_Switching') }}</span>
                <span v-else class="fwmc-badge" :class="'fwmc-status--' + row.status">
                  {{ statusLabel(row.status) }}
                </span>
                <span
                  v-if="row.inactive"
                  class="fwmc-badge fwmc-status--inactive"
                  :title="translate('FeinwerkMarketplaceConnector_StatusInactiveHint')"
                >{{ translate('FeinwerkMarketplaceConnector_StatusInactive') }}</span>
              </td>
              <td>
                <InstallForm
                  v-if="actionFor(row)"
                  :action-url="actionUrl(row)"
                  :nonce="nonce"
                  :slug="row.slug"
                  :version="row.latestVersion || ''"
                  :label="actionFor(row) || ''"
                  :plugin-name="row.displayName"
                  :is-update="row.status === 'update_available'"
                  :quiet="tokenRejected || batchShown || row.status !== 'update_available'"
                  :db-change="row.dbChange || null"
                  :held="dbHeld.includes(row.slug) && row.status === 'update_available'"
                />
                <LicenseActions
                  v-else-if="licensingAvailable && row.licenseClaimable"
                  kind="claim"
                  :url="claimUrl"
                  :nonce="nonce"
                  :slug="row.slug"
                  :quiet="tokenRejected"
                />
                <!-- The free trial first and filled when there is one, buying as the quiet second
                     button, as on the Licenses tab and in the plugin window. -->
                <div v-else-if="canBuy(row)" class="fwmc-actions">
                  <LicenseActions
                    v-if="row.trialAvailable && trialUrl"
                    kind="trial"
                    :url="trialUrl"
                    :nonce="nonce"
                    :slug="row.slug"
                  />
                  <LicenseActions
                    kind="buy"
                    :url="buyUrl"
                    :nonce="nonce"
                    :slug="row.slug"
                    :quiet="quietBuy(row, !!trialUrl)"
                  />
                </div>
                <a
                  v-else-if="row.inactive && activateUrl"
                  class="btn fwmc-primary"
                  :href="activateLink(activateUrl, row.slug)"
                  :title="translate('FeinwerkMarketplaceConnector_StatusInactiveHint')"
                >{{ translate('FeinwerkMarketplaceConnector_Activate') }}</a>
                <span
                  v-else-if="row.devCheckout && row.status === 'update_available'"
                  class="fwmc-badge fwmc-status--not_installed"
                  :title="translate('FeinwerkMarketplaceConnector_DevCheckoutHint')"
                >
                  {{ translate('FeinwerkMarketplaceConnector_DevCheckout') }}
                </span>
                <span v-else-if="!row.latestVersion" class="fwmc-meta">
                  {{ translate('FeinwerkMarketplaceConnector_NoVersionYet') }}
                </span>
              </td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { translate } from 'CoreHome';
import InstallForm from '../InstallForm/InstallForm.vue';
import LicenseActions from '../LicenseActions/LicenseActions.vue';
import BatchUpdate from '../BatchUpdate/BatchUpdate.vue';
import NewTab from '../NewTab/NewTab.vue';
import canBatch from '../batch';
import activateLink from '../activate';
import trialLabel, { quietBuy, trialRunning } from '../trial';
import { tierLabel, formatDay } from '../labels';
import { PluginRow } from '../types';

type Row = PluginRow;

export default defineComponent({
  components: {
    InstallForm, LicenseActions, BatchUpdate, NewTab,
  },
  inject: { wordpress: { from: 'fwmcWordPress', default: false } },
  props: {
    rows: { type: Array as () => Row[], required: true },
    nonce: { type: String, required: true },
    // Base URLs for the install/update actions, built server-side with linkTo()
    // so they keep whatever idSite/period/date params the admin page carries.
    // slug/version travel as hidden POST fields, mirroring the pre-Vue twig forms.
    installUrl: { type: String, required: true },
    updateUrl: { type: String, required: true },
    activateUrl: { type: String, default: '' },
    dbHeld: { type: Array as () => string[], default: () => [] },
    // No update gets through then: "Connect again" in the note above is the filled button.
    tokenRejected: { type: Boolean, default: false },
    claimUrl: { type: String, default: '' },
    buyUrl: { type: String, default: '' },
    trialUrl: { type: String, default: '' },
    licensingAvailable: { type: Boolean, default: false },
    // "Update several at once" (BatchUpdate).
    selfSlug: { type: String, default: 'FeinwerkMarketplaceConnector' },
    batchNonce: { type: String, default: '' },
    batchUpdateUrl: { type: String, default: '' },
    batchFinishUrl: { type: String, default: '' },
  },
  data() {
    return { selected: [] as string[] };
  },
  computed: {
    // "Update all" is the one filled button then, the single updates are quiet.
    batchShown(): boolean {
      return this.batchCandidates.length > 1 && !!this.batchNonce;
    },
    // Matomo for WordPress updates one plugin at a time: no selection column there.
    batchCandidates(): Row[] {
      if (this.wordpress === true) return [];
      return this.rows.filter((r) => canBatch(r, this.selfSlug));
    },
    // The installed plugins, those that need the admin first (an update, a missing licence, an
    // inactive plugin), else in the store's order; then the plugins not installed here.
    groups(): { key: string, heading: string, rows: Row[] }[] {
      const installed = this.rows.filter((r) => r.installedVersion !== null);
      const rank = (r: Row) => (this.needsAdmin(r) ? 0 : 1);
      const sorted = installed
        .map((r, i) => ({ r, i }))
        .sort((a, b) => rank(a.r) - rank(b.r) || a.i - b.i)
        .map((x) => x.r);
      const others = this.rows.filter((r) => r.installedVersion === null);
      const groups = [{ key: 'installed', heading: '', rows: sorted }];
      if (others.length) {
        groups.push({
          key: 'other',
          heading: translate(
            'FeinwerkMarketplaceConnector_ManageNotInstalled',
            String(others.length),
          ),
          rows: others,
        });
      }
      return groups;
    },
    columnCount(): number {
      return this.batchCandidates.length > 1 ? 6 : 5;
    },
    allSelected(): boolean {
      const all = this.batchCandidates.length;
      return all > 0 && this.selected.length === all;
    },
  },
  methods: {
    quietBuy,
    translate,
    tierLabel,
    formatDay,
    activateLink,
    trialText(row: Row): string {
      return trialLabel(row.license, formatDay);
    },
    canBatch(row: Row): boolean {
      // Matomo for WordPress: no "update several at once" (WordPress updates the plugins there).
      return !(this as unknown as { wordpress: boolean }).wordpress && canBatch(row, this.selfSlug);
    },
    toggleAll() {
      this.selected = this.allSelected ? [] : this.batchCandidates.map((r) => r.slug);
    },
    monogram(name: string): string {
      return (name || '?').trim().charAt(0).toUpperCase();
    },
    statusLabel(status: string): string {
      const map: Record<string, string> = {
        installed: 'FeinwerkMarketplaceConnector_StatusInstalled',
        update_available: 'FeinwerkMarketplaceConnector_StatusUpdate',
        not_installed: 'FeinwerkMarketplaceConnector_StatusNotInstalled',
      };
      return translate(map[status] || 'FeinwerkMarketplaceConnector_StatusNotInstalled');
    },
    // A paid plugin without a license that the account cannot claim: buy it from the store.
    canBuy(row: Row): boolean {
      // Without a licence, or during a free trial.
      return this.licensingAvailable && !row.licenseClaimable
        && ((row.needsLicense && !row.license) || trialRunning(row.license))
        && !!row.latestVersion && !row.devCheckout;
    },
    needsAdmin(row: Row): boolean {
      return this.actionFor(row) !== null || !!row.inactive || (row.needsLicense && !row.license);
    },
    actionFor(row: Row): string|null {
      if (!row.latestVersion) return null;
      if (row.devCheckout) return null;
      if (row.switching) return null;
      if (row.needsLicense && !row.license) return null;
      if (row.status === 'not_installed') return translate('FeinwerkMarketplaceConnector_Install');
      if (row.status === 'update_available') {
        return translate('FeinwerkMarketplaceConnector_UpdateTo', row.latestVersion);
      }
      return null;
    },
    actionUrl(row: Row): string {
      return row.status === 'update_available' ? this.updateUrl : this.installUrl;
    },
  },
});
</script>
