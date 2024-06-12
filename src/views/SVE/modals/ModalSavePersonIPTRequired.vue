<template>
  <b-modal
    id="modal-save-person-ipt-required"
    style="width: min-content"
    hide-footer
    centered
    :noCloseOnBackdrop="false"
    :noCloseOnEsc="false"
    :hideHeaderClose="false"
    size="lg"
  >
    <div class="content-header-modal-person">
      <h1>
        ¿Deseas guardar las siguientes personas para realizarles inspección de
        puesto de trabajo?
      </h1>
    </div>
    <div class="content-body-modal-person mt-5 mb-5">
      <b-table :items="selected" :fields="fields" class="table-person-ipt-required">
        <template #cell(name)="row">
          {{ row.item.name }}<br />
          <b>c.c. {{ row.item.cc }}</b>
        </template>
      </b-table>
    </div>
    <div class="text-center">
      <button class="button-primary" @click.prevent="saveSelected">
        <span
          >Guardar
          <img class="pl-1 mb-1" src="@/assets/images/icons/save-white.svg" />
        </span>
      </button>
    </div>
  </b-modal>
</template>

<script>
export default {
  props: {
    selected: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      fields: [
        {
          key: "charge",
          label: "Cargo",
        },
        {
          key: "name",
          label: "Nombre / C.C",
        },
        {
          key: "area",
          label: "Área",
        },
        {
          key: "health_condition",
          label: "Condición de salud",
        },
      ],
    };
  },
  methods: {
    saveSelected() {
      const me = this;
      me.$bvModal.hide("modal-save-person-ipt-required");
    },
  },
};
</script>

<style lang="css">
.content-header-modal-person {
  text-align: center;
}
.content-header-modal-person h1 {
  font-family: Ubuntu;
  font-size: 18px !important;
  font-weight: 700 !important;
  line-height: 24px;
  text-align: center;
  color: #455a64;
  text-transform: none !important;
}

.table-person-ipt-required {
  box-shadow: 0 0 4px 2px transparent !important;
  border-radius: 0 !important;
}
</style>
