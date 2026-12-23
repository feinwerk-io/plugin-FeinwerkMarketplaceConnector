<template>
  <MatomoDialog v-model="opened" @close="$emit('close')">
    <div class="fwmc fwmc-modal uiControl">
      <!-- What the last action here answered (e.g. the store refused a purchase), at the top of the
           window instead of behind it. -->
      <div v-if="notice && notice.message" class="alert fwmc-window-notice" :class="noticeClass">
        <p>{{ notice.message }}</p>
        <!-- Buying and the free trial both need the customer account. -->
        <p v-if="notice.connect">
          {{ translate('FeinwerkMarketplaceConnector_NoAccountNext') }}
        </p>
        <form
          v-if="notice.connect && connectUrl"
          method="post"
          :action="connectUrl"
          @submit="onConnectSubmit"
        >
          <input type="hidden" name="nonce" :value="nonce" />
          <button type="submit" class="btn fwmc-primary">
            {{ translate('FeinwerkMarketplaceConnector_ConnectButton') }}
          </button>
        </form>
      </div>
      <div v-if="loading" class="loadingPiwik">
        <img src="plugins/Morpheus/images/loading-blue.gif" alt="" />
        {{ translate('General_Loading') }}
      </div>

      <div v-else-if="errorMessage !== null" class="alert alert-warning">
        {{ translate('FeinwerkMarketplaceConnector_DetailError') }} {{ errorMessage }}
        <!-- A way out. -->
        <button v-if="slug" type="button" class="btn btn-outline fwmc-retry" @click="open(slug)">
          {{ translate('FeinwerkMarketplaceConnector_TryAgain') }}
        </button>
      </div>

      <template v-else-if="detail">
        <div class="fwmc-note" v-if="stale">
          {{ translate(errorKind === 'auth'
            ? 'FeinwerkMarketplaceConnector_AuthErrorNote'
            : 'FeinwerkMarketplaceConnector_CachedNote') }}
        </div>

        <div class="fwmc-modal-head">
          <div class="fwmc-card-media fwmc-card-media--modal">
            <img
              v-if="detail.artwork_url && !artworkFailed"
              :src="proxied(detail.artwork_url)"
              :alt="detail.display_name"
              @error="artworkFailed = true"
            />
            <span v-else class="fwmc-avatar fwmc-avatar--lg">{{ monogram }}</span>
          </div>
          <div class="fwmc-modal-headtext">
            <h2 tabindex="-1" class="fwmc-modal-title">{{ detail.display_name }}</h2>
            <p class="fwmc-sub" v-if="description">{{ description }}</p>
            <p class="fwmc-meta">
              <span class="fwmc-badge" :class="'fwmc-badge--' + detail.tier">
                {{ tierLabel(detail.tier) }}
              </span>
              <span v-if="detail.category" class="fwmc-badge fwmc-badge--category">
                {{ categoryLabel(detail.category) }}
              </span>
              <template v-if="latestVersionInfo"> · v{{ latestVersionInfo.version }}
                <template v-if="latestVersionInfo.matomo_min">
                  · Matomo&nbsp;≥&nbsp;{{ latestVersionInfo.matomo_min }}</template>
                <template v-if="latestVersionInfo.php_min">
                  · PHP&nbsp;≥&nbsp;{{ latestVersionInfo.php_min }}</template>
              </template>
            </p>

            <div class="fwmc-cta fwmc-cta--top">
              <ConnectActions
                v-if="cta === 'connect'"
                :connect-url="connectUrl"
                :nonce="nonce"
                :row="row"
              />
              <InstallForm
                v-else-if="cta === 'install' || cta === 'update'"
                :action-url="actionUrl"
                :nonce="nonce"
                :slug="slug"
                :version="row.latestVersion"
                :label="cta === 'install'
                  ? translate('FeinwerkMarketplaceConnector_Install')
                  : translate('FeinwerkMarketplaceConnector_UpdateTo', row.latestVersion)"
                :plugin-name="row.displayName"
                :is-update="cta === 'update'"
                :db-change="row.dbChange || null"
                :held="cta === 'update' && targetHasDbWarning"
              />
              <LicenseActions
                v-else-if="cta === 'claim'"
                kind="claim"
                :url="claimUrl"
                :nonce="nonce"
                :slug="slug"
              />
              <!-- One filled action: the free trial when there is one, buying as the quiet second
                   button (the plan cards buy directly). -->
              <template v-else-if="cta === 'buyhere'">
                <LicenseActions
                  v-if="trialOffered"
                  kind="trial"
                  :url="trialUrl"
                  :nonce="nonce"
                  :slug="slug"
                  :days="row.trialDays || 0"
                />
                <a v-if="paused" class="btn fwmc-primary" :href="safeAccountUrl" target="_blank"
                   rel="noreferrer noopener">
                  {{
                    translate('FeinwerkMarketplaceConnector_Task_confirm_address')
                  }}&nbsp;<NewTab />
                </a>
                <LicenseActions
                  kind="buy"
                  :url="buyUrl"
                  :nonce="nonce"
                  :slug="slug"
                  :quiet="trialOffered || paused"
                />
              </template>
              <a
                v-else-if="cta === 'buy' && safeStorefrontUrl"
                :href="safeStorefrontUrl"
                target="_blank"
                rel="noreferrer noopener"
                class="fwmc-buy-link"
              >
                {{ translate('FeinwerkMarketplaceConnector_BuyOnMarketplace') }}&nbsp;<NewTab />
              </a>
              <span
                v-else-if="cta === 'dev'"
                class="fwmc-badge fwmc-status--not_installed"
                :title="translate('FeinwerkMarketplaceConnector_DevCheckoutHint')"
              >
                {{ translate('FeinwerkMarketplaceConnector_DevCheckout') }}
              </span>
              <span v-else-if="cta === 'switching'" class="fwmc-badge fwmc-status--not_installed"
                    :title="translate('FeinwerkMarketplaceConnector_SwitchingHint')">
                {{ translate('FeinwerkMarketplaceConnector_Switching') }}
              </span>
              <a
                v-else-if="cta === 'activate'"
                class="btn fwmc-primary"
                :href="activateHref"
                :title="translate('FeinwerkMarketplaceConnector_StatusInactiveHint')"
              >{{ translate('FeinwerkMarketplaceConnector_Activate') }}</a>
              <a v-else-if="cta === 'current' && row.openUrl" class="btn fwmc-primary"
                 :href="row.openUrl">{{ translate('FeinwerkMarketplaceConnector_OpenPlugin') }}</a>
              <span v-else-if="cta === 'current'" class="fwmc-badge fwmc-status--installed">
                {{ translate('FeinwerkMarketplaceConnector_StatusCurrent') }}
              </span>
              <span v-else class="fwmc-meta">
                {{ noVersionText }}
              </span>
              <LicenseActions
                v-if="buyDuringTrial"
                kind="buy"
                quiet
                :url="buyUrl"
                :nonce="nonce"
                :slug="slug"
              />
              <!-- The licence state right next to the button it explains. -->
              <div class="fwmc-license-state" v-if="licenseState">
                <span v-if="row && row.license && trialText" class="fwmc-badge fwmc-badge--trial">
                  {{ trialText }}
                </span>
                <span v-else-if="row && row.license" class="fwmc-badge fwmc-badge--license-ok">
                  {{ translate('FeinwerkMarketplaceConnector_LicenseActive') }}
                  <template v-if="row.license.valid_until">
                    · {{ translate(
                      'FeinwerkMarketplaceConnector_LicenseUntil',
                      formatDay(row.license.valid_until),
                    ) }}
                  </template>
                </span>
                <span v-else-if="trial && trial.state === 'paused'"
                      class="fwmc-badge fwmc-badge--license-missing">
                  {{ translate('FeinwerkMarketplaceConnector_TrialPaused') }}
                </span>
                <span
                  v-else-if="row && row.needsLicense && row.trialEndedOn"
                  class="fwmc-badge fwmc-badge--license-missing"
                >
                  {{ translate(
                    'FeinwerkMarketplaceConnector_TrialEnded',
                    formatDay(row.trialEndedOn),
                  ) }}
                </span>
                <span
                  v-else-if="row && row.needsLicense"
                  class="fwmc-badge fwmc-badge--license-missing"
                >
                  {{ translate('FeinwerkMarketplaceConnector_NoLicense') }}
                </span>
              </div>
            </div>
            <TrialNote
              v-if="trial && trialNote"
              :row="row"
              :trial="trial"
              :account-url="accountUrl"
            />
            <!-- Trying comes before paying: the trial is promoted instead of
                 "Buy a license". -->
            <!-- The explanation right at the button, the store's page after it. -->
            <div v-if="cta === 'connect'" class="fwmc-trial-pitch">
              <p>{{ connectPitch }}</p>
              <p v-if="priceLine">{{ priceLine }}</p>
              <a v-if="safeStorefrontUrl" :href="safeStorefrontUrl" target="_blank"
                 rel="noreferrer noopener">
                {{ translate('FeinwerkMarketplaceConnector_ViewInStore') }}&nbsp;<NewTab />
              </a>
            </div>
            <p v-else-if="cta === 'buyhere' && trialOffered" class="fwmc-trial-pitch">
              {{ translate('FeinwerkMarketplaceConnector_TrialPitch') }}
            </p>
            <!-- No trial here: why, when the admin can change it (store field
                 trial_unavailable_reason). -->
            <p v-else-if="cta === 'buyhere' && trialReasonText" class="fwmc-trial-pitch">
              {{ trialReasonText }}
              <a v-if="trialReasonAccount" :href="trialReasonAccount" target="_blank"
                 rel="noreferrer noopener">
                {{ translate('FeinwerkMarketplaceConnector_Task_confirm_address') }}&nbsp;<NewTab />
              </a>
            </p>
          </div>
        </div>

        <div class="fwmc-modal-columns">
          <div class="fwmc-modal-main">
            <!-- The store cleans both fields already; Matomo's own filter is the second lock. -->
            <div
              v-if="longDescription"
              ref="description"
              v-html="$sanitize(longDescription)"
            ></div>
            <template v-if="screenshots.length">
              <h3>{{ translate('FeinwerkMarketplaceConnector_Screenshots') }}</h3>
              <div class="fwmc-shots">
                <!-- Real buttons, no role attribute: Matomo's dialog turns every [role]
                     element in the window into an empty footer button (HarnessTest). -->
                <button v-for="(shot, i) in screenshots" :key="shot" type="button" class="fwmc-shot"
                        @click="lightbox = shot">
                  <img :src="proxied(shot)" @error="hideImage"
                       :alt="`${translate('FeinwerkMarketplaceConnector_Screenshots')} ${i + 1}`" />
                </button>
              </div>
            </template>
          </div>

          <!-- Only with something to show: an empty side column squeezed the text. With a bought
               licence the plans are folded in the foot. -->
          <div
            class="fwmc-modal-side"
            v-if="features.length || (plans.length && !ownsLicense)"
          >
            <template v-if="features.length">
              <h3>{{ translate('FeinwerkMarketplaceConnector_Features') }}</h3>
              <ul class="fwmc-features">
                <li v-for="f in features" :key="f">{{ f }}</li>
              </ul>
            </template>

            <template v-if="plans.length && !ownsLicense">
              <h3>{{ translate('FeinwerkMarketplaceConnector_Plans') }}</h3>
              <template v-for="plan in plans" :key="plan.name_en">
                <!-- Not bought yet (or in a trial): straight to this plan's checkout, bound to this
                     Matomo, back here afterwards. -->
                <form
                  v-if="planCheckout(plan)"
                  method="post"
                  :action="buyUrl"
                  class="fwmc-plan-form"
                  @submit="onPlanSubmit($event, plan)"
                >
                  <input type="hidden" name="nonce" :value="nonce" />
                  <input type="hidden" name="slug" :value="slug" />
                  <input type="hidden" name="plan" :value="plan.id" />
                  <button
                    type="submit"
                    class="fwmc-plan-link fwmc-plan-button"
                    :disabled="planBusy !== null"
                    :aria-busy="planBusy === plan.id"
                  >
                    <PlanCard :plan="plan" buy :busy="planBusy === plan.id" />
                  </button>
                </form>
                <a v-else-if="safeStorefrontUrl" :href="safeStorefrontUrl" target="_blank"
                   rel="noreferrer noopener" class="fwmc-plan-link">
                  <PlanCard :plan="plan" /><NewTab words-only />
                </a>
                <PlanCard v-else :plan="plan" />
              </template>
            </template>

          </div>
        </div>

        <div class="fwmc-modal-foot">
          <!-- With a bought licence the plans are only information: folded, by the versions. -->
          <details v-if="plans.length && ownsLicense" class="fwmc-versions fwmc-plans-fold">
            <summary>{{ translate('FeinwerkMarketplaceConnector_Plans') }}</summary>
            <div class="fwmc-plans-folded">
              <PlanCard v-for="plan in plans" :key="plan.name_en" :plan="plan" />
            </div>
          </details>
          <details
            v-if="connected && detail.versions && detail.versions.length"
            class="fwmc-versions"
          >
            <summary>{{ translate('FeinwerkMarketplaceConnector_Versions') }}</summary>
            <div class="fwmc-tablewrap">
              <table class="fwmc-table entityTable">
                <tbody>
                  <tr v-for="v in detail.versions" :key="v.version">
                    <td>v{{ v.version }}</td>
                    <td>{{ formatDay(v.released_at) }}</td>
                    <td>{{ channelLabel(v.channel) }}</td>
                    <td>
                      <template v-if="v.matomo_min">Matomo&nbsp;≥&nbsp;{{ v.matomo_min }}</template>
                      <template v-if="v.php_min"> · PHP&nbsp;≥&nbsp;{{ v.php_min }}</template>
                    </td>
                    <td>
                      <span v-if="v.db_warning" class="fwmc-badge fwmc-badge--dbwarn">
                        {{ translate('FeinwerkMarketplaceConnector_DbWarning') }}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </details>

          <div class="fwmc-cta">
            <ConnectActions
              v-if="cta === 'connect'"
              :connect-url="connectUrl"
              :nonce="nonce"
              :row="row"
            />
            <InstallForm
              v-else-if="cta === 'install' || cta === 'update'"
              :action-url="actionUrl"
              :nonce="nonce"
              :slug="slug"
              :version="row.latestVersion"
              :label="cta === 'install'
                ? translate('FeinwerkMarketplaceConnector_Install')
                : translate('FeinwerkMarketplaceConnector_UpdateTo', row.latestVersion)"
              :plugin-name="row.displayName"
              :is-update="cta === 'update'"
              :db-change="row.dbChange || null"
              :held="cta === 'update' && targetHasDbWarning"
            />
            <LicenseActions
              v-else-if="cta === 'claim'"
              kind="claim"
              :url="claimUrl"
              :nonce="nonce"
              :slug="slug"
            />
            <!-- One filled action: the free trial when there is one, buying as the quiet second
                 button (the plan cards buy directly). -->
            <template v-else-if="cta === 'buyhere'">
              <LicenseActions
                v-if="trialOffered"
                kind="trial"
                :url="trialUrl"
                :nonce="nonce"
                :slug="slug"
                :days="row.trialDays || 0"
              />
              <a v-if="paused" class="btn fwmc-primary" :href="safeAccountUrl" target="_blank"
                 rel="noreferrer noopener">
                {{ translate('FeinwerkMarketplaceConnector_Task_confirm_address') }}&nbsp;<NewTab />
              </a>
              <LicenseActions
                kind="buy"
                :url="buyUrl"
                :nonce="nonce"
                :slug="slug"
                :quiet="trialOffered || paused"
              />
            </template>
            <a
              v-else-if="cta === 'buy' && safeStorefrontUrl"
              :href="safeStorefrontUrl"
              target="_blank"
              rel="noreferrer noopener"
              class="fwmc-buy-link"
            >
              {{ translate('FeinwerkMarketplaceConnector_BuyOnMarketplace') }}&nbsp;<NewTab />
            </a>
            <span
              v-else-if="cta === 'dev'"
              class="fwmc-badge fwmc-status--not_installed"
              :title="translate('FeinwerkMarketplaceConnector_DevCheckoutHint')"
            >
              {{ translate('FeinwerkMarketplaceConnector_DevCheckout') }}
            </span>
            <span v-else-if="cta === 'switching'" class="fwmc-badge fwmc-status--not_installed"
                  :title="translate('FeinwerkMarketplaceConnector_SwitchingHint')">
              {{ translate('FeinwerkMarketplaceConnector_Switching') }}
            </span>
            <a
              v-else-if="cta === 'activate'"
              class="btn fwmc-primary"
              :href="activateHref"
              :title="translate('FeinwerkMarketplaceConnector_StatusInactiveHint')"
            >{{ translate('FeinwerkMarketplaceConnector_Activate') }}</a>
            <a v-else-if="cta === 'current' && row.openUrl" class="btn fwmc-primary"
               :href="row.openUrl">{{ translate('FeinwerkMarketplaceConnector_OpenPlugin') }}</a>
            <span v-else-if="cta === 'current'" class="fwmc-badge fwmc-status--installed">
              {{ translate('FeinwerkMarketplaceConnector_StatusCurrent') }}
            </span>
            <span v-else class="fwmc-meta">
              {{ noVersionText }}
            </span>
            <LicenseActions
              v-if="buyDuringTrial"
              kind="buy"
              quiet
              :url="buyUrl"
              :nonce="nonce"
              :slug="slug"
            />
          </div>

          <BugReportForm v-if="slug && connected" :slug="slug" :nonce="nonce" />
        </div>

        <!-- Teleported to <body>: Materialize gives the modal a transform, which makes it the
             containing block for position:fixed — inside it the "fullscreen" lightbox would be
             clipped to the modal box. The root carries .fwmc so the CSS stays scoped. -->
        <Teleport to="body">
          <div class="fwmc fwmc-lightbox" v-if="lightbox" ref="lightboxEl"
               @click="lightbox = null" @keydown.enter="lightbox = null"
               role="button" tabindex="0"
               :aria-label="translate('FeinwerkMarketplaceConnector_CloseImage')">
            <img
              :src="proxied(lightbox)"
              :alt="translate('FeinwerkMarketplaceConnector_Screenshots')"
            />
          </div>
        </Teleport>
      </template>
    </div>
  </MatomoDialog>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { translate, MatomoDialog } from 'CoreHome';
