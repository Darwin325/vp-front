<template>
  <b-modal
    id="modal-confirm-upload-file"
    hide-footer
    centered
    :noCloseOnBackdrop="loading"
    :noCloseOnEsc="loading"
    :hideHeaderClose="loading"
  >
    <div class="col-12 d-flex flex-column align-items-center modalsTables">
      <p class="text-center mb-5">
        <strong
          >Adjuntar Autorización Firmada</strong
        >
      </p>

      <div>
        <UploadFilePdf
          label="Adjuntar formato con firma"
          id="file-pdf-autorizacion"
          @uploadFile="(value) => uploadFile(value)"
        />
      </div>

      <div
        class="w-100 mt-5 d-flex align-content-center justify-content-center"
      >
        <button
          class="button-primary"
          style="color: white !important"
          :disabled="loading"
          @click.prevent="$bvModal.hide('modal-confirm-upload-file')"
        >
          Confirmar
        </button>
      </div>
    </div>
  </b-modal>
</template>

<script>
import UploadFilePdf from "../UploadFilePdf.vue";
export default {
  props: {
    loading: {
      type: Boolean,
      default: false,
    },
  },
  components: {
    UploadFilePdf,
  },
  methods: {
    uploadFile(data) {
      // const me = this;
      console.log(data)
    },
  }
};
</script>
