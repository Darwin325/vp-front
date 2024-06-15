<template>
  <div>
    <b-form-radio-group
      v-model="value"
      :options="options"
      :state="state"
      name="radio-validation"
      @change="inputChange(value)"
    >
      <b-form-invalid-feedback :state="state"
        >Campo requerido</b-form-invalid-feedback
      >
      <!-- <b-form-valid-feedback :state="state">Thank you</b-form-valid-feedback> -->
    </b-form-radio-group>
    <hr class="hr-form-ipt2" />
  </div>
</template>

<script>
export default {
  props: {
    options: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      value: null,
    };
  },
  computed: {
    state() {
      return Boolean(this.value);
    },
  },
  methods: {
    inputChange(value) {
      console.log("enrter", value);
    },
  },
};
</script>

<style lang="scss" scoped></style>
