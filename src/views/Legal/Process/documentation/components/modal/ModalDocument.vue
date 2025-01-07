<template>
  <b-modal
    id="modal-download-file"
    style="width: min-content; padding: 10px"
    hide-footer
    centered
    @hidden="resetModal"
    :noCloseOnBackdrop="isBusy"
    :noCloseOnEsc="isBusy"
    :hideHeaderClose="isBusy"
    title="Subir Documentos"
  >
      <div class="mt-5">
        <div class="row mb-5">
          <div class="col-12">
            <UploadFile
              title="Arrastra aquí el archivo de anexos y pruebas"
              @uploadFile="uploadFile"
              :id="'file-document-litigio-1'"
            />
          </div>
        </div>
        <div class="row align-content-center justify-content-center">
          <div>
            <button
              :disabled="isBusy"
              class="button_primary mr-4"
              @click.prevent="saveDocument()"
            >
              <span>Subir archivos</span>
              <b-spinner v-if="isBusy" />
            </button>
          </div>
          <button
            class="button-secundary"
            :disabled="isBusy"
            @click.prevent="$bvModal.hide('modal-download-file')"
          >
            <span>Cancelar</span>
          </button>
        </div>
      </div>
  </b-modal>
</template>

<script>
// import processSevices from "@/services/legal/service.js";
import useInputs from "@/components/general/Inputs";
const { Input } = useInputs();
import UploadFile from "../UploadFile.vue";

export default {
  components: {
    Input,
    UploadFile,
  },
  props: {},
  data() {
    return {
      formData: {
        name: "",
      },
      isBusy: false,
    };
  },
  methods: {
    async saveDocument() {
      const me = this;
      me.isBusy = true;
      try {
        me.$bvModal.hide("modal-download-file");
        me.$bvModal.show("modal-success");
        me.$emit("onSaveActivity");
      } catch (error) {
        me.$bvModal.show("modal-fail");
      } finally {
        me.isBusy = false;
      }
    },
    resetModal() {
      const me = this;
      me.formData = {
        name: "",
      };
    },
    uploadFile() {},
  },
};
</script>
<style lang="scss">
.button_primary {
  display: flex;
  align-items: center;
  background-color: #5d5fef;
  height: 40px;
  border-radius: 8px;
  font-size: 18px;
  gap: 10px;
  border: none;
  color: white;
  padding: 15px;
}
.modal-title {
  font-size: 22px !important;
}
</style>
