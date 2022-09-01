<template>
  <div class="modal-form">
    <b-modal :id="id" :size="size" hide-footer centered>
      <div class="col-12 d-flex flex-column align-items-center">
        <div class="title-modal font-weight-bold">{{ title }}</div>
        <slot></slot>
        <div class="mt-4 d-flex">
          <SaveModal :disabled="disabled" @click:emit="$emit('guardar')">
            Guardar cambios
          </SaveModal>
          <CancelModal @click:emit="$emit('cancelar')">
            Cancelar
          </CancelModal>
        </div>
      </div>
    </b-modal>
  </div>
</template>
<script>
import SaveModal from "@/components/core/button/save-modal.vue";
import CancelModal from "@/components/core/button/cancel-modal.vue";
export default {
  name: "form-modal",
  components: { SaveModal, CancelModal },
  props: {
    loading: {
      default: false,
      type: Boolean,
    },
    id: {
      default: "",
      type: String,
    },
    title: {
      default: "",
      type: String,
    },
    size: {
      default: "",
      type: String,
    },
    disabled: {
      default: false,
      type: Boolean,
    },
  },
  emits: ["guardar", "cancelar"],
  data() {
    return {};
  },
  beforeMount() {},
  methods: {},
};
</script>
<style lang="scss">
.title-modal {
  font-weight: 700 !important;
  font-size: 26px !important;
  line-height: 36px !important;

  text-align: center !important;
  letter-spacing: -0.02em !important;

  color: #263238 !important;

  flex: none !important;
  order: 0 !important;
  align-self: stretch !important;
  flex-grow: 0 !important;
}

.modal-header .close {
  font-weight: 500;
  font-size: 32px;
  text-transform: uppercase;
  color: blue;
}
</style>