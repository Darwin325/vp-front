<template>
  <div>
    <b-table
      :items="columns"
      :fields="fields"
      :busy="loading"
      class="col-12 mt-2 table-views"
      show-empty
    >
      <template #empty>
        <div class="text-center my-2">
          <h2>No hay PCLs registrados</h2>
        </div>
      </template>
      <template #cell(fileSolicitude)>
        <div class="text-file">
          Ver archivo adjunto 
        </div>
      </template>
      <template #cell(filePcl)>
        <div class="text-file">
          Ver archivo adjunto 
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
  props: {},
  data() {
    return {
      fields: [
        {
          label: "Ente responsable",
          key: "responsable",
        },
        {
          label: "Archivo de solicitud",
          key: "fileSolicitude",
        },
        {
          label: "Archivo PCL",
          key: "filePcl",
        },
        {
          label: "Última calificación",
          key: "lastCalification",
        },
      ],
      columns: [{
        responsable: "Junta de acción regional",
        fileSolicitude: "",
        filePcl: "",
        lastCalification: "15/01/2024",
      }],
      loading: false,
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
  color: #1719DA80;
  font-size: 16px;
  cursor: pointer;
}
</style>