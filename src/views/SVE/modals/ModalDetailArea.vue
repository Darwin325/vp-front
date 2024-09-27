<template>
  <b-modal
    id="modal-detail-area"
    style="width: min-content; padding: 10px"
    hide-footer
    centered
    @hidden="resetModal"
    :noCloseOnBackdrop="false"
    :noCloseOnEsc="false"
    :hideHeaderClose="false"
    size="lg"
  >
    <div>
      <div class="d-flex">
        <h1 class="title-modal-area mr-5">
          <img class="mr-2" src="@/assets/images/icons/record-circle-line.png" alt="" />
          <strong>Nombre area</strong>
        </h1>
        <div class="content-person-detail">
          <div class="content-person-detail-title">Personas expuestas</div>
          <div class="content-person-detail-value">21</div>
        </div>
      </div>
      <b-overlay :show="isLoading" rounded="sm">
        <template #overlay>
          <OverlayButton clase="overlay-md"> </OverlayButton>
        </template>
        <div class="mt-5">
          <table class="table">
            <thead>
              <tr>
                <th>Nombre / C.C</th>
                <th>Cargo</th>
                <th>Condición</th>
                <th>Diagnóstico</th>
                <th>GES</th>
                <th>Diagnóstico GES</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Silvana Altamar</td>
                <td>xxxxxx</td>
                <td>xxxxxx</td>
                <td>xxxxxx</td>
                <td>xxxxxx</td>
                <td>xxxxxx</td>
              </tr>
            </tbody>
          </table>
          <div class="mt-4 d-flex justify-content-center">
            <button
              class="button_primary"
              @click.prevent="$bvModal.hide('modal-detail-area')"
            >
              Entendido
            </button>
          </div>
        </div>
      </b-overlay>
    </div>
  </b-modal>
</template>

<script>
import { getKinney } from "@/services/health-tracker/matrizIper/service";
import OverlayButton from "@/components/core/overlay/overlay-button.vue";

export default {
  components: { OverlayButton },
  props: {
    titleModal: {
      type: String,
      default: "",
    }
  },
  data() {
    return {
      isLoading: false,
      data: null,
      isOpen: false,
    };
  },
  methods: {
    async loadKinney() {
      const me = this;
      me.isLoading = true;
      try {
        const { data } = await getKinney();
        me.data = data;
      } catch (error) {
        console.log(error);
      } finally {
        me.isLoading = false;
      }
    },
    resetModal() {
      const me = this;
      me.formData = {
        name: "",
      };
    },
  },
  mounted() {
    // const me = this;
    // me.loadKinney();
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
.title-modal-area {
  font-size: 18px;
}
.content-person-detail {
  border: 1px solid #8DEAFF;
  border-radius: 8px;
  padding: 8px;
  display: flex;
  flex-direction: column;
  height: 60px;
  justify-content: center;
  align-items: center;
}
.content-person-detail .content-person-detail-title {
  background-color: #004BD1;
  color: white;
  border-radius: 4px;
  padding: 3px;
  font-size: 12px;
}
.content-person-detail .content-person-detail-value {
  font-size: 18px;
  font-weight: 700;
  color: #004BD1;
}
</style>
