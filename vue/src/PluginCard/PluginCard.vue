<template>
  <!-- The title button opens the plugin window; its ::after covers the whole card. -->
  <div class="fwmc-card">
    <div class="fwmc-card-media">
      <img
        v-if="row.artworkUrl && !artworkFailed"
        :src="proxied(row.artworkUrl)"
        alt=""
        loading="lazy"
        @error="artworkFailed = true"
      />
      <span v-else class="fwmc-avatar fwmc-avatar--lg" aria-hidden="true">{{ monogram }}</span>
    </div>
    <div class="fwmc-card-body">
      <h3 class="fwmc-card-title">
        <button type="button" class="fwmc-card-link" @click="$emit('open')">
          {{ row.displayName }}
        </button>
        <span class="fwmc-badge" :class="'fwmc-badge--' + row.tier">{{ tierLabel }}</span>
      </h3>
      <p class="fwmc-card-desc" v-if="row.description">{{ row.description }}</p>
      <div class="fwmc-card-foot">
        <span class="fwmc-meta" v-if="row.category">{{ categoryLabel || row.category }}</span>
        <!-- A bought licence: no price any more (a trial keeps it: it can still be bought). -->
        <span class="fwmc-badge fwmc-badge--license-ok" v-if="licensed">
          {{ translate('FeinwerkMarketplaceConnector_LicenseActive') }}
        </span>
        <span class="fwmc-price" v-else-if="price">{{ price }}</span>
        <span class="fwmc-meta fwmc-card-na" v-if="row.availableHere === false">
          {{ translate('FeinwerkMarketplaceConnector_NotAvailableHere') }}
        </span>
        <span class="fwmc-badge fwmc-status--installed" v-if="row.status === 'installed'">
          {{ translate('FeinwerkMarketplaceConnector_StatusInstalled') }}
        </span>
        <!-- After a Matomo major update the connector installs this build itself. -->
        <span
          class="fwmc-badge fwmc-status--not_installed"
          v-else-if="row.switching"
          :title="translate('FeinwerkMarketplaceConnector_SwitchingHint')"
        >
          {{ translate('FeinwerkMarketplaceConnector_Switching') }}
        </span>
        <span
          class="fwmc-badge fwmc-status--update_available"
          v-else-if="row.status === 'update_available'"
        >
          {{ translate('FeinwerkMarketplaceConnector_StatusUpdate') }}
        </span>
        <span
          class="fwmc-badge fwmc-badge--trial"
          v-if="trialText"
          :title="translate('FeinwerkMarketplaceConnector_TrialPitch')"
        >
          {{ trialText }}
        </span>
        <span
          class="fwmc-badge fwmc-badge--beta"
          v-if="row.beta && row.status !== 'installed'"
          :title="translate('FeinwerkMarketplaceConnector_BetaHint')"
        >
          {{ translate('FeinwerkMarketplaceConnector_Beta') }}
        </span>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { translate } from 'CoreHome';
import proxied from '../proxied';
import { priceFromText } from '../vat';

export default defineComponent({
  emits: ['open'],
  props: {
    row: { type: Object as () => any, required: true },
    categoryLabel: { type: String, default: '' },
    // The public list of a Matomo without a connection.
    browsing: { type: Boolean, default: false },
  },
  data() {
    return { artworkFailed: false };
  },
  computed: {
    monogram(): string {
      return (this.row.displayName || '?').trim().charAt(0).toUpperCase();
    },
    licensed(): boolean {
      return !!this.row.license && this.row.license.trial !== true;
    },
    price(): string {
      return priceFromText(this.row.priceFrom);
    },
    // Offered to this Matomo, or, without a connection, named by the public list for its version.
    trialText(): string {
      const { row } = this;
      if (row.status !== 'not_installed' || !(row.trialAvailable || (this.browsing && row.trialDays))) {
        return '';
      }
      return row.trialDays
        ? translate('FeinwerkMarketplaceConnector_CardTrialDays', String(row.trialDays))
        : translate('FeinwerkMarketplaceConnector_CardTrial');
    },
    tierLabel(): string {
      return translate(this.row.tier === 'paid'
        ? 'FeinwerkMarketplaceConnector_TierPaid' : 'FeinwerkMarketplaceConnector_TierFree');
    },
  },
  methods: {
    translate,
    proxied,
  },
});
</script>
