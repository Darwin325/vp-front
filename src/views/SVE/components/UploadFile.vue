<template>
  <div>
    <div  class="d-flex justify-content-center align-items-center mb-5"  v-if="isBusy">
      <b-spinner variant="success" style="width: 3rem; height: 3rem;" />
      <span class="ml-3">Subiendo archivo {{ fileName }}</span>
    </div>
    <div v-else>
      <form
        id="file-upload-form"
        class="uploader"
        @dragover.prevent
        @drop="handleDrop"
      >
        <input
          id="employee"
          type="file"
          @change="filesSelected"
          accept=".xlsx"
        />
        <label for="employee" id="file-drag" class="pointer upload-employee">
          <div>
            <img src="@/assets/images/icons/upload-cloud-2-line.svg" />
          </div>
          <p v-if="fileName === ''">
            Arrastra aquí el archivo xlsx lista de empleados
          </p>
          <p v-else>{{ fileName }}</p>
          <button id="employee-btn" @click.prevent="openFileExplorer">
            Subir archivo
          </button>
        </label>
      </form>
    </div>
  </div>
</template>

<script>
import { uploadEmployees } from "@/services/health-tracker/ges/service";
export default {
  data() {
    return {
      fileName: "",
      file: null,
      isBusy: false,
    };
  },
  methods: {
    filesSelected(event) {
      event.preventDefault();
      const me = this;
      const file = document.querySelector("#employee");
      me.file = file.files[0];
      console.log(me.file);
      me.fileName = file.files[0].name;
      me.validateFile();
    },
    handleDrop(event) {
      const me = this;
      event.preventDefault();
      me.file = event.dataTransfer.files[0];
      console.log(me.file);
      me.fileName = me.file.name;
      me.validateFile();
    },
    openFileExplorer() {
      document.querySelector("#employee").click();
    },
    validateFile() {
      const me = this;
      if (
        me.file.type !==
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      ) {
        me.fileName = "";
        me.file = null;
        this.$bvToast.toast("El archivo debe ser .xlsx", {
          title: "Error al subir el archivo",
          autoHideDelay: 3000,
          appendToast: true,
          variant: "danger",
          solid: true,
        });
        return false;
      }
      me.uploadFile();
    },
    async uploadFile() {
      const me = this;
      me.isBusy = true;
      try {
        const formData = new FormData();
        formData.append("file", me.file);
        const res = await uploadEmployees(formData);
        console.log(res);
      } catch (error) {
        console.log(error);
      } finally {
        me.isBusy = false;
        me.fileName = "";
        me.file = null;
      }
    },
  },
};
</script>

<style lang="scss">
.upload-employee {
  display: flex !important;
  justify-content: space-between !important;
  gap: 10px !important;
  align-items: center !important;
  padding: 8px !important;
  margin-bottom: 30px;
  border-radius: 8px;
  position: relative;
  z-index: 999;
}
.upload-employee p {
  font-size: 12px !important;
  margin-bottom: 0 !important;
  text-align: left !important;
  color: #263238 !important;
}
.upload-employee img {
  width: 32px !important;
  height: 32px !important;
}
.upload-employee button {
  display: flex;
  align-items: center;
  background-color: #5d5fef;
  height: 32px;
  border-radius: 4px;
  font-size: 16px;
  border: none;
  color: white;
  padding: 6px 12px;
  width: 220px;
  justify-content: center;
}
</style>
