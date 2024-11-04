<template>
  <b-modal
    id="modal-request-confirm-email"
    hide-footer
    centered
    :noCloseOnBackdrop="loading"
    :noCloseOnEsc="loading"
    :hideHeaderClose="loading"
  >
    <div class="col-12 d-flex flex-column align-items-center modalsTables" style="position: relative; z-index: 1;">
      <img
        class="centerImg1 mb-5"
        src="@/assets/images/icons/alert-line.svg"
        width="20%"
      />
      <p>
        Solicitar confirmación del paciente al correo
      </p>

      <div class="row mt-5 mb-5 w-100">
        <div class="col-md-12">
          <Input
            label="Email"
            name="email"
            type="email"
            :required="true"
            :value="formData.email"
            @input="(event) => (formData.email = event.target.value)"
          />
        </div>
      </div>

      <div
        class="w-100 mt-4 d-flex align-content-center justify-content-center"
      >
        <button
          class="button-primary"
          style="color: white !important"
          :disabled="loading || !formData.email"
          @click.prevent="$bvModal.hide('modal-request-confirm-email')"
        >
          Enviar confirmación
        </button>
      </div>
    </div>
  </b-modal>
</template>

<script>
import useInputs from "@/components/general/Inputs";
const { Input } = useInputs();
export default {
  props: {
    loading: {
      type: Boolean,
      default: false,
    },
    employee: {
      type: Object,
      default: null,
    }
  },
  components: {
    Input,
  },
  watch: {
    employee() {
      const me = this;
      me.formData.email = me.employee?.email;
    },
  },
  data() {
    return {
      formData: {
        email: "",
      },
    };
  },
  mounted() {
    const me = this;
    me.formData.email = me.employee?.email;
  }
};
</script>
