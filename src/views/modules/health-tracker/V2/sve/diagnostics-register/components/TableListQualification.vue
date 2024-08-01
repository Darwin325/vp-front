<template>
  <div>
    <b-table
      :items="califications"
      :fields="fields"
      :busy="isLoading"
      class="col-12 mt-2 table-views"
      show-empty
    >
      <template #empty>
        <div class="text-center my-2">
          <h2>No hay Calificiones registradas</h2>
        </div>
      </template>
      <template #cell(claim_type_related)="data">
        <div>
          {{ data.item?.claim_type_related.info }}
        </div>
      </template>
      <template #table-busy>
        <div class="text-center my-2 mb-3">
          <overlay-button></overlay-button>
        </div>
      </template>
    </b-table>
  </div>
</template>

<script>
import Pagination from "laravel-vue-pagination";
import OverlayButton from "@/components/core/overlay/overlay-button.vue";

export default {
  components: {
    Pagination,
    OverlayButton,
  },
  props: {
    califications: Array,
    isLoading: Boolean
  },
  data() {
    return {
      fields: [
        {
          label: "Tipo de Siniestro",
          key: "claim_type_related",
        },
        {
          label: "Última calificación",
          key: "lastCalification",
        },
      ],
    };
  },
  computed: {},
  methods: {},
};
</script>

<style lang="css">
.custom-tooltip-ht .tooltip-inner {
  max-width: 200px !important;
  background-color: #263238 !important;
  font-size: 14px !important;
}
.text-file {
  color: #1719da80;
  font-size: 16px;
  cursor: pointer;
}
</style>
