<template>
  <div class="card-document">
    <div class="d-flex justify-content-end">
      <b-dropdown
        size="lg"
        variant="link"
        toggle-class="text-decoration-none"
        no-caret
      >
        <template #button-content>
          <img src="@/assets/images/icons/icon-point.svg" alt="" />
        </template>
        <b-dropdown-item @click="viewDocument">Ver</b-dropdown-item>
        <b-dropdown-item @click="downloadDocument">Descargar</b-dropdown-item>
        <b-dropdown-item @click="deleteDocument">Eliminar</b-dropdown-item>
      </b-dropdown>
    </div>
    <div class="d-flex justify-content-center flex-column align-items-center">
      <div>
        <img src="@/assets/images/icons/icon-list-document.svg" alt="" />
      </div>
      <div class="mt-2">Nombre.pdf</div>
    </div>
  </div>
</template>

<script>
export default {
  methods: {
    viewDocument() {},
    downloadDocument() {},
    deleteDocument() {},
  }
};
</script>

<style lang="scss" scoped>
.card-document {
  border: 1px solid #828789;
  border-radius: 4px;
  padding: 10px;
  width: 180px;
  height: 140px;
}
</style>
