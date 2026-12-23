<template>
  <!-- Recommendation banner: a Feinwerk plugin this Matomo does not have yet
       (Core/Promotion). Labelled as a recommendation, closable for 30 days per plugin, switched
       off with one click here or under General settings. Nothing is sent: the data
       comes from the cached store list. -->
  <p v-if="switchedOff" class="fwmc-promo-offnote" aria-live="polite">
    {{ tr('PromoOffDone') }}
    <a :href="settingsUrl">{{ tr('PromoOffUndo') }}</a>
  </p>
  <aside
    v-else-if="promo && promo.slug && !hidden"
    class="fwmc-promo"
    :aria-label="tr('PromoLabel')"
  >
    <!-- Without a picture (admins of a site never get one) only the letter, no empty frame. -->
    <div class="fwmc-promo-art" :class="{ 'fwmc-promo-art--none': !hasArtwork }">
      <img
        v-if="hasArtwork"
        :src="proxied(promo.artworkUrl)"
        alt=""
        @error="artworkFailed = true"
      />
      <span v-else class="fwmc-avatar fwmc-avatar--lg" aria-hidden="true">{{ monogram }}</span>
    </div>
    <div class="fwmc-promo-body">
      <span class="fwmc-promo-label">{{ tr('PromoLabel') }}</span>
      <h3 class="fwmc-promo-title">{{ promo.name }}</h3>
      <!-- div, not p: Matomo's "#content p" would change size and gaps on the plugin screen. -->
      <div v-if="promo.description" class="fwmc-promo-text">{{ promo.description }}</div>
      <!-- The free trial is the offer, above the button; the price stands small beside it. An
           admin of a site cannot start it (the store page is no way to it): the text says who can,
           and where. -->
      <div v-if="promo.trialDays" class="fwmc-promo-trial">
        <span class="fwmc-promo-trial-text">{{ promo.forAdmin
          ? tr('PromoTrialAdmin', String(promo.trialDays))
          : tr('PromoTrial', String(promo.trialDays)) }}</span>{{ ' ' }}
        <span v-if="price" class="fwmc-promo-price fwmc-promo-price--small">{{ price }}</span>
      </div>
      <div class="fwmc-promo-actions">
        <!-- An admin (not a super user): the store page in a new tab; the super user installs. -->
        <a
          v-if="promo.forAdmin && safeStoreUrl"
          class="btn fwmc-promo-cta"
          :href="safeStoreUrl"
          target="_blank"
          rel="noopener noreferrer"
        >{{ tr('PromoStoreCta') }}&nbsp;<NewTab /></a>
        <button
          v-else-if="inline"
          type="button"
          class="btn fwmc-promo-cta"
          @click="$emit('open', promo.slug)"
        >{{ tr('PromoCta') }} <span aria-hidden="true">→</span></button>
        <a v-else class="btn fwmc-promo-cta" :href="screenUrl">
          {{ tr('PromoCta') }} <span aria-hidden="true">→</span>
        </a>
        <!-- The way to the super user: the address of the plugin's window in this Matomo, for the
             admin to send. Nothing leaves Matomo by itself. -->
        <button
          v-if="promo.forAdmin"
          type="button"
          class="btn btn-outline fwmc-promo-copy"
          @click="copyLink"
        >{{ copied ? tr('PromoLinkCopied') : tr('PromoCopyLink') }}</button>
        <span v-if="price && !promo.trialDays" class="fwmc-promo-price">{{ price }}</span>
        <span v-if="promo.forAdmin && !promo.trialDays" class="fwmc-promo-note">
          {{ tr('PromoAdminNote') }}
        </span>
        <button
          v-if="!promo.forAdmin && promo.offUrl && promo.offNonce"
          type="button"
          class="fwmc-promo-off"
          :disabled="switching"
          @click="switchOff"
        >{{ switching ? tr('Working') : tr('PromoSettings') }}</button>
        <a v-else-if="!promo.forAdmin" class="fwmc-promo-off" :href="settingsUrl">
          {{ tr('PromoSettings') }}
        </a>
        <!-- The Feinwerk logo of the promo kit: banners carry it wherever possible. -->
        <FeinwerkLogo class="fwmc-promo-logo" />
      </div>
      <span v-if="promo.forAdmin" class="fwmc-sr" role="status"><template v-if="copied">{{
        tr('PromoLinkCopied') }}. {{ tr('PromoLinkFor') }}</template></span>
      <!-- Stays after the first copy: whoever tries the link out meets Matomo's login page. -->
      <div v-if="linkGiven" class="fwmc-promo-note fwmc-promo-for">{{ tr('PromoLinkFor') }}</div>
      <!-- The browser refused: the address to copy by hand. -->
      <label v-if="copyByHand" class="fwmc-promo-link">
        <span>{{ tr('PromoCopyByHand') }}</span>
        <input
          ref="address"
          type="text"
          class="browser-default"
          readonly
          :value="windowAddress"
          @focus="selectAll"
        />
      </label>
    </div>
    <button
      type="button"
      class="fwmc-promo-close"
      :aria-label="tr('PromoClose')"
      :title="tr('PromoClose')"
      @click="dismiss"
    ><span aria-hidden="true">×</span></button>
  </aside>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import { translate } from 'CoreHome';
