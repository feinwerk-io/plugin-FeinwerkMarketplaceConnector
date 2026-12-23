<template>
  <!-- The "Lizenzen" tab: the paid plugins and their license for this Matomo instance. -->
  <div class="fwmc-licenses">
    <p class="fwmc-licenses-intro">
      {{ translate('FeinwerkMarketplaceConnector_LicensesIntro') }}
      <a v-if="safeAccountUrl" :href="safeAccountUrl" target="_blank" rel="noreferrer noopener">
        {{ translate('FeinwerkMarketplaceConnector_LicensesAccount') }}&nbsp;<NewTab />
      </a>
    </p>
    <p v-if="!paid.length" class="fwmc-empty">
      {{ translate('FeinwerkMarketplaceConnector_LicensesEmpty') }}
    </p>
    <div v-else class="fwmc-tablewrap">
      <table class="fwmc-table entityTable">
        <thead>
          <tr>
            <th>{{ translate('FeinwerkMarketplaceConnector_ColumnPlugin') }}</th>
            <th>{{ translate('FeinwerkMarketplaceConnector_ColumnLicense') }}</th>
            <th>{{ translate('FeinwerkMarketplaceConnector_ColumnInstalled') }}</th>
            <th v-if="hasActions"></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in paid" :key="row.slug">
            <td>
              <button type="button" class="fwmc-link-button" @click="$emit('open', row.slug)">
                {{ row.displayName }}
              </button>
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
                    date(row.license.valid_until),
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
                {{ translate('FeinwerkMarketplaceConnector_TrialEnded', date(row.trialEndedOn)) }}
              </span>
              <span v-else-if="row.needsLicense" class="fwmc-badge fwmc-badge--license-missing">
                {{ translate('FeinwerkMarketplaceConnector_NoLicense') }}
              </span>
              <span v-else>-</span>
            </td>
            <td>
              <template v-if="row.installedVersion">{{ row.installedVersion }}</template>
              <span v-else class="fwmc-badge fwmc-status--not_installed">
                {{ translate('FeinwerkMarketplaceConnector_StatusNotInstalled') }}
              </span>
            </td>
            <!-- Only when a row has a button: an empty column cut the table's edge on a phone. -->
            <td v-if="hasActions">
              <LicenseActions
                v-if="licensingAvailable && row.needsLicense && row.licenseClaimable"
                kind="claim"
                :url="claimUrl"
                :nonce="nonce"
                :slug="row.slug"
              />
              <!-- The free trial first and filled when there is one, buying as the quiet second
                   button, as in the plugin window. -->
              <div
                v-else-if="licensingAvailable && (row.needsLicense || trialRunning(row.license))"
                class="fwmc-actions"
              >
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
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import { translate } from 'CoreHome';
import { PluginRow } from '../types';
import LicenseActions from '../LicenseActions/LicenseActions.vue';
import NewTab from '../NewTab/NewTab.vue';
import trialLabel, { quietBuy, trialRunning } from '../trial';
import { formatDay } from '../labels';

export default defineComponent({
  components: { LicenseActions, NewTab },
  emits: ['open'],
  props: {
    rows: { type: Array as PropType<PluginRow[]>, required: true },
    nonce: { type: String, required: true },
    claimUrl: { type: String, default: '' },
    buyUrl: { type: String, default: '' },
    trialUrl: { type: String, default: '' },
    accountUrl: { type: String, default: '' },
    licensingAvailable: { type: Boolean, default: false },
  },
  computed: {
    paid(): PluginRow[] {
      return this.rows.filter((r) => r.tier === 'paid' || r.needsLicense || r.license);
    },
    hasActions(): boolean {
      return this.licensingAvailable === true
        && this.paid.some((r) => r.needsLicense || trialRunning(r.license));
    },
    safeAccountUrl(): string {
      return /^https?:\/\//i.test(this.accountUrl) ? this.accountUrl : '';
    },
  },
  methods: {
    quietBuy,
    trialRunning,
    translate,
    trialText(row: PluginRow): string {
      return trialLabel(row.license, (day) => this.date(day));
    },
    date(value: string): string {
      return formatDay(value);
    },
  },
});
</script>
