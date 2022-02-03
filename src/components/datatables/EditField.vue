<template>
  <div class="text-left">
    {{ /*row.position == null ? "" : row.position.name*/ }}
    <b-form-select v-model="selected" :options="options" :value="null" class="form-control">
      <b-form-select-option :value="null" selected>Cargo</b-form-select-option>
    </b-form-select>
  </div>
</template>

<script>
import { mapActions, mapState, mapGetters } from "vuex";

export default {
  name: "EditField",
  data() {
    return {
      selected: false,
      options: [
      ],
    };
  },
  props: ["row", "field"],
  computed: {
    ...mapState("modTipshiftReport", ["tipshift", "selectAll"]),
    ...mapGetters(["modTipshiftReport", ["getAllSelected"]]),
  },
  methods: {
    ...mapActions("modTipshiftReport", [
      "actSaveTipshift",
      "actGetTipshift",
      "actGetSelectAll",
      "actSelectRow",
    ]),

    emitSelected: function () {
      this.actSelectRow(this.row)
        .then(() => {
          console.log(this.row);
        })
        .catch((response) => {
          this.error.flag = true;
          this.error.class = "is-invalid";
          this.error.message =
            "No se pudo seleccionar todos los registros: " + response;
        });
    },
  },
};
</script>

<style lang="scss" scoped>
</style>