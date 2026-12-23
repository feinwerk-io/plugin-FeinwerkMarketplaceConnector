<template>
  <!-- The "Aufgaben" tab: Core/ActionItems, each kind with its text and its button. -->
  <div class="fwmc-tasks">
    <BatchUpdate
      v-if="batchShown"
      :candidates="batchCandidates"
      :quiet="tokenRejected"
      :nonce="batchNonce"
      :update-url="batchUpdateUrl"
      :finish-url="batchFinishUrl"
    />
    <p v-if="!items.length && noneInstalled" class="fwmc-empty">
      {{ tr('TasksNone') }}
      <a v-if="discoverUrl" :href="discoverUrl">{{ tr('BrowseButton') }}</a>
    </p>
    <p v-else-if="!items.length" class="fwmc-empty">{{ tr('TasksEmpty') }}</p>
    <ul v-else class="fwmc-task-list">
      <li
        v-for="{ item, plugin } in entries"
        :key="item.kind + ':' + (item.slug || '')"
        class="fwmc-task"
        :class="'fwmc-task--' + item.severity"
      >
        <div class="fwmc-task-text">
          <span>{{ text(item) }}</span>
          <span
            v-if="item.kind === 'update' && plugin && plugin.beta"
            class="fwmc-badge fwmc-badge--beta"
            :title="tr('BetaHint')"
          >{{ tr('Beta') }}</span>
          <code v-if="item.kind === 'db_update'" class="fwmc-task-code">{{ consoleCommand }}</code>
          <!-- The other way, for a browser that does not reach the store. -->
          <div
            v-if="item.kind === 'connection_auth' && settingsUrl"
            class="fwmc-meta fwmc-task-more"
          >
            {{ tr('ConnectManual') }} <a :href="settingsUrl">{{ tr('ConnectManualLink') }}</a>
          </div>
          <TrialNote v-if="plugin && plugin.trial && item.kind.startsWith('trial_')" brief
                     :row="plugin" :trial="plugin.trial" />
        </div>
        <div class="fwmc-task-action">
          <form v-if="item.kind === 'connection_auth'" method="post" :action="connectUrl">
            <input type="hidden" name="nonce" :value="nonce" />
            <button type="submit" class="btn fwmc-primary">{{ tr('ConnectAgain') }}</button>
          </form>
          <a
            v-else-if="item.kind === 'connection_offline' && safe(offlineDocsUrl)"
            :href="offlineDocsUrl"
            target="_blank"
            rel="noreferrer noopener"
          >{{ tr('OfflineLink') }}&nbsp;<NewTab /></a>
          <a
            v-else-if="item.kind === 'db_update'"
            class="btn fwmc-primary"
            href="index.php?module=CoreUpdater"
          >
            {{ tr('Task_db_update_page') }}
          </a>
          <a
            v-else-if="item.kind === 'switch_pending'"
            class="btn fwmc-primary"
            :href="switchNowUrl"
            :aria-disabled="switching"
            @click="onSwitchNow"
          >
            {{ switching ? tr('Working') : tr('SwapNow') }}
          </a>
          <InstallForm
            v-else-if="['update', 'self_update', 'db_held'].includes(item.kind) && plugin"
            :action-url="updateUrl"
            :nonce="nonce"
            :slug="plugin.slug"
            :version="plugin.latestVersion || ''"
            :label="tr('UpdateTo', plugin.latestVersion || '')"
            :plugin-name="plugin.displayName"
            :is-update="true"
            :db-change="plugin.dbChange || null"
            :held="item.kind === 'db_held'"
            :quiet="batchShown || tokenRejected"
          />
          <a
            v-else-if="['trial_confirm', 'trial_paused'].includes(item.kind) && safe(accountUrl)"
            class="btn fwmc-primary"
            :href="accountUrl"
            target="_blank"
            rel="noreferrer noopener"
          >{{ tr('Task_confirm_address') }}&nbsp;<NewTab /></a>
          <template v-else-if="buyKinds.includes(item.kind) && plugin">
            <LicenseActions
              v-if="licensingAvailable && plugin.licenseClaimable"
              kind="claim"
              :url="claimUrl"
              :nonce="nonce"
              :slug="plugin.slug"
              :quiet="tokenRejected"
            />
            <LicenseActions
              v-else-if="licensingAvailable"
              kind="buy"
              :url="buyUrl"
              :nonce="nonce"
              :slug="plugin.slug"
              :quiet="tokenRejected || item.kind === 'trial_ending'"
            />
            <a
              v-else-if="plugin.url && safe(plugin.url)"
              :href="plugin.url"
              target="_blank"
              rel="noreferrer noopener"
            >
              {{ tr('LearnMore') }}&nbsp;<NewTab />
            </a>
          </template>
          <a
            v-else-if="item.kind === 'license_expiring' && safe(accountUrl)"
            :href="accountUrl"
            target="_blank"
            rel="noreferrer noopener"
          >{{ tr('Task_renew') }}&nbsp;<NewTab /></a>
          <button
            v-else-if="item.kind === 'license_claimable'"
            type="button"
            class="btn btn-outline"
            @click="$emit('open', item.slug)"
          >{{ tr('Task_view') }}</button>
        </div>
      </li>
    </ul>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import { translate } from 'CoreHome';
