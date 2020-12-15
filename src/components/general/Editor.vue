<template>
  <div class="component-banner">
  </div>
</template>

<script>
import { mapState, mapGetters, mapActions } from "vuex";

export default {
  name: "Editor",
  components: {},
  props: {
    /*bannerId: {
      type: Number,
      required: true,
    },
    legendMobileOutside: {
      type: Boolean,
      default: false,
    },
    gradient: {
      type: String,
      default: "none",
    },
    ecommerce: {
      type: Boolean,
      default: false,
    },*/
  },
  data() {
    return {
    };
  },
  mounted(){
    //console.log('banners',this.banners);
    //console.log('slides',this.slides);

  },
  computed: {
    ...mapState("modGeneral",["banners","slides"]),
    ...mapGetters("modGeneral", ["getBannerById"]),
    banner() {
      return this.getBannerById(this.bannerId);
    },
  },
  methods: {
  },
};
</script>


<style scoped>

/* Small devices (landscape phones, 576px and up) */
@media (min-width: 576px) {
}

/* Medium devices (tablets, 768px and up) */
@media (min-width: 768px) {
}

/* Large devices (desktops, 992px and up) */
@media (min-width: 992px) {
}

/* Extra large devices (large desktops, 1200px and up)*/
@media (min-width: 1200px) {
}
</style>