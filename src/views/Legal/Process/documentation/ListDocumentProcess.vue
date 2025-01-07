<template>
  <div class="d-flex">
    <MainBarMenuV2 />
    <div class="layout-content container-fluid">
      <HeadingUser />
      <div class="col-12 my-5">
        <Breadcrumb :items="breadcrumb" />
        <div class="d-flex justify-content-between align-items-center">
          <Typography text="Anexos y pruebas" variant="h1" class="m-0" />
        </div>
        <Typography
          text="Sube los archivos del litigio en un solo lugar."
          variant="body"
          class="m-0 pt-2 mt-2"
        />
        <div class="my-4">
          <div>
            <button
              class="button-primary"
              style="color: white !important"
              @click.prevent="showModalDownloadFile"
            >
              Cargar documentos
            </button>
          </div>
            <div class="d-flex flex-wrap gap-2 mt-5">
              <CardDocument />
            </div>
        </div>
      </div>
    </div>
    <ModalDocument :processId="processId" :documentType="documentType" />
  </div>
</template>

<script>
// import processSevices from "@/services/legal/service.js";
//Components
import MainBarMenuV2 from "@/components/layouts/MainBarMenuV2.vue";
import HeadingUser from "@/components/user/HeadingUser.vue";
import Typography from "@/components/general/Typography";
import Breadcrumb from "@/components/general/Breadcrumb";
import OverlayButton from "@/components/core/overlay/overlay-button.vue";
import CardDocument from "./components/CardDocument.vue";
import ModalDocument from "./components/modal/ModalDocument.vue";
export default {
  components: {
    MainBarMenuV2,
    HeadingUser,
    Typography,
    Breadcrumb,
    OverlayButton,
    CardDocument,
    ModalDocument,
  },
  data() {
    const me = this;
    return {
      breadcrumb: [
        {
          name: "Repositorio de documentación",
          active: false,
          link: `/legal/documentation/${me.$route.params.id}`,
        },
        { name: "Anexos y pruebas", active: true, link: "" },
      ],
    };
  },
  computed: {
    processId() {
      return parseInt(this.$route.params.id || "0");
    },
    documentType() {
      return parseInt(this.$route.params.type || "0");
    },
  },
  methods: {
    showModalDownloadFile() {
      this.$bvModal.show("modal-download-file");
    },
  },
};
</script>

<style lang="css" scoped>
.gap-2 {
  gap: 1.5rem;
}
</style>
