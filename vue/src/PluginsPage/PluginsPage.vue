<template>
  <div class="fwmc" :data-tab="tab">
    <div class="fwmc-head">
      <div>
        <h2>{{ translate('FeinwerkMarketplaceConnector_MenuTitle') }}</h2>
      </div>
      <!-- Who has an account already connects right here; everybody else starts with a plugin. -->
      <div class="fwmc-head-actions" v-if="!isConnected && browseInfo.loaded && !isWordPress">
        <form method="post" :action="connectUrl" @submit="onFormSubmit($event, 'connect')">
          <input type="hidden" name="nonce" :value="formNonce" />
          <button type="submit" class="btn btn-outline" :disabled="busyForm === 'connect'">
            {{ translate('FeinwerkMarketplaceConnector_ConnectButton') }}
          </button>
        </form>
      </div>
      <div class="fwmc-head-actions" v-if="isConnected">
        <span class="fwmc-meta" v-if="lastUpdated">
          {{ translate('FeinwerkMarketplaceConnector_Updated', formatMoment(lastUpdated)) }}
        </span>
        <form method="post" :action="refreshUrl" @submit="onFormSubmit($event, 'refresh')">
          <input type="hidden" name="nonce" :value="formNonce" />
          <!-- A quiet secondary button: the screen keeps its one filled
               button for the task at hand; Matomo's own update check sits right above it. -->
          <button type="submit" class="btn btn-outline" :disabled="busyForm === 'refresh'">
            {{ busyForm === 'refresh'
              ? translate('FeinwerkMarketplaceConnector_Working')
              : translate('FeinwerkMarketplaceConnector_Refresh') }}
          </button>
        </form>
      </div>
    </div>

    <!-- Matomo for WordPress (MatomoForWordPress): plugins are installed and updated in
         WordPress there. -->
    <div v-if="wordpress && wordpress.detected" class="fwmc-wp-note" role="note">
      <!-- WordPress mode: once plugins install through WordPress here, the note says so instead
           of "paid plugins are not yet available". -->
      <p v-if="wordpress.available && wordpress.available.length">
        {{ translate('FeinwerkMarketplaceConnector_WordPressMode') }}
      </p>
      <p v-else>{{ translate('FeinwerkMarketplaceConnector_WordPressNote') }}</p>
      <a v-if="wordpressMarketplaceUrl" :href="wordpressMarketplaceUrl">
        {{ translate('FeinwerkMarketplaceConnector_WordPressMarketplace') }}
      </a>
    </div>

    <template v-if="!isConnected">
    <!-- First look: the plugins come before the account. In Matomo for WordPress the account
         comes first, plugins are not installed from this screen there. -->
    <div class="fwmc-connect" v-if="!browseInfo.loaded || isWordPress">
      <template v-if="!isWordPress">
        <h3>{{ translate('FeinwerkMarketplaceConnector_StartTitle') }}</h3>
        <p>{{ translate('FeinwerkMarketplaceConnector_StartIntro') }}</p>
        <form method="post" :action="browseInfo.url" @submit="onFormSubmit($event, 'browse')">
          <input type="hidden" name="nonce" :value="formNonce" />
          <button type="submit" class="btn fwmc-primary" :disabled="busyForm === 'browse'">
            {{ translate(busyForm === 'browse'
              ? 'FeinwerkMarketplaceConnector_Working'
              : 'FeinwerkMarketplaceConnector_BrowseButton') }}
          </button>
        </form>
        <p class="fwmc-meta">{{ translate('FeinwerkMarketplaceConnector_BrowseHint') }}</p>
      </template>
      <template v-else>
        <h3>{{ translate('FeinwerkMarketplaceConnector_ConnectTitle') }}</h3>
        <p>{{ translate('FeinwerkMarketplaceConnector_ConnectIntro') }}</p>
      </template>
      <div :class="{ 'fwmc-browse-offer': !isWordPress }">
        <p v-if="!isWordPress">{{ translate('FeinwerkMarketplaceConnector_StartAccount') }}</p>
        <form method="post" :action="connectUrl" @submit="onFormSubmit($event, 'connect')">
          <input type="hidden" name="nonce" :value="formNonce" />
          <button
            type="submit"
            :class="isWordPress ? 'btn fwmc-primary' : 'btn btn-outline'"
            :disabled="busyForm === 'connect'"
          >
            {{ translate('FeinwerkMarketplaceConnector_ConnectButton') }}
          </button>
        </form>
        <p class="fwmc-meta">
          {{ translate('FeinwerkMarketplaceConnector_ConnectManual') }}
          <a :href="settingsUrl">
            {{ translate('FeinwerkMarketplaceConnector_ConnectManualLink') }}
          </a>
        </p>
      </div>
      <div class="fwmc-browse-offer" v-if="isWordPress && !browseInfo.loaded">
        <form method="post" :action="browseInfo.url" @submit="onFormSubmit($event, 'browse')">
          <input type="hidden" name="nonce" :value="formNonce" />
          <button type="submit" class="btn btn-outline" :disabled="busyForm === 'browse'">
            {{ translate(busyForm === 'browse'
              ? 'FeinwerkMarketplaceConnector_Working'
              : 'FeinwerkMarketplaceConnector_BrowseButton') }}
          </button>
        </form>
        <p class="fwmc-meta">{{ translate('FeinwerkMarketplaceConnector_BrowseHint') }}</p>
      </div>
    </div>
    <div class="fwmc-public" v-if="browseInfo.loaded">
      <p>{{ translate(isWordPress
        ? 'FeinwerkMarketplaceConnector_BrowseIntroWordPress'
        : 'FeinwerkMarketplaceConnector_BrowseIntro') }}</p>
      <BrowseGrid
        :rows="browseRows"
        browsing
        @open="isWordPress ? openStorePage($event) : openDetail($event)"
      >
        <template #count>
          · {{ translate(
            'FeinwerkMarketplaceConnector_Updated',
            formatMoment(browseInfo.fetchedAt),
          ) }}
          <form
            method="post"
            :action="browseInfo.url"
            @submit="onFormSubmit($event, 'browse')"
          >
            <input type="hidden" name="nonce" :value="formNonce" />
            <button type="submit" class="fwmc-textbtn" :disabled="busyForm === 'browse'">
              {{ translate(busyForm === 'browse'
                ? 'FeinwerkMarketplaceConnector_Working'
                : 'FeinwerkMarketplaceConnector_BrowseRefresh') }}
            </button>
          </form>
        </template>
      </BrowseGrid>
      <p class="fwmc-meta" v-if="!isWordPress">
        {{ translate('FeinwerkMarketplaceConnector_ConnectManual') }}
        <a :href="settingsUrl">
          {{ translate('FeinwerkMarketplaceConnector_ConnectManualLink') }}
        </a>
      </p>
    </div>
    </template>
    <template v-else>
      <div class="fwmc-note" v-if="stateChanged" aria-live="polite">
        {{ translate('FeinwerkMarketplaceConnector_StateChanged') }}
        <a href="" @click.prevent="reload">
          {{ translate('FeinwerkMarketplaceConnector_StateReload') }}
        </a>
      </div>
      <div class="fwmc-selfupdate" v-if="selfUpdate && !hasTask('self_update')">
        <span>{{ translate(
          'FeinwerkMarketplaceConnector_SelfUpdateAvailable',
          selfUpdate.installedVersion,
          selfUpdate.latestVersion,
        ) }}</span>
        <span
          v-if="isWordPress"
          class="fwmc-badge fwmc-status--not_installed fwmc-wp-action"
          :title="translate('FeinwerkMarketplaceConnector_WordPressDelay')"
        >{{ translate(
          'FeinwerkMarketplaceConnector_WordPressUpdateTo',
          selfUpdate.latestVersion,
        ) }}</span>
        <form v-else method="post" :action="updateUrl" @submit="onFormSubmit($event, 'self')">
          <input type="hidden" name="nonce" :value="formNonce" />
          <input type="hidden" name="slug" :value="selfUpdate.slug" />
          <input type="hidden" name="version" :value="selfUpdate.latestVersion" />
          <!-- quiet on Manage: the connector's row there has the same button -->
          <button
            type="submit"
            :class="tab === 'verwaltung' ? 'btn btn-outline' : 'btn fwmc-primary'"
            :disabled="busyForm === 'self'"
          >
            {{ busyForm === 'self'
              ? translate('FeinwerkMarketplaceConnector_Working')
              : translate('FeinwerkMarketplaceConnector_UpdateTo', selfUpdate.latestVersion) }}
          </button>
        </form>
      </div>

      <!-- Matomo's internet features are off: nothing happens by itself, a click still works. -->
      <div class="fwmc-note" v-if="isInternetOff">
        {{ translate('FeinwerkMarketplaceConnector_InternetOffNote') }}
      </div>

      <!-- Not while the task below says the same and has the button. -->
      <div class="fwmc-note" v-if="refreshError && !hasTask(`connection_${refreshErrorKind}`)">
        <template v-if="refreshErrorKind === 'offline'">
          {{ translate('FeinwerkMarketplaceConnector_OfflineNote') }}
          <a
            v-if="safeOfflineDocsUrl"
            :href="safeOfflineDocsUrl"
            target="_blank"
            rel="noreferrer noopener"
          >
            {{ translate('FeinwerkMarketplaceConnector_OfflineLink') }}&nbsp;<NewTab />
          </a>
        </template>
        <template v-else>
          {{ translate(refreshErrorKind === 'auth'
            ? 'FeinwerkMarketplaceConnector_AuthErrorNote'
            : 'FeinwerkMarketplaceConnector_CachedNote') }}
        </template>
        <form
          v-if="refreshErrorKind === 'auth'"
          method="post"
          :action="connectUrl"
          class="fwmc-note-action"
        >
          <input type="hidden" name="nonce" :value="formNonce" />
          <button type="submit" class="btn fwmc-primary">
            {{ translate('FeinwerkMarketplaceConnector_ConnectAgain') }}
          </button>
        </form>
        <div v-if="refreshErrorKind === 'auth'" class="fwmc-note-more">
          {{ translate('FeinwerkMarketplaceConnector_ConnectManual') }}
          <a :href="settingsUrl">
            {{ translate('FeinwerkMarketplaceConnector_ConnectManualLink') }}
          </a>
        </div>
      </div>

      <!-- One tab per entry of the admin section "Feinwerk Plugins" (5.1.0): plain links. -->
      <ul class="fwmc-tabs">
        <li v-for="t in tabs" :key="t.id" :class="{ active: tab === t.id }">
          <a :href="t.url" :aria-current="tab === t.id ? 'page' : undefined">
            {{ translate(t.label) }}<template v-if="t.id === 'aufgaben' && actionItems.length">
              ({{ actionItems.length }})</template>
          </a>
        </li>
      </ul>

      <TaskList
        v-if="tab === 'aufgaben'"
        :items="actionItems"
        :rows="rows"
        :nonce="formNonce"
        :update-url="updateUrl"
        :claim-url="claimUrl"
        :buy-url="buyUrl"
        :connect-url="connectUrl"
        :switch-now-url="switchNowUrl"
        :account-url="accountUrl"
        :offline-docs-url="safeOfflineDocsUrl"
        :discover-url="discoverUrl"
        :settings-url="settingsUrl"
        :console-command="consoleCommand"
        :licensing-available="licensingOn"
        :self-slug="selfSlug"
        :batch-nonce="batchNonce"
        :batch-update-url="batchUpdateUrl"
        :batch-finish-url="batchFinishUrl"
        @open="openDetail"
      />
      <StarterCard
        v-if="tab === 'entdecken' && starter"
        :starter="starter"
        :install-url="installUrl"
        :nonce="formNonce"
      />
      <PromoBanner v-if="tab === 'entdecken' && promo" :promo="promo" inline @open="openDetail" />
      <BrowseGrid v-if="tab === 'entdecken'" :rows="browseRows" @open="openDetail" />
      <LicenseTable
        v-if="tab === 'lizenzen'"
        :rows="browseRows"
        :nonce="formNonce"
        :claim-url="claimUrl"
        :buy-url="buyUrl"
        :trial-url="trialUrl"
        :account-url="accountUrl"
        :licensing-available="licensingOn"
        @open="openDetail"
      />
      <ManageTable
        v-if="tab === 'verwaltung'"
        :rows="rows"
        :nonce="formNonce"
        :install-url="installUrl"
        :update-url="updateUrl"
        :activate-url="activateUrl"
        :db-held="dbHeld"
        :token-rejected="!!refreshError && refreshErrorKind === 'auth'"
        :claim-url="claimUrl"
        :buy-url="buyUrl"
        :trial-url="trialUrl"
        :licensing-available="licensingOn"
        :self-slug="selfSlug"
        :batch-nonce="batchNonce"
        :batch-update-url="batchUpdateUrl"
        :batch-finish-url="batchFinishUrl"
      />
      <FeedbackBar
        :key="feedbackTopic"
        :topic="feedbackTopic"
        :question="translate(`FeinwerkMarketplaceConnector_FeedbackQuestion_${feedbackTopic}`)"
        :nonce="formNonce"
        :feedback="feedback"
      />
    </template>

    <DetailModal
      :slug="detailSlug || undefined"
      :row="detailRow"
      :nonce="formNonce"
      :install-url="installUrl"
      :update-url="updateUrl"
      :activate-url="activateUrl"
      :claim-url="claimUrl"
      :buy-url="buyUrl"
      :trial-url="trialUrl"
      :licensing-available="licensingOn"
      :notice="detailSlug && detailSlug === openSlug ? pageNotice : null"
      :connect-url="connectUrl"
      :connected="isConnected"
      :account-url="accountUrl"
      :internet-off="isInternetOff"
      @close="closeDetail"
      @outdated="reopen"
    />
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import { translate } from 'CoreHome';
import {
  addActionContext, claimSubmit, submitted, TAB_MANAGE,
} from '../actionContext';
import ManageTable from '../ManageTable/ManageTable.vue';
import BrowseGrid from '../BrowseGrid/BrowseGrid.vue';
import TaskList from '../TaskList/TaskList.vue';
import LicenseTable from '../LicenseTable/LicenseTable.vue';
import PromoBanner from '../PromoBanner/PromoBanner.vue';
import StarterCard from '../StarterCard/StarterCard.vue';
import DetailModal from '../DetailModal/DetailModal.vue';
import FeedbackBar from '../FeedbackBar/FeedbackBar.vue';
import NewTab from '../NewTab/NewTab.vue';
import { formatMoment } from '../labels';
import {
  ActionItem, FeedbackSettings, PluginRow, Promo, Starter,
} from '../types';

