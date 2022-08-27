<template>
  <button
    :disabled="disabled"
    @click="$emit('click:emit')"
    type="button"
    class="button-primary button-save-modal ml-2 mr-2 pl-3 pr-3"
  >
    <span class="cta">
      <slot></slot>
    </span>
  </button>
</template>
<script>
export default {
  name: "save-modal",
  props: {
    disabled: {
      default: false,
      type: Boolean,
    },
  },
  emits: ["click:emit"],
  data() {
    return {};
  },
  beforeMount() {},
  methods: {},
};
</script>
<style lang="scss">
.button-primary {
}
/*.button-save-modal {
    background: #5d5fef !important;
    border-radius: 8px;
  }
  .button-save-modal:hover {
    background: #1719da !important;
  }*/
</style>