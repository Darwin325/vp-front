<template>
  <div>
    <b-table
      :busy="loading"
      hover
      :items="registros.data"
      :fields="fields"
      @row-dblclicked="ver"
      show-empty
      fixed 
    >
      <template #cell(fecha)="data">
        <VerRegistro
          :row="data"
          :opcionVer="opcionVer"
          @ver="$emit('ver', data.item)"
        >
          <alert-sin-asignar
            :icon="true"
            variant="danger"
            text="Sin asignar"
            v-if="!data.value.name"
          ></alert-sin-asignar>
          {{ data.value.name }}
        </VerRegistro>
      </template>
      <template #table-busy>
        <div class="text-center my-2 mb-3">
          <OverlayButton clase="overlay-md"></OverlayButton>
        </div>
      </template>
    </b-table>

    <Pagination
      :data="registros"
      :limit="limit"
      @pagination-change-page="eventoPaginar"
      align="center"
    >
      <template #prev-nav>
        <span>&lt;</span>
      </template>
      <template #next-nav>
        <span>&gt;</span>
      </template>
    </Pagination>
  </div>
</template>

<script>
  import OverlayButton from "@/components/core/overlay/overlay-button.vue";
  import Pagination from "laravel-vue-pagination";
  import VerRegistro from "@/components/datatables/VerRegistro.vue";
  import AlertSinAsignar from "@/components/core/alert/alert-sin-asignar.vue";
  export default {
    name: "tipspointsale-table-history",
    components: {
      OverlayButton,
      Pagination,
      VerRegistro,
      AlertSinAsignar,
    },
    emits: ["paginar", "ver"],
    data() {
      return {
        limit: 10,
        fields: [
          {
            label: "Usuario",
            key: "usuario",
            sortable: true,
          },
          {
            label: "Tipo de modificación",
            key: "accion",
            sortable: true,
          },
          {
            label: "Sección de Origen",
            key: "scenario",
            sortable: true,
          },
          {
            label: "Fecha y hora",
            key: "fecha",
            sortable: true,
          },
        ],
      };
    },
    props: {
      registros: {
        type: Object,
        default() {
          return { data: [] };
        },
      },
      opcionVer: {
        type: Boolean,
        default: false,
      },
      loading: {
        type: Boolean,
        default: false,
      },
    },
    methods: {
      ver(item /*index, event*/) {
        this.$emit("ver", item);
      },
      eventoPaginar(page = 1) {
        this.$emit("paginar", page);
      },
    },
  };
</script>

<style></style>
