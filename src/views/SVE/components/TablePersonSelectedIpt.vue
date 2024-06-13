<template>
  <div>
    <b-table
      :items="selected"
      :fields="fields"
      class="table-person-selected-ipt"
    >
      <template #cell(name)="row">
        {{ row.item.name }}<br />
        <b>c.c. {{ row.item.cc }}</b>
      </template>
      <template #cell(action)="row">
        <button class="button-primary w-100" @click.prevent="formIPT(row.item)">
          <span>Diligenciar IPT </span>
        </button>
      </template>
    </b-table>
  </div>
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
        {
          key: "categorization",
          label: "Categorización",
        },
        {
          key: "action",
          label: "Registro de IPT",
        },
      ],
    };
  },
  methods: {
    formIPT(item) {
      console.log(item);
    },
  },
};
</script>

<style lang="scss" scoped>
.table-person-selected-ipt {
  box-shadow: 0 0 4px 2px transparent !important;
  border-radius: 0 !important;
}
</style>
