<template>
  <div class="content-loader" :v-if="loading">
      <div id="loader2"></div>
      <div class="cssload-dots">
        <div class="cssload-dot"></div>
        <div class="cssload-dot"></div>
        <div class="cssload-dot"></div>
        <div class="cssload-dot"></div>
        <div class="cssload-dot"></div>
      </div>
    </div>
</template>
<script>
export default {
  name: "overlay-general",
  components: { },
  props: {
    loading:{
        default:true,
        type: Boolean
    }
  },
  emits: [],
  data() {
    return {};
  },
  beforeMount() {},
  methods: {},
};
</script>
<style lang="scss">

</style>