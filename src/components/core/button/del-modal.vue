<template>
  <div id="cancel-modal">
    <button
      type="button"
      class="delete button-primary ml-2 mr-2 pl-3 pr-3"
      @click="$emit('click:emit')"
    >
      <img src="@/assets/images/icons/delete_trash_white.svg" />
      <span class="cta ml-2">
        <slot></slot>
      </span>
    </button>
  </div>
</template>
<script>
export default {
  name: "del-modal",
  props: {
    disabled: {
      default: true,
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
#cancel-modal {
}
</style>