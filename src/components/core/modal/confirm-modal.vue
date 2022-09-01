<template>
  <div class="modal-form">
    <b-modal :id="id" :size="size" hide-footer centered>
      <div class="col-12 d-flex flex-column align-items-center">
        <img
          class="img-warning-modal mb-4"
          src="@/assets/images/icons/warning_.svg"
          width="15%"
        />
        <div class="title-modal-confirm font-weight-bold">{{ title }}</div>
        <AlertGeneral :icon="iconAlert" :variant="variantAlert" :text="textAlert"></AlertGeneral>
        <slot></slot>
        <div class="mt-2 d-flex">
          <PreviusEditModal @click:emit="$emit('cancelar')">
            Seguir Editando
          </PreviusEditModal>
          <SaveModal @click:emit="$emit('guardar')">
            Guardar cambios
          </SaveModal>
        </div>
      </div>
    </b-modal>
  </div>
</template>
<script>
import SaveModal from "@/components/core/button/save-modal.vue";
import PreviusEditModal from "@/components/core/button/previus-edit-modal.vue";
import AlertGeneral from "@/components/core/alert/alert-general.vue";
export default {
  name: "confirm-modal",
  components: { SaveModal, PreviusEditModal, AlertGeneral },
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
    textAlert: {
      default: "",
      type: String,
    },
    variantAlert: {
      default: "",
      type: String,
    },
    iconAlert: {
      default: false,
      type: Boolean,
    },
    disabled: {
      default: false,
      type: Boolean,
    },
  },
  emits: ["click_guardar_emit", "click_cancelar_emit"],
  data() {
    return {};
  },
  beforeMount() {},
  methods: {},
};
</script>
<style lang="scss">
.title-modal-confirm {
  font-weight: 500;
  font-size: 21px;
  line-height: 24px;

  text-align: center;

  color: #263238 !important;
}

.modal-header .close {
  font-weight: 500;
  font-size: 32px;
  text-transform: uppercase;
  color: blue;
}

.img-warning-modal {
  width: auto;
  height: auto;
}

.img-alert-modal {
  width: 20px;
}

.text-alert-modal {
  font-family: "Ubuntu";
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 28px;

  color: #263238;
}
</style>