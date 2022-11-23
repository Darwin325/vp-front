<template>
  <div class="icons-admin">
    <button v-b-tooltip.hover.top="'Historial Modificaciones'" @click="goHistory(row.id)"><img src="@/assets/images/icons/history-gray.svg"
        alt="Historial Modificaciones" /></button>
    <button v-b-tooltip.hover.top="'Evaluar'" @click="goEvaluate(row.id)"><img
        src="@/assets/images/icons/icon-document.svg" alt="Evaluar" /></button>
    <button v-b-tooltip.hover.top="'Descargar Reporte'"><img src="@/assets/images/icons/icon-pdf.svg"
        alt="Descargar Reporte" /></button>
    <button @click="goEdit(row.id)">
      <p><img src="@/assets/images/icons/icon-edit.svg" class="mr-1" /> Editar</p>
    </button>
  </div>
</template>

<script>
export default {
  name: "ActionsLegal",
  props: ['row'],
  methods: {
    goEdit(id) {
      this.$router.push(`/legal/process/${id}`)
    },
    goEvaluate(id) {
      this.$router.push(`/legal/process/evaluate/${id}`)
    },
    goHistory(id) {
      this.$router.push(`/legal/process/history/${id}`)
    }
  },
};
</script>

<style lang="scss" scoped>
button {
  background-color: transparent;
  border: none;
}

p {
  font-family: 'Ubuntu';
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 20px;
  display: flex;
  align-items: center;
  color: #78909C;
  margin-bottom: 0;
}

.icons-admin {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 100%;

  &>img:not(:first-child) {
    margin-left: 12px;
  }

  &>p:not(:first-child) {
    margin-left: 12px;
  }
}
</style>