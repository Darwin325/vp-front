<template>
  <div :v-if="this.row_filter != null">
    <div
      :id="'popover' + this.column.field + this.row.id"
      v-b-popover.hover.top="this.row_filter"
      :title="this.column.label"
    >
      {{ this.row_filter.substring(0, this.lengthText) }}...
    </div>
  </div>
</template>

<script>
export default {
  name: "popover-cell",
  data() {
    return {
      hover: false,
      row_filter: null,
      lengthText: 35,
      columnas: {
        field: "",
      },
    };
  },
  beforeMount() {
    this.columnas = this.column;
    if (this.column.field == "sub_scenarios") {
      this.row_filter = this.filtrarDatosPosition();
    }

    if (this.column.field == "line_deal_name") {
      this.row_filter = this.filtrarDatosSubScenarios();
    }
  },
  props: ["row", "column"],
  computed: {},
  methods: {
    filtrarDatosPosition() {
      let data = this.row.sub_scenarios.filter(
        (sub_scenario) => sub_scenario.position_sub_scenario.length > 0
      );
      data = data
        .map(function (sub_scenario) {
          return sub_scenario.position_sub_scenario
            .map(function (position_sub_scenario) {
              if (position_sub_scenario.position.name) {
                return position_sub_scenario.position.name;
              }
            })
            .join(", ");
        })
        .join(", ");
      return data;
    },

    filtrarDatosSubScenarios() {
      return this.row.sub_scenarios
        .map(function (sub_scenario) {
          return sub_scenario.name;
        })
        .join(", ");
    },
  },
  watch: {},
  updated: {},
};
</script>

<style lang="scss" scoped>
</style>