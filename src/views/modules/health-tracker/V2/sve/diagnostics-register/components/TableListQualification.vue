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
        {{ data.item?.claim_type_related?.info }}
      </template>
      <template #cell(responsible)="data">
        {{ data.item?.responsible_entity_related?.info }}
      </template>
      <template #cell(status)="data">
        {{ data.item?.qualification_status_related?.info }}
      </template>
      <template #cell(medical_improvement)="data">
        {{ data.item?.medical_improvement ? "Si" : "No" }}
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
          label: "Siniestro",
          key: "claim_type_related",
        },
        {
          label: "Fecha de Calificación",
          key: "qualification_date",
        },
        {
          label: "Fecha de Estructuración",
          key: "structuring_date",
        },
        {
          label: "Ente responsable",
          key: "responsible",
        },
        {
          label: "Mejoría méedica máxima",
          key: "medical_improvement",
        },
        {
          label: "Estado",
          key: "status",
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
