<template>  
  <div class="form-check form-check-inline">
    <input type="checkbox" class="ml-2" v-model="row.selected">
  </div>
</template>

<script>
// import { mapActions, mapState, mapGetters } from "vuex";

export default {
  name: "SelectRowAprobar",
  data() {
    return {
      selected: false,
      activar: this.row.descanso
    }
  },
  props: ['row'],
  computed: {
   
  },
  methods: {
    
    
  },
  watch: {

  },
  updated: function () {
  }
};
</script>

<style lang="scss" scoped>

</style>