import { ActionItem, PluginRow } from '../types';
import InstallForm from '../InstallForm/InstallForm.vue';
import LicenseActions from '../LicenseActions/LicenseActions.vue';
import TrialNote from '../TrialNote/TrialNote.vue';
import BatchUpdate from '../BatchUpdate/BatchUpdate.vue';
import NewTab from '../NewTab/NewTab.vue';
import canBatch from '../batch';
import { formatDay } from '../labels';
import { claimSubmit } from '../actionContext';

const PREFIX = 'FeinwerkMarketplaceConnector_';

export default defineComponent({
  components: {
    InstallForm, LicenseActions, BatchUpdate, NewTab, TrialNote,
  },
  emits: ['open'],
  inject: { wordpress: { from: 'fwmcWordPress', default: false } },
  props: {
    items: { type: Array as PropType<ActionItem[]>, required: true },
    rows: { type: Array as PropType<PluginRow[]>, required: true },
    nonce: { type: String, required: true },
    updateUrl: { type: String, required: true },
    claimUrl: { type: String, default: '' },
    buyUrl: { type: String, default: '' },
    connectUrl: { type: String, default: '' },
    switchNowUrl: { type: String, default: '' },
    accountUrl: { type: String, default: '' },
    offlineDocsUrl: { type: String, default: '' },
    discoverUrl: { type: String, default: '' },
    settingsUrl: { type: String, default: '' },
    consoleCommand: { type: String, default: '' },
    licensingAvailable: { type: Boolean, default: false },
    selfSlug: { type: String, default: 'FeinwerkMarketplaceConnector' },
    batchNonce: { type: String, default: '' },
    batchUpdateUrl: { type: String, default: '' },
    batchFinishUrl: { type: String, default: '' },
  },
  data() {
    return {
      switching: false,
      // Tasks a licence solves: claim a free seat, else buy.
      buyKinds: ['license_missing', 'trial_ended', 'trial_ending'],
    };
  },
  computed: {
    // Each item with its plugin row (null for items without one, such as the connection).
    entries(): { item: ActionItem, plugin: PluginRow|null }[] {
      return this.items.map((item) => ({ item, plugin: this.row(item) }));
    },
    // The list is there and names no installed plugin but this connector.
    noneInstalled(): boolean {
      return this.rows.length > 0
        && !this.rows.some((row) => row.installedVersion && row.slug !== this.selfSlug);
    },
    // No update, license or purchase gets through then: "Connect again" is the one filled button.
    tokenRejected(): boolean {
      return this.items.some((item) => item.kind === 'connection_auth');
    },
    // "Update all" is the one filled button then, the single updates are quiet.
    batchShown(): boolean {
      return this.batchCandidates.length > 1 && !!this.batchNonce;
    },
    // The updates of the list (plain and held for their database change), as rows. Matomo for
    // WordPress updates one plugin at a time.
    batchCandidates(): PluginRow[] {
      if (this.wordpress === true) return [];
      const slugs = this.items.filter((i) => i.kind === 'update' || i.kind === 'db_held').map((i) => i.slug);
      return this.rows.filter((r) => slugs.includes(r.slug) && canBatch(r, this.selfSlug));
    },
  },
  methods: {
    // "Switch now" spends the page's nonce like every action: one send per page. A click that opens
    // a new tab or window leaves this page as it is.
    onSwitchNow(event: MouseEvent): void {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
        return;
      }
      if (!claimSubmit()) {
        event.preventDefault();
        return;
      }
      this.switching = true;
    },
    tr(key: string, ...args: string[]): string {
      return translate(`${PREFIX}${key}`, ...args);
    },
    row(item: ActionItem): PluginRow|null {
      return this.rows.find((r) => r.slug === item.slug) || null;
    },
    name(item: ActionItem): string {
      const row = this.row(item);
      return row ? row.displayName : String(item.slug || '');
    },
    // Only an http(s) address is bound as a link.
    safe(url: string): boolean {
      return /^https?:\/\//i.test(url || '');
    },
    date(value: string): string {
      return formatDay(value);
    },
    text(item: ActionItem): string {
      const row = this.row(item);
      switch (item.kind) {
        case 'connection_offline':
          return this.tr('OfflineNote');
        case 'connection_auth':
        case 'switch_pending':
          return this.tr(`Task_${item.kind}`);
        case 'db_update':
          return this.tr('Task_db_update', (item.components || []).join(', '));
        case 'self_update':
          return this.tr('SelfUpdateAvailable', row?.installedVersion || '', row?.latestVersion || '');
        case 'update':
          return this.tr('Task_update', this.name(item), row?.installedVersion || '', row?.latestVersion || '');
        case 'db_held':
          return this.tr('Task_db_held', this.name(item), row?.latestVersion || '');
        case 'license_expiring':
          return this.tr('Task_license_expiring', this.name(item), this.date(item.date || ''));
        case 'trial_ending':
        case 'trial_ended':
        case 'trial_paused':
        case 'trial_confirm':
          return this.tr(`Task_${item.kind}`, this.name(item), this.date(item.date || ''));
        default:
          return this.tr(`Task_${item.kind}`, this.name(item));
      }
    },
  },
});
</script>