import FeinwerkLogo from '../FeinwerkLogo/FeinwerkLogo.vue';
import NewTab from '../NewTab/NewTab.vue';
import copyText from '../copyText';
import proxied from '../proxied';
import { Promo } from '../types';
import { priceFromText } from '../vat';

const HIDE_DAYS = 30;
const COPIED_MS = 4000;

function storageKey(slug: string): string {
  return `fwmc.promo.hidden.${slug}`;
}

export default defineComponent({
  components: { FeinwerkLogo, NewTab },
  emits: ['open'],
  props: {
    promo: { type: Object as PropType<Promo|null>, default: null },
    // On the Discover tab the button opens the plugin window right there.
    inline: { type: Boolean, default: false },
  },
  data() {
    let hidden = false;
    try {
      const at = Number(window.localStorage.getItem(storageKey(this.promo?.slug || '')) || 0);
      hidden = at > 0 && Date.now() - at < HIDE_DAYS * 86400000;
    } catch (e) {
      // blocked storage: the banner shows
    }
    return {
      hidden,
      artworkFailed: false,
      switching: false,
      switchedOff: false,
      copied: false,
      copiedTimer: 0,
      copyByHand: false,
      linkGiven: false,
    };
  },
  beforeUnmount() {
    window.clearTimeout(this.copiedTimer);
  },
  computed: {
    hasArtwork(): boolean {
      return !!this.promo?.artworkUrl && !this.artworkFailed;
    },
    monogram(): string {
      return (this.promo?.name || '?').trim().charAt(0).toUpperCase();
    },
    price(): string {
      return priceFromText(this.promo?.priceFrom);
    },
    // Store-controlled URL: bound as an href only when it is http(s).
    safeStoreUrl(): string {
      const url = this.promo?.storeUrl || '';
      return /^https?:\/\//i.test(url) ? url : '';
    },
    screenUrl(): string {
      const slug = encodeURIComponent(this.promo?.slug || '');
      return `index.php?module=FeinwerkMarketplaceConnector&action=index&fwmc_open=${slug}`;
    },
    // The same page as an absolute address: as this browser reaches Matomo, so also behind a proxy.
    windowAddress(): string {
      return new URL(this.screenUrl, window.location.href).href;
    },
    settingsUrl(): string {
      return 'index.php?module=CoreAdminHome&action=generalSettings#/FeinwerkMarketplaceConnector';
    },
  },
  methods: {
    proxied,
    tr(key: string, ...args: string[]): string {
      return translate(`FeinwerkMarketplaceConnector_${key}`, ...args);
    },
    // One click switches all recommendations off (the setting "Show recommendations"); General
    // settings switch them on again. If that fails, the settings page opens instead.
    async switchOff() {
      const url = this.promo?.offUrl || '';
      if (this.switching || !url) {
        return;
      }
      this.switching = true;
      try {
        const response = await fetch(url, {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' },
          body: new URLSearchParams({ nonce: this.promo?.offNonce || '' }),
        });
        const result = await response.json();
        if (result && result.off) {
          this.switchedOff = true;
          return;
        }
      } catch (e) {
        // no answer of ours: fall back to the settings page
      }
      window.location.href = this.settingsUrl;
    },
    async copyLink(event: MouseEvent) {
      const button = event.currentTarget as HTMLElement;
      window.clearTimeout(this.copiedTimer);
      // a second click is said again
      this.copied = false;
      // "Link copied" is shorter, on a phone by two lines: everything keeps its place.
      button.style.minWidth = `${button.offsetWidth}px`;
      button.style.minHeight = `${button.offsetHeight}px`;
      this.copied = await copyText(this.windowAddress);
      this.copyByHand = !this.copied;
      this.linkGiven = true;
      if (this.copied) {
        this.copiedTimer = window.setTimeout(() => {
          this.copied = false;
          button.style.minWidth = '';
          button.style.minHeight = '';
        }, COPIED_MS);
        return;
      }
      button.style.minWidth = '';
      button.style.minHeight = '';
      this.$nextTick(() => {
        const address = this.$refs.address as HTMLElement|undefined;
        if (address) {
          address.focus();
        }
      });
    },
    selectAll(event: FocusEvent) {
      const field = event.target as HTMLInputElement;
      field.select();
      // the browser scrolls to the end of the selection: show the start of the address
      window.requestAnimationFrame(() => {
        field.scrollLeft = 0;
      });
    },
    dismiss() {
      this.hidden = true;
      try {
        window.localStorage.setItem(storageKey(this.promo?.slug || ''), String(Date.now()));
      } catch (e) {
        // blocked storage: hidden until the page reloads
      }
    },
  },
});
</script>
