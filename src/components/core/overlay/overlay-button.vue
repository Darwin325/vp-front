<template>
  <div class="cont-frist-icon" align="center">
    <img
      class="spinner-logo img-buton-overlay mt-2"
      src="../../../assets/images/login/master_isotipo_VP.svg"
      alt="logo"
    />
  </div>
</template>
<script>
export default {
  name: "overlay-button",
  props: {
    loading: {
      default: true,
      type: Boolean,
    },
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
.img-buton-overlay {
  margin: auto;
  vertical-align: middle;
  width: 20px;
  height: 20px;
}
.cont-frist-icon {
  font-size: 80px;
  color: #ffffff;
}
</style>