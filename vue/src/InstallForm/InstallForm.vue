<template>
  <!-- Matomo for WordPress: WordPress installs and updates the plugins there
       (MatomoForWordPress). -->
  <span
    v-if="wordpressElsewhere"
    class="fwmc-badge fwmc-status--not_installed fwmc-wp-action"
    :title="wordpressHint"
  >{{ wordpressLabel }}</span>
  <form v-else method="post" :action="actionUrl" class="fwmc-install" ref="form" @submit="onSubmit">
    <input type="hidden" name="nonce" :value="nonce" />
    <input type="hidden" name="slug" :value="slug" />
    <input type="hidden" name="version" :value="version" />
    <input v-if="activateOnConsole" type="hidden" name="activate" value="0" />
    <input v-if="then" type="hidden" name="fwmc_then" :value="then" />
    <button
      type="submit"
      :class="quiet ? 'btn btn-outline' : 'btn fwmc-primary'"
      :disabled="busy"
      :aria-busy="busy"
      @click="onClick"
    >
      {{ busy ? translate('FeinwerkMarketplaceConnector_Working') : label }}
    </button>
    <span
      v-if="dbChange || held"
      class="fwmc-badge fwmc-badge--dbwarn"
      :title="badgeHint"
    >
      ⚠ {{ translate('FeinwerkMarketplaceConnector_DbHeld') }}
    </span>

    <Teleport to="body">
      <div
        v-if="confirming"
        ref="dialog"
        class="fwmc fwmc-dbdialog"
        role="alertdialog"
        aria-modal="true"
        :aria-label="title"
        @click.self="confirming = false"
      >
        <div class="fwmc-dbdialog-box" :class="{ 'fwmc-dbdialog-box--light': !serious }">
          <div class="fwmc-dbdialog-head">
            <span v-if="serious" aria-hidden="true">⚠</span> {{ title }}
          </div>
          <div class="fwmc-dbdialog-body">
            <p class="fwmc-dbdialog-plugin">{{ pluginName || slug }} {{ version }}</p>
            <ul v-if="dbChange">
              <li v-if="dbChange.migrations.length">{{ migrationsText }}</li>
              <li v-if="dbChange.columns.length">{{ columnsText }}</li>
              <li v-if="changedColumns.length">{{ changedText }}</li>
              <li v-if="dbChange.note">{{ dbChange.note }}</li>
            </ul>
            <p class="fwmc-dbdialog-duration">
              {{ translate(serious
                ? 'FeinwerkMarketplaceConnector_DbChangeDuration'
                : 'FeinwerkMarketplaceConnector_DbChangeOwnTables') }}
            </p>

            <div v-if="large" class="fwmc-dbdialog-large">
              <p><strong>{{ largeIntro }}</strong></p>
              <ol v-if="activateOnConsole">
                <li>{{ translate('FeinwerkMarketplaceConnector_DbChangeStepInstallOnly') }}</li>
                <li>
                  {{ translate('FeinwerkMarketplaceConnector_DbChangeStepActivate') }}
                  <code>{{ consoleCmd }} plugin:activate {{ slug }}</code>
                </li>
              </ol>
              <ol v-else>
                <li>{{ stepClick }}</li>
                <li>
                  {{ translate('FeinwerkMarketplaceConnector_DbChangeStepConsole') }}
                  <code>{{ consoleCmd }} core:update</code>
                </li>
              </ol>
              <label class="fwmc-dbdialog-ack">
                <input type="checkbox" v-model="acknowledged" />
                <span>{{ ackLabel }}</span>
              </label>
            </div>
            <div v-else-if="addsColumns" class="fwmc-dbdialog-option">
              <label class="fwmc-dbdialog-ack">
                <input type="checkbox" v-model="consoleActivate" />
                <span>
                  {{ translate('FeinwerkMarketplaceConnector_DbChangeOptConsoleActivate') }}
                </span>
              </label>
              <code v-if="consoleActivate">{{ consoleCmd }} plugin:activate {{ slug }}</code>
            </div>
            <p v-else-if="serious" class="fwmc-meta">
              {{ translate('FeinwerkMarketplaceConnector_DbChangeCliHint') }}
              <code>{{ consoleCmd }} core:update</code>
            </p>
          </div>
          <div class="fwmc-dbdialog-actions">
            <button
              type="button"
              class="btn fwmc-primary"
              :disabled="large && !acknowledged"
              @click="submit"
            >
              {{ confirmLabel }}
            </button>
            <button ref="cancel" type="button" class="btn btn-outline" @click="confirming = false">
              {{ translate('FeinwerkMarketplaceConnector_DbChangeCancel') }}
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </form>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { translate } from 'CoreHome';
import { addActionContext, claimSubmit } from '../actionContext';
import DialogFocus from '../dialogFocus';
import { DbChange } from '../types';

