<template>
  <div>
    <hr class="hr-filter-info" />
    <div class="mb-4 row">
      <div class="col-md-3">
        <SelectSearch
          placeholder="Seleccionar Área"
          name="name"
          :options="areas"
          :loading="loadingArea"
          :disabled="false"
          @input="(value) => selectedArea(value)"
        />
      </div>
      <div class="col-md-3" v-if="formData.area">
        <SelectSearch
          placeholder="Seleccionar Cargo"
          name="name"
          :options="positions"
          :loading="loadingPosition"
          :disabled="false"
          :value="formData.position"
          @input="(value) => selectedPosition(value)"
          @search="(value) => searchPosition(value)"
        />
      </div>
    </div>
    <hr class="hr-filter-info" />
    <div v-if="formData.area && formData.position">
      <button
        class="button-filter-matriz"
        @click.prevent="isFilter = !isFilter"
      >
        Filtros
        <img
          src="@/assets/images/icons/icon-matriz-iper/icon-filter.png"
          alt=""
        />
      </button>
      <div class="mt-4">
        <FilterMatrizIper v-if="isFilter" />
      </div>
    </div>
    <hr class="hr-filter-info" />
    <AlertComponent
      v-if="!formData.area || !formData.position"
      :text="'Selecciona un Área y un Cargo para poder identificar peligros y evaluar riesgos. Tambien puedes usar el filtro para consultar estados de las áreas y vigencias de matriz.'"
    />
    <Area
      :title="title"
      :idPosition="idPosition"
      :idArea="formData.area?.id"
      v-if="formData.area && formData.position"
      :loadingDetailArea="loadingDetailArea"
      :dataDetailArea="dataDetailArea"
      @loadRowsPag="loadRowsPag"
    />
  </div>
</template>

<script>
import { getAreas } from "@/services/health-tracker/diagnostic/service";
import {
  getPositionByArea,
  getAreaDetail,
} from "@/services/health-tracker/matrizIper/service";
import AlertComponent from "./components/AlertComponent.vue";
import FilterMatrizIper from "./components/FilterMatrizIper.vue";
import Area from "./components/Area.vue";
import SelectSearch from "./components/SelectSearch.vue";
export default {
  name: "MatrizIper",
  components: {
    FilterMatrizIper,
    AlertComponent,
    Area,
    SelectSearch,
  },
  data() {
    return {
      title: "",
      loadingArea: false,
      loadingPosition: false,
      loadingDetailArea: false,
      abortController: null,
      search: "",
      areas: [],
      positions: [],
      formData: {
        position: null,
        area: null,
      },
      isFilter: false,
      dataDetailArea: null,
      page: 1,
      idPosition: null,
      abortControllerDetail: null,
    };
  },
  methods: {
    async loadAreas() {
      const me = this;
      me.areas = [];
      me.loadingArea = true;
      try {
        const { data } = await getAreas();
        me.areas = data;
      } catch (error) {
        console.log(error);
      } finally {
        me.loadingArea = false;
      }
    },
    async loadPositions() {
      const me = this;
      me.positions = [];
      me.loadingPosition = true;
      if (me.abortController) {
        me.abortController.abort(); // Cancela la petición anterior
      }

      me.abortController = new AbortController();
      const signal = me.abortController.signal;
      try {
        const { data } = await getPositionByArea(
          me.formData.area.id,
          {
            q: me.search,
          },
          signal
        );
        me.positions = data?.data;
      } catch (error) {
        console.log(error);
      } finally {
        me.loadingPosition = false;
      }
    },
    async loadDetailArea() {
      const me = this;
      me.loadingDetailArea = true;
      if (me.abortControllerDetail) {
        me.abortControllerDetail.abort(); // Cancela la petición anterior
      }

      me.abortControllerDetail = new AbortController();
      const signal = me.abortController.signal;
      try {
        const { data } = await getAreaDetail(
          me.formData.area.id,
          {
            page: me.page,
          },
          signal
        );
        me.dataDetailArea = data;
      } catch (error) {
        console.log(error);
      } finally {
        me.loadingDetailArea = false;
      }
    },
    selectedArea(value) {
      const me = this;
      me.idPosition = null;
      me.dataDetailArea = null;
      me.formData.position = null;
      me.positions = [];
      me.formData.area = value;
      me.loadPositions();
    },
    searchPosition(value) {
      const me = this;
      me.search = value;
      me.loadPositions();
    },
    selectedPosition(value) {
      const me = this;
      me.formData.position = value;
      me.title = `${me.formData.area.name} - ${me.formData.position.name}`;
      me.idPosition = value.id;
      me.loadDetailArea();
    },
    loadRowsPag(page) {
      const me = this;
      me.page = page;
      me.loadDetailArea();
    },
  },
  mounted() {
    const me = this;
    me.loadAreas();
  },
};
</script>

<style lang="css">
.button-filter-matriz {
  border: 1px solid #5d5fef;
  border-radius: 20px;
  color: #5d5fef;
  font-size: 18px;
  background-color: white;
  padding: 4px 16px 4px 16px;
}
</style>
