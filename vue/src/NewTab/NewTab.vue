<template>
  <!-- After the text of a link that opens a new tab: the arrow for the eye, the words for a screen
       reader. Put &nbsp; before it, so that the arrow never stands alone on the next line. -->
  <span class="fwmc-newtab">
    <span v-if="!wordsOnly" aria-hidden="true">↗</span>
    <span class="fwmc-sr">{{ translate('FeinwerkMarketplaceConnector_OpensNewTab') }}</span>
  </span>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { translate } from 'CoreHome';

export default defineComponent({
  props: {
    // a whole card as the link: no arrow in it
    wordsOnly: { type: Boolean, default: false },
  },
  methods: { translate },
});
</script>