interface InstanceInfo {
  large: boolean; visits: number|null; visitsLabel: string|null; console: string;
}

// Install/Update button. When the install changes the database (row.dbChange from the
// marketplace's db_changes, see Core/DbChangePlan), the click opens a dialog: what changes, that
// it can take long, and on a large instance (InstanceSizeProbe) the console way, confirmed with a
// checkbox. Only the dialog's button installs.
export default defineComponent({
  props: {
    // A quiet outline button where many of them stand together (Manage: Install).
    quiet: { type: Boolean, default: false },
    actionUrl: { type: String, required: true },
    nonce: { type: String, required: true },
    slug: { type: String, required: true },
    version: { type: String, required: true },
    label: { type: String, required: true },
    pluginName: { type: String, default: '' },
    isUpdate: { type: Boolean, default: false },
    dbChange: { type: Object as () => DbChange|null, default: null },
    // Held back by the automatic updates for database changes (older marketplace answers
    // without db_changes).
    held: { type: Boolean, default: false },
    // "starter": sent from the first-step card; the server then opens the plugin's own first page.
    then: { type: String, default: '' },
  },
  inject: {
    instance: { from: 'fwmcInstance', default: null },
    // Inside a plugin window: the server reopens it after the action.
    inWindow: { from: 'fwmcInWindow', default: false },
    wordpress: { from: 'fwmcWordPress', default: false },
    // WordPress mode: these install and update through WordPress from this screen (WordPressMode).
    wordpressAvailable: { from: 'fwmcWordPressAvailable', default: () => [] },
    wordpressNever: { from: 'fwmcWordPressNever', default: () => [] },
    wordpressNotYet: { from: 'fwmcWordPressNotYet', default: () => [] },
  },
  data() {
    // busy: sent once, the button stays off so a double click cannot spend the nonce twice.
    return {
      confirming: false, acknowledged: false, consoleActivate: false, busy: false,
    };
  },
  computed: {
    // Matomo for WordPress, and this plugin does not install from this screen there.
    wordpressElsewhere(): boolean {
      return this.wordpress === true
        && !(this.wordpressAvailable as string[]).includes(this.slug);
    },
    // Matomo for WordPress, a plugin that does not install from this screen: why not.
    wordpressKind(): 'update'|'never'|'notYet'|'install' {
      if (this.isUpdate) {
        return 'update';
      }
      if ((this.wordpressNever as string[]).includes(this.slug)) {
        return 'never';
      }
      return (this.wordpressNotYet as string[]).includes(this.slug) ? 'notYet' : 'install';
    },
    wordpressLabel(): string {
      const labels = {
        update: translate('FeinwerkMarketplaceConnector_WordPressUpdateTo', this.version),
        never: translate('FeinwerkMarketplaceConnector_WordPressNever'),
        notYet: translate('FeinwerkMarketplaceConnector_WordPressNotYet'),
        install: translate('FeinwerkMarketplaceConnector_WordPressInstall'),
      };
      return labels[this.wordpressKind];
    },
    wordpressHint(): string {
      const hints = {
        update: 'FeinwerkMarketplaceConnector_WordPressDelay',
        never: 'FeinwerkMarketplaceConnector_WordPressNeverHint',
        notYet: 'FeinwerkMarketplaceConnector_WordPressNotYetHint',
        install: 'FeinwerkMarketplaceConnector_WordPressNote',
      };
      return translate(hints[this.wordpressKind]);
    },
    info(): InstanceInfo|null {
      return (this as any).instance as InstanceInfo|null;
    },
    // The console way only matters when Matomo really runs something: update files or new
    // log columns (a plan with only the author's note needs no core:update).
    // Raw data tables change: a new log table column, or an update file the store marks as
    // major (`heavy` from DbChangePlan; an older plan without it counts as heavy). An update
    // of the plugin's own tables is a short step and gets a light note.
    heavy(): boolean {
      return !!this.dbChange && this.dbChange.heavy !== false;
    },
    // The light wording ("only the plugin's own tables, a moment") never stands next to the
    // author's own warning note: with a note the dialog keeps its serious wording.
    serious(): boolean {
      return this.heavy || !!this.dbChange?.note;
    },
    // The console way only matters when Matomo really runs something: update files, new or
    // changed log columns (a plan with only the author's note needs no core:update).
    large(): boolean {
      const change = this.dbChange;
      return !!this.info?.large && this.heavy && !!change
        && (change.migrations.length > 0 || change.columns.length > 0
          || this.changedColumns.length > 0);
    },
    // A fresh install whose dimensions add log table columns: on a large instance the
    // ALTER TABLE runs on the console.
    addsColumns(): boolean {
      return !this.isUpdate && !!this.dbChange && this.dbChange.columns.length > 0;
    },
    activateOnConsole(): boolean {
      return this.addsColumns && (this.large || this.consoleActivate);
    },
    consoleCmd(): string {
      return this.info?.console || './console';
    },
    badgeHint(): string {
      return translate(this.dbChange
        ? 'FeinwerkMarketplaceConnector_DbChangeBadgeHint'
        : 'FeinwerkMarketplaceConnector_DbHeldHint');
    },
    migrationsText(): string {
      const versions = (this.dbChange?.migrations || []).join(', ');
      return translate('FeinwerkMarketplaceConnector_DbChangeMigrations', versions);
    },
    changedColumns(): string[] {
      return this.dbChange?.changed || [];
    },
    changedText(): string {
      return translate(
        'FeinwerkMarketplaceConnector_DbChangeColumnsChanged',
        this.changedColumns.join(', '),
      );
    },
    columnsText(): string {
      const columns = (this.dbChange?.columns || []).join(', ');
      return translate('FeinwerkMarketplaceConnector_DbChangeColumns', columns);
    },
    stepClick(): string {
      return translate(this.isUpdate
        ? 'FeinwerkMarketplaceConnector_DbChangeStepClickUpdate'
        : 'FeinwerkMarketplaceConnector_DbChangeStepClickInstall');
    },
    ackLabel(): string {
      return translate(this.activateOnConsole
        ? 'FeinwerkMarketplaceConnector_DbChangeAckActivate'
        : 'FeinwerkMarketplaceConnector_DbChangeAckConsole');
    },
    confirmLabel(): string {
      return translate(this.isUpdate
        ? 'FeinwerkMarketplaceConnector_DbChangeConfirmUpdate'
        : 'FeinwerkMarketplaceConnector_DbChangeConfirmInstall');
    },
    // Update files alone may only re-archive reports (no table change): then "needs a database
    // update", with new log columns "changes the database".
    title(): string {
      if (this.isUpdate && this.dbChange && !this.dbChange.columns.length
        && this.dbChange.migrations.length) {
        return translate('FeinwerkMarketplaceConnector_DbChangeTitleMigration');
      }
      return translate(this.isUpdate
        ? 'FeinwerkMarketplaceConnector_DbChangeTitleUpdate'
        : 'FeinwerkMarketplaceConnector_DbChangeTitleInstall');
    },
    largeIntro(): string {
      const visits = this.info?.visits;
      if (!visits) {
        return translate('FeinwerkMarketplaceConnector_DbChangeLargeUnknown');
      }
      // Formatted by Matomo in the admin's language (Controller::instanceInfo).
      const count = this.info?.visitsLabel || String(visits);
      return translate('FeinwerkMarketplaceConnector_DbChangeLarge', count);
    },
  },
  methods: {
    translate,
    onClick(event: Event) {
      if (this.busy) {
        event.preventDefault();
        return;
      }
      if (this.dbChange) {
        event.preventDefault();
        this.acknowledged = false;
        this.consoleActivate = false;
        this.confirming = true;
      }
    },
    onSubmit(event: Event) {
      if (this.busy || !claimSubmit()) {
        event.preventDefault();
        return;
      }
      this.prepare();
    },
    prepare() {
      const { inWindow } = this as unknown as { inWindow: boolean };
      addActionContext(this.$refs.form as HTMLFormElement, inWindow ? this.slug : '');
      this.busy = true;
    },
    submit() {
      if (this.busy || (this.large && !this.acknowledged) || !claimSubmit()) {
        return;
      }
      this.confirming = false;
      this.prepare();
      // form.submit() fires no submit event, so onSubmit() does not run twice.
      (this.$refs.form as HTMLFormElement).submit();
    },
  },
  // A dialog that is still open when the component goes leaves no listener behind.
  beforeUnmount() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const trap = (this as any).focusTrap;
    if (trap) trap.release(false);
  },
  watch: {
    // Focus into the dialog, Tab inside, Escape closes, focus back to the button.
    confirming(open: boolean) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const self = this as any;
      self.focusTrap = self.focusTrap || new DialogFocus();
      if (open) {
        this.$nextTick(() => {
          const dialog = this.$refs.dialog as HTMLElement|undefined;
          if (dialog) {
            self.focusTrap.open(dialog, this.$refs.cancel as HTMLElement, () => {
              this.confirming = false;
            });
          }
        });
      } else {
        self.focusTrap.release();
      }
    },
  },
});
</script>
