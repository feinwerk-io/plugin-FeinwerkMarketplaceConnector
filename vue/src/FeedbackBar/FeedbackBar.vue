<!--
  Feinwerk feedback kit: a question with
  thumbs up and down under the screen, sent through the connector's sendFeedback action (the
  Matomo server talks to Feinwerk, never the browser), and a support link in a new tab. Never
  inside the plugin window: Matomo's dialog turns [role] elements there into empty buttons.
-->
<template>
  <!-- Footer variant A: one row after a
       hairline that never wraps: the question (cut with an ellipsis, whole in its title),
       borderless thumbs, a quiet grey "Support" with a help icon at the end. After a vote the
       thanks takes the place of question and thumbs; after a thumb down it ends with the link to
       the contact form, in place of the support link. -->
  <div
    v-if="feedback.enabled || feedback.supportUrl"
    class="fwmc-feedback"
    :class="{ 'is-voted': vote !== '', 'has-write-link': writeLink }"
  >
    <template v-if="feedback.enabled">
      <span class="fwmc-feedback-question" :title="question">{{ question }}</span>
      <button
        v-for="choice in choices"
        :key="choice"
        type="button"
        class="fwmc-feedback-thumb"
        :title="label(choice)"
        :aria-label="label(choice)"
        :aria-pressed="vote === choice ? 'true' : 'false'"
        @click="send(choice, $event)"
      >
        <svg
          viewBox="0 0 24 24"
          width="14"
          height="14"
          aria-hidden="true"
          focusable="false"
          :class="`fwmc-feedback-icon-${choice}`"
        >
          <path :d="thumbPath" />
        </svg>
      </button>
      <span class="fwmc-feedback-thanks" role="status">{{ thanks }}<template
        v-if="writeLink"
      >{{ ' ' }}<a
        ref="write"
        class="fwmc-feedback-write"
        :href="feedback.supportUrl"
        target="_blank"
        rel="noopener noreferrer"
        :title="tr('SupportTitle')"
      >{{ tr('FeedbackThanksDownLink') }}</a></template></span>
    </template>
    <a
      v-if="feedback.supportUrl && !writeLink"
      ref="support"
      class="fwmc-feedback-support"
      :href="feedback.supportUrl"
      target="_blank"
      rel="noopener noreferrer"
      :title="tr('SupportTitle')"
    >
      <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="9" />
        <path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6M12 17h.01" />
      </svg>{{ tr('Support') }}
    </a>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import { translate } from 'CoreHome';
import { FeedbackSettings } from '../types';

const PLUGIN = 'FeinwerkMarketplaceConnector';

/** a thumb outline (24 x 24); the down thumb is the same, rotated */
const THUMB_PATH = 'M3 10h4v10H3zM7 10l4-7c1.3 0 2.2 1.1 2 2.4L12.4 9H19a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 17.8 20H7';

type Vote = 'up' | 'down';

/** from Controller::index: switch, support URL, connector version */

/** localStorage: this browser's vote per question and connector version (a convenience only) */
function storageKey(topic: string): string {
  return `fwmc.feedback.${topic}`;
}

function storedVote(topic: string, version: string): '' | Vote {
  try {
    const stored = JSON.parse(window.localStorage.getItem(storageKey(topic)) || '{}');
    return stored.version === version && (stored.vote === 'up' || stored.vote === 'down')
      ? stored.vote : '';
  } catch (e) {
    return '';
  }
}

export default defineComponent({
  props: {
    /** the store "topic": one of Core/FeedbackVote::TOPICS */
    topic: { type: String, required: true },
    /** the question, already translated */
    question: { type: String, required: true },
    nonce: { type: String, required: true },
    feedback: {
      type: Object as PropType<FeedbackSettings>,
      default: () => ({ enabled: false, supportUrl: '', version: '' }),
    },
  },
  data() {
    return { vote: storedVote(this.topic, this.feedback.version) as '' | Vote };
  },
  computed: {
    choices(): Vote[] {
      return ['up', 'down'];
    },
    thumbPath(): string {
      return THUMB_PATH;
    },
    thanks(): string {
      if (!this.vote) {
        return '';
      }
      // "What is missing?" only with the link that takes the answer.
      return this.writeLink ? this.tr('FeedbackThanksDown') : this.tr('FeedbackThanks');
    },
    writeLink(): boolean {
      return this.vote === 'down' && !!this.feedback.supportUrl;
    },
  },
  methods: {
    tr(key: string): string {
      return translate(`${PLUGIN}_${key}`);
    },
    label(choice: Vote): string {
      return choice === 'up' ? this.tr('FeedbackYes') : this.tr('FeedbackNo');
    },
    send(vote: Vote, event: MouseEvent) {
      if (this.vote) {
        return;
      }
      this.vote = vote;
      // The thumb is gone now: who voted by keyboard goes on at the link to Feinwerk, not at the
      // top of the page. A click by keyboard counts no mouse clicks, one by a screen reader names
      // no pointer.
      if (event.detail === 0 || (event as PointerEvent).pointerType === '') {
        this.$nextTick(() => {
          const link = (this.$refs.write || this.$refs.support) as HTMLElement|undefined;
          if (link) {
            link.focus({ preventScroll: true });
          }
        });
      }
      try {
        const stored = { version: this.feedback.version, vote };
        window.localStorage.setItem(storageKey(this.topic), JSON.stringify(stored));
      } catch (e) {
        // private mode or blocked storage: the thanks is shown anyway
      }
      // Best effort: the vote is a hint for Feinwerk, a failed request needs no error message.
      const body = new URLSearchParams({ nonce: this.nonce, topic: this.topic, vote });
      fetch(`index.php?module=${PLUGIN}&action=sendFeedback`, {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' },
        body,
      }).catch(() => undefined);
    },
  },
});
</script>
