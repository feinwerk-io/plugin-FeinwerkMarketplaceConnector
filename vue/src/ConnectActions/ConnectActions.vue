<template>
  <!-- The plugin window of a Matomo without a connection: one button that connects and comes back
       to this window (Controller::connect keeps the plugin). With a free trial the store starts
       nothing yet: the trial begins on the way back. -->
  <form method="post" :action="connectUrl" class="fwmc-license-action" @submit="onSubmit">
    <input type="hidden" name="nonce" :value="nonce" />
    <input type="hidden" name="intent" :value="trial ? 'trial' : 'open'" />
    <input type="hidden" name="plugin" :value="row.slug" />
    <button type="submit" class="btn fwmc-primary" :disabled="busy" :aria-busy="busy">
      {{ busy ? translate('FeinwerkMarketplaceConnector_Working') : label }}
    </button>
  </form>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import { translate } from 'CoreHome';
import { claimSubmit } from '../actionContext';
import { PluginRow } from '../types';

export default defineComponent({
  props: {
    connectUrl: { type: String, required: true },
    nonce: { type: String, required: true },
    row: { type: Object as PropType<PluginRow>, required: true },
  },
  data() {
    return { busy: false };
  },
  computed: {
    // Installed already: connecting is all there is to do, the window then knows its licence.
    trial(): boolean {
      return !!this.row.trialDays && this.row.status === 'not_installed';
    },
    label(): string {
      if (this.trial) {
        return translate('FeinwerkMarketplaceConnector_TrialStartDays', String(this.row.trialDays));
      }
      return translate('FeinwerkMarketplaceConnector_ConnectButton');
    },
  },
  methods: {
    translate,
    onSubmit(event: Event) {
      if (this.busy || !claimSubmit()) {
        event.preventDefault();
        return;
      }
      this.busy = true;
    },
  },
});
</script>
