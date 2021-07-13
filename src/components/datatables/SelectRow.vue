<template>  
  <input type="checkbox" class="ml-2" v-model="row.selected">
</template>

<script>
import { mapActions, mapState, mapGetters } from "vuex";

export default {
  name: "SelectRow",
  data() {
    return {
      selected: false
    }
  },
  props: ['row'],
  computed: {
    ...mapState("modTipshiftReport", ["tipshift","selectAll"]),
      ...mapGetters([
      'modTipshiftReport',
      ["getAllSelected"]
    ]),
  },
  methods: {
    ...mapActions("modTipshiftReport", [
      "actSaveTipshift",
      "actGetTipshift",
      "actGetSelectAll",
      "actSelectRow"
    ]),
    
  },
  updated: function () {
    
  }
};
</script>

<style lang="scss" scoped>

</style>