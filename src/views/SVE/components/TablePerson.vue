<template>
  <div>
    <b-table
      :items="dataTable.rows"
      :fields="dataTable.fields"
      :busy="loading"
      select-mode="single"
      selectable
      hover
      class="col-12 mt-2 table-views"
      show-empty
    >
      <template #empty>
        <div class="text-center my-2">
          <h2>Sin datos para mostrar</h2>
        </div>
      </template>
      <template #cell(type)="row">
        <span
          class="status"
          :style="
            'color:' +
            row.item.type.textcolor +
            ';padding: 10px;border-radius: 8px;border: 1px solid ' +
            row.item.type.color
          "
        >
          <img
            v-if="row.item.type.icon"
            class="centerImg1 mr-1"
            :src="require('@/assets/images/icons/' + row.item.type.icon)"
            width="20px"
          />

          {{ row.item.type.text }}
        </span>
      </template>
      <!-- VerRegistro -->
      <template #cell(view)="row">
        <div class="d-flex justify-content-center">
          <button
          class="button-table-employee"
          @click.prevent="findItem(row.item.type.id)"
        >
          <img
            class="centerImg1 resaltar"
            :src="require('@/assets/images/icons/eye-line.svg')"
          />
        </button>

        <button
          class="button-table-employee"
          @click.prevent="() => $emit('editGes', row.item.type.id)"
        >
          <span class="icon-pencil centerImg1 resaltar"> </span>
        </button>

        <button
          class="button-table-employee"
          @click.prevent="
            () => $emit('deleteItem', row.item.type.id, row.item.name)
          "
        >
          <img
            class="centerImg1 resaltar icondelete"
            :src="require('@/assets/images/icons/delete-bin-2-line.svg')"
          />
        </button>
        </div>
      </template>
      <template #cell(view3)>
        <span style="cursor: pointer">
          <img
            class="centerImg1 mr-1"
            :src="require('@/assets/images/icons/ht_icon_eye.svg')"
            @click.prevent="() => $emit('onRowSelected', row - selected)"
          />
        </span>
      </template>
      <template #table-busy>
        <div class="text-center my-2 mb-3">
          <overlay-button></overlay-button>
        </div>
      </template>
    </b-table>

    <div class="col-12 cont-pagination my-5 d-flex justify-content-center">
      <Pagination
        v-if="!loading"
        :data="tableGES"
        :limit="15"
        @pagination-change-page="loadRowsPag"
      ></Pagination>
    </div>
  </div>
</template>

<script>
import Pagination from "laravel-vue-pagination";
import OverlayButton from "@/components/core/overlay/overlay-button.vue";
import { mapState } from "vuex";

export default {
  components: {
    Pagination,
    OverlayButton,
  },
  props: {
    dataTable: {
      type: Object,
      default: () => {
        return {};
      },
    },
    loading: {
      type: Boolean,
      default: () => {
        return false;
      },
    },
  },
  computed: {
    ...mapState("modSVE", ["tableGES"]),
  },
  methods: {
    loadRowsPag(page) {
      const me = this;
      me.$emit("loadRowsPag", page);
    },
    findItem(id) {
      const me = this;
      me.$router.push({ name: "detailSve", params: { id: id } });
    },
  },
};
</script>

<style lang="scss">
.button-table-employee {
  border: none;
  background-color: white;
}
.icon-pencil {
  // color: #ddaf19;
}
</style>
