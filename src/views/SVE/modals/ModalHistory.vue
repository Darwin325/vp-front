<template>
  <b-modal
    id="modal-history-activity"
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
      <h1 class="title-modal-kinney">
        Historial de modificaciones realizadas de la actividad
      </h1>
      <b-overlay :show="isLoading" rounded="sm">
        <template #overlay>
          <OverlayButton clase="overlay-md"> </OverlayButton>
        </template>
        <div class="mt-5">
          <table class="table">
            <thead>
              <tr>
                <th>Nombre / perfil</th>
                <th>Tipo</th>
                <th>Actividad</th>
                <th>Fecha y hora</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Silvana Altamar / Nombre cargo</td>
                <td>Registro de matriz</td>
                <td>xxxxxx</td>
                <td>09/06/2021 - 4:00 p.m.</td>
                <td>
                  <div
                    class="w-100 d-flex justify-content-between"
                    @click.prevent="isOpen = !isOpen"
                    style="cursor: pointer"
                  >
                    <div>
                      <img
                        v-if="isOpen"
                        src="@/assets/images/icons/icon-matriz-iper/icon-left-3.png"
                        alt=""
                      />
                      <img
                        v-else
                        src="@/assets/images/icons/icon-matriz-iper/icon-left-2.png"
                        alt=""
                      />
                    </div>
                  </div>
                </td>
              </tr>
              <tr v-if="isOpen">
                <td colspan="5" style="padding: 0 !important;">
                  <table class="table table-detail">
                    <thead>
                      <tr>
                        <th>Sección</th>
                        <th>Estado anterior</th>
                        <th>Estado modificado</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>xxxxxx</td>
                        <td>xxxxxx</td>
                        <td>xxxxxx</td>
                      </tr>
                    </tbody>
                  </table>
                </td>
              </tr>
            </tbody>
          </table>
          <div class="mt-4 d-flex justify-content-center">
            <button
              class="button_primary"
              @click.prevent="$bvModal.hide('modal-history-activity')"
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
.title-modal-kinney {
  font-size: 18px;
}
.content-formula {
  background-color: #f6ffed;
  padding: 8px;
  border-radius: 8px;
  font-size: 18px;
  font-weight: 700;
}
.table-detail {
  box-shadow: 0 0 0 0 !important;
}
.table-detail thead tr th {
  background: #CFD8DC !important;
  border-radius: 0px !important;
}
</style>
