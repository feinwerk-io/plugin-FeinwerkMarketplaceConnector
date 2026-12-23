<template>
  <!-- What the end of a free trial means, said while there is time: what pauses, what stays and the
       price; before that, that the address of a new account has to be confirmed. -->
  <div class="fwmc-trial-note" v-if="lines.length">
    <p v-if="brief">{{ lines.join(' ') }}</p>
    <template v-else><p v-for="line in lines" :key="line">{{ line }}</p></template>
    <a v-if="needsConfirmation && safeAccountUrl" :href="safeAccountUrl" target="_blank"
       rel="noreferrer noopener">
      {{ translate('FeinwerkMarketplaceConnector_Task_confirm_address') }}&nbsp;<NewTab />
    </a>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import { translate } from 'CoreHome';
import NewTab from '../NewTab/NewTab.vue';
import { formatDay } from '../labels';
import { priceFromText } from '../vat';
import { PluginRow, Trial } from '../types';

export default defineComponent({
  components: { NewTab },
  props: {
    row: { type: Object as PropType<PluginRow>, required: true },
    // The trial as it is now (the window may know more than the page's row).
    trial: { type: Object as PropType<Trial>, required: true },
    accountUrl: { type: String, default: '' },
    // The task's sentence above says already that the trial ends, paused or has to be confirmed.
    brief: { type: Boolean, default: false },
  },
  computed: {
    // Paused: the window's button leads there already.
    needsConfirmation(): boolean {
      return !!this.trial.confirmBy && this.trial.state !== 'paused';
    },
    safeAccountUrl(): string {
      return /^https?:\/\//i.test(this.accountUrl) ? this.accountUrl : '';
    },
    lines(): string[] {
      const {
        state, ends, confirmBy,
      } = this.trial;
      const tr = (key: string, ...args: string[]) => translate(`FeinwerkMarketplaceConnector_${key}`, ...args);
      if (state === 'paused') {
        return this.brief ? [] : [tr('TrialPausedNote'), tr('TrialPausedNext', formatDay(ends))];
      }
      if (state === 'running' && confirmBy) {
        return this.brief ? [] : [tr('TrialConfirmBy', formatDay(confirmBy))];
      }
      const pauses = this.row.trialPauses || '';
      const key = state === 'ended' ? 'TrialEndedNote' : 'TrialEndNote';
      const price = priceFromText(this.row.priceFrom);
      return [
        pauses ? tr(key, pauses) : tr(`${key}General`),
        tr('TrialKeeps'),
        ...(price ? [tr('TrialPrice', price)] : []),
      ];
    },
  },
  methods: { translate },
});
</script>
