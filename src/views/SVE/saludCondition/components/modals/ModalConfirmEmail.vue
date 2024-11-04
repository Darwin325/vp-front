<template>
  <b-modal
    id="modal-confirm-email"
    hide-footer
    centered
    :noCloseOnBackdrop="loading"
    :noCloseOnEsc="loading"
    :hideHeaderClose="loading"
  >
    <div class="col-12 d-flex flex-column align-items-center modalsTables">
      <img
        class="centerImg1 mb-5"
        src="@/assets/images/icons/alert-line.svg"
        width="20%"
      />
      <p>
        Hola, para nosotros es importante tener tu confirmación para registrar
        la encuesta de sintomatología hecha por el profesional de salud
        ocupacional “Nombre de doctorx”.
      </p>
      <p><strong>Lea con atención antes de aceptar la confirmación:</strong></p>
      <p>
        Declaro que he sido informado y he comprendido satisfactoriamente la
        naturaleza y propósito de esta encuesta, que me han aclarado todas las
        dudas y sé que mi participación es voluntaria, por lo anterior, doy mi
        consentimiento para que la información de la misma sea utilizada para
        los análisis requeridos dentro de este programa de Ergonomía y Vida
        Cotidiana
      </p>

      <div
        class="w-100 mt-4 d-flex align-content-center justify-content-center"
      >
        <button
          class="button-primary"
          style="color: white !important"
          :disabled="loading"
          @click.prevent="$bvModal.hide('modal-confirm-email')"
        >
          Acepto
        </button>
      </div>
    </div>
  </b-modal>
</template>

<script>
export default {
  props: {
    loading: {
      type: Boolean,
      default: false,
    },
  },
};
</script>