export default defineComponent({
  components: {
    ManageTable,
    BrowseGrid,
    DetailModal,
    FeedbackBar,
    TaskList,
    LicenseTable,
    PromoBanner,
    StarterCard,
    NewTab,
  },
  props: {
    rows: { type: Array as PropType<PluginRow[]>, required: true },
    formNonce: { type: String, required: true },
    lastUpdated: String,
    refreshError: String,
    // [General] enable_internet_features = 0; vue-entry hands it over as a string.
    internetOff: { type: [Boolean, String], default: false },
    refreshErrorKind: String,
    // The connector's own plugin name: it is listed in the marketplace (so it can update itself)
    // but shown as a banner, not as a card.
    selfSlug: { type: String, default: 'FeinwerkMarketplaceConnector' },
    // Auto-apply updates held back because they change the database (slugs).
    dbHeld: { type: Array as PropType<string[]>, default: () => [] },
    // The feedback question under the tabs (Controller::index): switch, support URL, version.
    feedback: {
      type: Object as PropType<FeedbackSettings>,
      default: () => ({ enabled: false, supportUrl: '', version: '' }),
    },
    // The "Aufgaben" tab (Core/ActionItems) and what its buttons need.
    actionItems: { type: Array as PropType<ActionItem[]>, default: () => [] },
    consoleCommand: { type: String, default: '' },
    accountUrl: { type: String, default: '' },
    switchNowUrl: { type: String, default: '' },
    // The recommendation banner of the Discover tab (Recommendation, null when switched off).
    promo: { type: Object as PropType<Promo|null>, default: null },
    // The first-step card right after Connect (StarterCard; in place of the recommendation).
    starter: { type: Object as PropType<Starter|null>, default: null },
    // Matomo for WordPress: {detected, marketplaceUrl} (MatomoForWordPress).
    wordpress: { type: Object, default: () => ({ detected: false, marketplaceUrl: null }) },
    // "Update several at once" (BatchUpdate): its own nonce and the two actions.
    batchNonce: { type: String, default: '' },
    batchUpdateUrl: { type: String, default: '' },
    batchFinishUrl: { type: String, default: '' },
    // The menu entries of the section, one per tab.
    tasksUrl: { type: String, default: '' },
    discoverUrl: { type: String, default: '' },
    manageUrl: { type: String, default: '' },
    licensesUrl: { type: String, default: '' },
    // false until an instance token is stored; vue-entry may hand it over as a string.
    connected: { type: [Boolean, String], default: true },
    // Browse without an account: {loaded, fetchedAt, url} (Controller::screen).
    browse: { type: [Object, String], default: () => ({}) },
    // Size and update settings of this Matomo for the database-update warning (InstallForm,
    // injected).
    instance: { type: Object, default: null },
    connectUrl: { type: String, default: '' },
    settingsUrl: { type: String, default: '' },
    // Built server-side with linkTo() so they keep the admin page's idSite/period/date
    // params, exactly like the pre-Vue twig forms did — see ManageTable for slug/version.
    refreshUrl: { type: String, required: true },
    installUrl: { type: String, required: true },
    updateUrl: { type: String, required: true },
    // Matomo's own activate link for an installed plugin that is off ('' when not allowed).
    activateUrl: { type: String, default: '' },
    // Claim / buy actions and the licensing switch (the store knows the licensing endpoints),
    // the guide for servers without internet access, a plugin to open after returning from the
    // store.
    licensingAvailable: { type: [Boolean, String], default: false },
    offlineDocsUrl: { type: String, default: '' },
    openSlug: { type: String, default: '' },
    // The last action's result for the window opened with the page (Controller::takeResultNotice).
    windowNotice: { type: Object, default: null },
    // The tab to open after an action (fwmc_tab, Controller::backToScreen).
    initialTab: { type: String, default: '' },
    claimUrl: { type: String, default: '' },
    buyUrl: { type: String, default: '' },
    // "Try it free" (Controller::startTrial): shown only where the store offers a trial.
    trialUrl: { type: String, default: '' },
    // What the page shows and where to ask for the current state (ScreenState).
    screenState: { type: String, default: '' },
    stateUrl: { type: String, default: '' },
  },
  provide() {
    return {
      fwmcInstance: this.instance,
      fwmcWordPress: !!(this.wordpress && (this.wordpress as { detected?: boolean }).detected),
      // WordPress mode: the plugins that install and update through WordPress here (WordPressMode).
      fwmcWordPressAvailable:
        ((this.wordpress as { available?: string[] } | null)?.available) || [],
      // Labels for the others: Auth SAML never runs there, paid ones have no WordPress version yet.
      fwmcWordPressNever: ((this.wordpress as { never?: string[] } | null)?.never) || [],
      fwmcWordPressNotYet: ((this.wordpress as { notYet?: string[] } | null)?.notYet) || [],
    };
  },
  data() {
    return {
      // Shown once, in the window the page opens; gone when that window closes.
      pageNotice: this.windowNotice as
        { context: string, message: string, connect: boolean }|null,
      // The server says which tab (one action per tab); index#verwaltung is an old bookmark.
      tab: (window.location.hash === `#${TAB_MANAGE}` && (this.initialTab || 'entdecken') === 'entdecken')
        ? TAB_MANAGE : (this.initialTab || 'entdecken'),
      detailSlug: null as string|null,
      // The header form just sent (refresh, self-update): its button stays off, so a double
      // click sends nothing.
      busyForm: null as string|null,
      // The state changed while something was open here: a note offers to load the page again.
      stateChanged: false,
      stateChecking: false,
      stateCheckedAt: Date.now(),
    };
  },
  mounted() {
    if (this.openSlug) {
      // Matomo moves the page's notices into a modal that is open while it places them
      // (Notifications.store parseNotificationDivs, on DOM ready): the window opens after that,
      // so the HTTPS or update notices stay on the page.
      const slug = this.openSlug;
      let waited = 0;
      const openWhenPlaced = () => {
        if (document.querySelector('[data-role="notification"]') && waited < 3000) {
          waited += 50;
          window.setTimeout(openWhenPlaced, 50);
          return;
        }
        if (this.detailSlug === null) this.detailSlug = slug;
      };
      openWhenPlaced();
    }
    this.tidyUrl();
    window.addEventListener('pageshow', this.onPageShow);
    window.addEventListener('popstate', this.onPopState);
    if (this.screenState && this.stateUrl) {
      // Only when the admin comes back, never on a timer: a timer would keep a forgotten page's
      // session alive past Matomo's idle logout.
      window.addEventListener('focus', this.checkState);
      document.addEventListener('visibilitychange', this.checkState);
    }
  },
  beforeUnmount() {
    window.removeEventListener('pageshow', this.onPageShow);
    window.removeEventListener('popstate', this.onPopState);
    window.removeEventListener('focus', this.checkState);
    document.removeEventListener('visibilitychange', this.checkState);
  },
  computed: {
    isWordPress(): boolean {
      return !!(this.wordpress && (this.wordpress as { detected?: boolean }).detected);
    },
    // WordPress admin URL from the server: bound as an href only when it is http(s).
    wordpressMarketplaceUrl(): string {
      const url = (this.wordpress as { marketplaceUrl?: string|null } | null)?.marketplaceUrl || '';
      return /^https?:\/\//i.test(url) ? url : '';
    },
    // One question per tab (Core/FeedbackVote::TOPICS).
    feedbackTopic(): string {
      const topics: Record<string, string> = {
        aufgaben: 'tasks', entdecken: 'discover', verwaltung: 'manage', lizenzen: 'licenses',
      };
      return topics[this.tab] || 'discover';
    },
    tabs(): Array<{ id: string, label: string, url: string }> {
      const label = (key: string) => `FeinwerkMarketplaceConnector_${key}`;
      return [
        { id: 'aufgaben', label: label('TabTasks'), url: this.tasksUrl },
        { id: 'entdecken', label: label('TabDiscover'), url: this.discoverUrl },
        { id: TAB_MANAGE, label: label('TabManage'), url: this.manageUrl },
        { id: 'lizenzen', label: label('TabLicenses'), url: this.licensesUrl },
      ];
    },
    licensingOn(): boolean {
      return this.licensingAvailable === true || this.licensingAvailable === 'true';
    },
    // Only an http(s) address is bound as a link.
    safeOfflineDocsUrl(): string {
      return /^https?:\/\//i.test(this.offlineDocsUrl) ? this.offlineDocsUrl : '';
    },
    browseInfo(): { loaded: boolean, fetchedAt: string|null, url: string } {
      const b = (typeof this.browse === 'object' && this.browse) ? this.browse as any : {};
      return { loaded: !!b.loaded, fetchedAt: b.fetchedAt || null, url: String(b.url || '') };
    },
    isConnected(): boolean {
      return this.connected === true || this.connected === 'true' || this.connected === '1';
    },
    isInternetOff(): boolean {
      return this.internetOff === true || this.internetOff === 'true';
    },
    browseRows(): any[] {
      return (this.rows as any[]).filter((r) => r.slug !== this.selfSlug);
    },
    selfUpdate(): any {
      const self = (this.rows as any[]).find((r) => r.slug === this.selfSlug);
      return self && self.status === 'update_available' && !self.devCheckout ? self : null;
    },
    detailRow(): any {
      return (this.rows as any[]).find((r: any) => r.slug === this.detailSlug) || null;
    },
  },
  methods: {
    // The Tasks tab has this step as a task with its own button: not a second one above the list.
    hasTask(kind: string): boolean {
      return this.tab === 'aufgaben' && this.actionItems.some((item) => item.kind === kind);
    },
    formatMoment,
    translate,
    // The plugin window gets its own history entry (same address), so the browser's Back button
    // closes it instead of leaving the screen.
    openDetail(slug: string) {
      this.detailSlug = slug;
      try {
        window.history.pushState({ ...(window.history.state || {}), fwmcOpen: slug }, '');
      } catch (e) {
        // no history API: the window still opens
      }
    },
    // Matomo for WordPress without a connection: the card opens the store page.
    openStorePage(slug: string) {
      const row = (this.rows as any[]).find((r: any) => r.slug === slug);
      if (row && typeof row.url === 'string' && /^https?:\/\//.test(row.url)) {
        window.open(row.url, '_blank', 'noopener');
      }
    },
    closeDetail() {
      this.pageNotice = null;
      this.detailSlug = null;
      const { state } = window.history;
      if (state && state.fwmcOpen) {
        window.history.back();
      }
    },
    onPopState(event: PopStateEvent) {
      if (this.detailSlug && !(event.state && event.state.fwmcOpen)) {
        this.detailSlug = null;
      }
    },
    onFormSubmit(event: Event, form: string) {
      if (this.busyForm || !claimSubmit()) {
        event.preventDefault();
        return;
      }
      addActionContext(event.target as HTMLFormElement);
      this.busyForm = form;
    },
    // Back to this page through the browser's back cache: the nonce of a sent form is spent and the
    // rows may be outdated, so load the screen again instead of enabling the buttons.
    onPageShow(event: PageTransitionEvent) {
      if (event.persisted) {
        window.location.reload();
      }
    },
    // Back on the page (window focus, tab shown again): has what it shows changed,
    // e.g. a database update that ran on the console? Then load it again, unless
    // something is open here; that gets a note instead.
    async checkState() {
      if (document.visibilityState === 'hidden' || this.stateChecking || this.stateChanged
        || Date.now() - this.stateCheckedAt < 10000) {
        return;
      }
      this.stateChecking = true;
      this.stateCheckedAt = Date.now();
      try {
        const response = await fetch(this.stateUrl, {
          credentials: 'same-origin', cache: 'no-store', headers: { Accept: 'application/json' },
        });
        const result = await response.json();
        const state = result && typeof result.state === 'string' ? result.state : '';
        if (state && state !== this.screenState) {
          if (this.somethingOpen() || !this.mayReload()) {
            this.stateChanged = true;
          } else {
            this.reload();
          }
        }
      } catch (e) {
        // no answer of ours (offline, logged out): the page stays as it is
      } finally {
        this.stateChecking = false;
      }
    },
    somethingOpen(): boolean {
      const search = document.querySelector('.fwmc input[type="search"]') as HTMLInputElement|null;
      return !!this.detailSlug || !!this.busyForm || submitted()
        || !!document.querySelector('.fwmc-dbdialog') || !!(search && search.value.trim());
    },
    // At most one automatic reload every two minutes: a state that differs right after loading
    // must not reload the page over and over.
    mayReload(): boolean {
      try {
        const last = Number(window.sessionStorage.getItem('fwmc.stateReloadAt') || 0);
        if (Date.now() - last < 120000) {
          return false;
        }
        window.sessionStorage.setItem('fwmc.stateReloadAt', String(Date.now()));
      } catch (e) {
        // blocked storage: no limit can be kept, so the note offers it instead
        return false;
      }
      return true;
    },
    reload() {
      window.location.reload();
    },
    // The window learned something the page's rows do not know: load the page with it open. A
    // form just sent brings a new page anyway; a bug report being written is never thrown away,
    // the page's note offers to load it again then.
    reopen(slug: string) {
      if (submitted()) return;
      if (document.querySelector('.fwmc-bugreport-form') || !this.mayReload()) {
        this.stateChanged = true;
        return;
      }
      const url = new URL(window.location.href);
      url.searchParams.set('fwmc_open', slug);
      window.location.replace(url.toString());
    },
    // After an action the address carries fwmc_open (and old links fwmc_tab): drop them, so a
    // reload does not reopen the window. The tab is the page's own action since 5.1.0.
    tidyUrl() {
      const url = new URL(window.location.href);
      if (!url.searchParams.has('fwmc_tab') && !url.searchParams.has('fwmc_open')) {
        return;
      }
      url.searchParams.delete('fwmc_tab');
      url.searchParams.delete('fwmc_open');
      window.history.replaceState(window.history.state, '', url.toString());
    },
  },
});
</script>