import proxied from '../proxied';
import activateLink from '../activate';
import BugReportForm from '../BugReportForm/BugReportForm.vue';
import ConnectActions from '../ConnectActions/ConnectActions.vue';
import InstallForm from '../InstallForm/InstallForm.vue';
import LicenseActions from '../LicenseActions/LicenseActions.vue';
import NewTab from '../NewTab/NewTab.vue';
import PlanCard from '../PlanCard/PlanCard.vue';
import TrialNote from '../TrialNote/TrialNote.vue';
import { addActionContext, claimSubmit } from '../actionContext';
import trialLabel, { trialRunning } from '../trial';
import failureText from '../failure';
import newTabLinks from '../newTabLinks';
import { priceFromText } from '../vat';
import {
  tierLabel, categoryLabel, channelLabel, formatDay, inAdminLanguage,
} from '../labels';
import { Trial } from '../types';

export default defineComponent({
  components: {
    MatomoDialog,
    BugReportForm,
    ConnectActions,
    InstallForm,
    LicenseActions,
    NewTab,
    PlanCard,
    TrialNote,
  },
  // Forms in this window tell the server to reopen it after their action (actionContext.ts).
  provide: { fwmcInWindow: true },
  // Matomo for WordPress buys only what installs through WordPress here (as LicenseActions).
  inject: {
    wordpress: { from: 'fwmcWordPress', default: false },
    wordpressAvailable: { from: 'fwmcWordPressAvailable', default: () => [] },
  },
  emits: ['close', 'outdated'],
  props: {
    slug: { type: String, default: null },
    // {context, message, connect} from the page (Controller::takeResultNotice), or null.
    notice: {
      type: Object as () => { context: string, message: string, connect: boolean }|null,
      default: null,
    },
    connectUrl: { type: String, default: '' },
    // false: no instance token yet, the window shows the public details and connects.
    connected: { type: Boolean, default: true },
    accountUrl: { type: String, default: '' },
    row: { type: Object as () => any, default: null },
    nonce: { type: String, required: true },
    // Base URLs for the install/update actions, built server-side with linkTo()
    // and passed down from PluginsPage — mirrors ManageTable's pattern so slug/version
    // travel as hidden POST fields instead of a hand-built index.php query string.
    installUrl: { type: String, required: true },
    updateUrl: { type: String, required: true },
    // Matomo's own activate link (PluginsPage), '' when Matomo does not allow it.
    activateUrl: { type: String, default: '' },
    claimUrl: { type: String, default: '' },
    buyUrl: { type: String, default: '' },
    trialUrl: { type: String, default: '' },
    licensingAvailable: { type: Boolean, default: false },
    // Matomo's internet features are off: the window asks the store only on a click.
    internetOff: { type: Boolean, default: false },
  },
  data() {
    return {
      // The id of the plan whose checkout is being opened (one send per page).
      planBusy: null as number|null,
      opened: false,
      loading: false,
      detail: null as any,
      stale: false,
      errorKind: null as string|null,
      errorMessage: null as string|null,
      lightbox: null as string|null,
      artworkFailed: false,
      requestSeq: 0,
      trialCheckedAt: 0,
    };
  },
  watch: {
    slug(newSlug: string|null) {
      if (newSlug) this.open(newSlug);
      else {
        this.opened = false;
        this.lightbox = null;
      }
    },
    longDescription() {
      this.$nextTick(() => newTabLinks(this.$refs.description as HTMLElement|undefined));
    },
    lightbox(src: string|null) {
      // Materialize closes the whole modal on Escape via a bubbling document listener;
      // a capture-phase listener lets Escape close just the lightbox first.
      if (src) {
        window.addEventListener('keydown', this.onLightboxKeydown, true);
        this.$nextTick(() => (this.$refs.lightboxEl as HTMLElement|undefined)?.focus());
      } else {
        window.removeEventListener('keydown', this.onLightboxKeydown, true);
      }
    },
  },
  mounted() {
    window.addEventListener('focus', this.recheckTrial);
  },
  beforeUnmount() {
    window.removeEventListener('focus', this.recheckTrial);
    this.stopGuard();
    window.removeEventListener('keydown', this.onLightboxKeydown, true);
  },
  computed: {
    // The store's texts in a German Matomo in German when it sends them: description_de,
    // listing.long_description_html_de; else the English ones.
    description(): string {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const d = this.detail as any;
      return d ? inAdminLanguage(d.description || '', d.description_de) : '';
    },
    longDescription(): string {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const listing = (this.detail as any)?.listing;
      return listing
        ? inAdminLanguage(listing.long_description_html || '', listing.long_description_html_de)
        : '';
    },
    monogram(): string {
      return (this.detail?.display_name || '?').trim().charAt(0).toUpperCase();
    },
    features(): string[] {
      return this.detail?.listing?.features || [];
    },
    screenshots(): string[] {
      return this.detail?.listing?.screenshots || [];
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    plans(): any[] {
      return Array.isArray(this.detail?.plans) ? this.detail.plans : [];
    },
    // Something to say about the licence next to the button: a licence, a trial or none yet.
    licenseState(): boolean {
      const { row } = this;
      return !!row && (!!row.license || !!row.needsLicense);
    },
    // Without a connection the store cannot know this Matomo's build: no version then.
    latestVersionInfo(): any {
      if (!this.connected) return null;
      return (this.detail?.versions || [])[0] || null;
    },
    targetHasDbWarning(): boolean {
      const target = (this.detail?.versions || [])
        .find((v: any) => v.version === this.row?.latestVersion);
      return !!target?.db_warning;
    },
    trialText(): string {
      return trialLabel(this.row ? this.row.license : null, formatDay);
    },
    // During a free trial "Buy a license" stands next to the action.
    // Buying is offered here (the window's own buy button shows) and this Matomo may buy the
    // plugin; then a plan card opens that plan's checkout.
    canBuyPlans(): boolean {
      if (!this.buyUrl || !this.slug) return false;
      const { wordpress, wordpressAvailable } = this as unknown as {
        wordpress: boolean, wordpressAvailable: string[],
      };
      if (wordpress && !wordpressAvailable.includes(this.slug)) return false;
      return this.cta === 'buyhere' || this.buyDuringTrial;
    },
    noticeClass(): string {
      const context = this.notice?.context || 'info';
      return {
        error: 'alert-danger', warning: 'alert-warning', success: 'alert-success',
      }[context] || 'alert-info';
    },
    // Why the store offers no trial here, as one sentence, only where the admin can act on it.
    trialReasonText(): string {
      const key = ({
        email_unverified: 'TrialReasonEmailUnverified',
        no_account: 'TrialReasonNoAccount',
        trial_used: 'TrialReasonUsed',
        test_instance: 'TrialReasonTestInstance',
      } as Record<string, string>)[String(this.detail?.trial_unavailable_reason || '')];
      // A trial that ran here says more itself (TrialNote).
      return key && !this.trialNote
        ? translate(`FeinwerkMarketplaceConnector_${key}`) : '';
    },
    // Paused until the address is confirmed: that is free, so it is the button, not buying.
    paused(): boolean {
      return this.trial?.state === 'paused' && this.safeAccountUrl !== '';
    },
    safeAccountUrl(): string {
      return /^https?:\/\//i.test(this.accountUrl) ? this.accountUrl : '';
    },
    // Without the plan cards (a store without public details) the price of the list.
    priceLine(): string {
      const price = this.plans.length ? '' : priceFromText(this.row?.priceFrom);
      return price ? translate('FeinwerkMarketplaceConnector_TrialPrice', price) : '';
    },
    // Nothing pauses where the plugin was never installed: after such a trial the reason line
    // says that it is over.
    trialNote(): boolean {
      return !!this.trial && (this.trial.state !== 'ended' || !!this.row?.installedVersion);
    },
    // The trial of this plugin: the page's row, or running on when the window already knows that
    // the address is confirmed.
    trial(): Trial|null {
      const trial: Trial|null = this.row?.trial || null;
      const license = this.stale ? null : this.detail?.license;
      return trial && trial.confirmBy && license && license.status === 'active' && !license.confirm_by
        ? { ...trial, state: 'running', confirmBy: null } : trial;
    },
    trialReasonAccount(): string {
      return this.detail?.trial_unavailable_reason === 'email_unverified'
        && /^https?:\/\//i.test(this.accountUrl) ? this.accountUrl : '';
    },
    // The store offers a free trial of this plugin here. The window's own answer may be newer than
    // the page's row (in WordPress the row decides: it knows what installs there).
    trialOffered(): boolean {
      const { wordpress } = this as unknown as { wordpress: boolean };
      const fresh = !wordpress && !this.stale && this.detail?.trial_available === true;
      return !!(this.row && this.trialUrl && (this.row.trialAvailable || fresh));
    },
    // A bought licence is active (a row carries only an active one, UpdateMapper): the plans
    // are information only.
    ownsLicense(): boolean {
      const license = this.row?.license;
      return !!license && !trialRunning(license);
    },
    buyDuringTrial(): boolean {
      const { row } = this;
      return !!this.licensingAvailable && !!row && trialRunning(row.license)
        && !row.licenseClaimable;
    },
    cta(): string {
      const { row } = this;
      if (!row || !row.latestVersion || row.availableHere === false) return 'none';
      if (!this.connected) return 'connect';
      if (row.devCheckout && row.status !== 'not_installed') return row.status === 'update_available' ? 'dev' : 'current';
      if (row.switching) return 'switching';
      if (this.licensingAvailable && row.licenseClaimable) return 'claim';
      if (row.needsLicense && !row.license) return this.licensingAvailable ? 'buyhere' : 'buy';
      if (row.status === 'not_installed') return 'install';
      if (row.status === 'update_available') return 'update';
      if (row.inactive && this.activateUrl) return 'activate';
      return 'current';
    },
    noVersionText(): string {
      return translate(this.row && this.row.latestVersion && this.row.availableHere === false
        ? 'FeinwerkMarketplaceConnector_NotAvailableHere'
        : 'FeinwerkMarketplaceConnector_NoVersionYet');
    },
    // What the connect button leads to, said before the click.
    connectPitch(): string {
      const { row } = this;
      let key = row?.tier === 'free' ? 'ConnectPitchFree' : 'ConnectPitchPaid';
      if (row && row.status !== 'not_installed') {
        key = 'ConnectIntro';
      } else if (row?.trialDays) {
        key = 'ConnectPitchTrial';
      }
      return translate(`FeinwerkMarketplaceConnector_${key}`);
    },
    activateHref(): string {
      return activateLink(this.activateUrl, this.slug || '');
    },
    actionUrl(): string {
      return this.cta === 'update' ? this.updateUrl : this.installUrl;
    },
    // Marketplace-controlled URL: only bind it as an href when it's http(s), so a
    // crafted storefront_url can't smuggle a javascript: URI into the DOM.
    safeStorefrontUrl(): string|null {
      const u = this.detail?.storefront_url || '';
      return /^https?:\/\//i.test(u) ? u : null;
    },
  },
  methods: {
    translate,
    tierLabel,
    categoryLabel,
    channelLabel,
    formatDay,
    async open(slug: string) {
      this.opened = true;
      this.loading = true;
      this.errorMessage = null;
      this.detail = null;
      this.artworkFailed = false;
      this.lightbox = null;
      // Guard against out-of-order responses when plugins are opened in quick
      // succession: only the newest request may write the state.
      this.requestSeq += 1;
      const seq = this.requestSeq;
      // The server answers from its cache within seconds; a hanging connection must not leave the
      // window loading forever.
      const abort = new AbortController();
      const timer = window.setTimeout(() => abort.abort(), 20000);
      try {
        const response = await fetch(
          `index.php?module=FeinwerkMarketplaceConnector&action=detail&slug=${encodeURIComponent(slug)}`,
          { credentials: 'same-origin', headers: { Accept: 'application/json' }, signal: abort.signal },
        );
        const payload = await response.json();
        if (seq !== this.requestSeq) return;
        if (payload.data) {
          this.detail = payload.data;
          this.stale = !!payload.stale;
          this.errorKind = payload.errorKind || null;
          this.showTop();
          this.checkRow();
        } else {
          this.errorMessage = payload.error || '';
        }
      } catch (e) {
        if (seq !== this.requestSeq) return;
        this.errorMessage = failureText(e);
      } finally {
        window.clearTimeout(timer);
        if (seq === this.requestSeq) this.loading = false;
      }
    },
    // The store knows a licence the page's row lacks (a trial that goes on, a purchase elsewhere):
    // the page loads again with this window, so that its buttons fit.
    checkRow() {
      if (this.connected && !this.stale && this.row && !this.row.license
        && this.detail?.license?.status === 'active') {
        this.$emit('outdated', this.slug);
      }
    },
    // Back from the customer account, where the e-mail address was to be confirmed: ask the store
    // again, so that the free trial shows without reloading the page.
    async recheckTrial() {
      const { slug } = this;
      const waiting = this.detail?.trial_unavailable_reason === 'email_unverified'
        || !!this.detail?.license?.confirm_by;
      if (!slug || !waiting || this.loading || this.internetOff
        || Date.now() - this.trialCheckedAt < 10000) {
        return;
      }
      this.trialCheckedAt = Date.now();
      const seq = this.requestSeq;
      try {
        const response = await fetch(
          `index.php?module=FeinwerkMarketplaceConnector&action=detail&slug=${encodeURIComponent(slug)}`,
          { credentials: 'same-origin', headers: { Accept: 'application/json' } },
        );
        const payload = await response.json();
        if (seq === this.requestSeq && this.slug === slug && payload.data && !payload.stale) {
          this.detail = payload.data;
          this.stale = false;
          this.errorKind = null;
          this.checkRow();
        }
      } catch (e) {
        // offline or logged out: the window stays as it is
      }
    },
    // The window starts at the plugin's name. Matomo focuses every
    // link of the open modal when its opening ends ($('.modal.open a').focus(), the last one
    // wins), at a moment no fixed delay hits; Matomo 6 scrolls .modal-content, 5.x the .modal.
    // The heading is looked up in the page: the window lives in
    // Matomo's modal.
    windowHeading(): HTMLElement|null {
      return document.querySelector('.modal.open .fwmc-modal-title');
    },
    toTop(heading: HTMLElement) {
      heading.focus({ preventScroll: true });
      [heading.closest('.modal-content'), heading.closest('.modal')].forEach((box) => {
        if (box) (box as HTMLElement).scrollTop = 0;
      });
    },
    showTop() {
      let tries = 0;
      const attempt = () => {
        const heading = this.windowHeading();
        if (heading) {
          this.toTop(heading);
        } else if (tries < 30) {
          tries += 1;
          window.setTimeout(attempt, 50);
        }
      };
      attempt();
      this.guardTop();
    },
    // For four seconds, until the admin presses a key, clicks or scrolls, a focus that lands
    // elsewhere in the window goes back to the heading at the top.
    guardTop() {
      this.stopGuard();
      const stop = () => this.stopGuard();
      const onFocus = (event: FocusEvent) => {
        const heading = this.windowHeading();
        const modal = heading ? heading.closest('.modal') : null;
        const { target } = event;
        const inWindow = !!modal && target instanceof Node && modal.contains(target);
        if (heading && inWindow && target !== heading) {
          this.toTop(heading);
          // Matomo focuses its links in one go: once that has passed, the guard ends, so a
          // screen reader moving focus without key events is not pulled back.
          window.setTimeout(stop, 300);
        }
      };
      const inputs = ['keydown', 'pointerdown', 'wheel', 'touchstart'];
      document.addEventListener('focusin', onFocus, true);
      inputs.forEach((type) => document.addEventListener(type, stop, true));
      const timer = window.setTimeout(stop, 4000);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (this as any).topGuard = () => {
        document.removeEventListener('focusin', onFocus, true);
        inputs.forEach((type) => document.removeEventListener(type, stop, true));
        window.clearTimeout(timer);
      };
    },
    stopGuard() {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const self = this as any;
      if (self.topGuard) {
        self.topGuard();
        self.topGuard = null;
      }
    },
    onConnectSubmit(event: Event) {
      if (!claimSubmit()) {
        event.preventDefault();
      }
    },
    // Only with an id from a store that offers the plan checkout, and not
    // for a plan the store lists but does not sell yet (`buyable: false`; missing = true).
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    planCheckout(plan: any): boolean {
      return this.canBuyPlans && Number.isInteger(plan.id) && plan.id > 0 && plan.buyable !== false;
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onPlanSubmit(event: Event, plan: any) {
      if (this.planBusy !== null || !claimSubmit()) {
        event.preventDefault();
        return;
      }
      addActionContext(event.target as HTMLFormElement, this.slug || '');
      this.planBusy = plan.id;
    },
    proxied,
    onLightboxKeydown(event: KeyboardEvent) {
      if (event.key === 'Escape' && this.lightbox) {
        event.preventDefault();
        event.stopImmediatePropagation();
        this.lightbox = null;
      }
    },
    hideImage(event: Event) {
      // A screenshot goes with its button, any other image on its own.
      const image = event.target as HTMLElement;
      ((image.closest('.fwmc-shot') as HTMLElement|null) || image).style.display = 'none';
    },
  },
});
</script>
