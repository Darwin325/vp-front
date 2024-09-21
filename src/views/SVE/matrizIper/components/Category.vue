<template>
  <div class="category-area" @click.prevent="isOpen = !isOpen">
    <span>Categoría</span>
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
</template>

<script>
export default {
  data() {
    return {
      listCategories: [
        {
          id: 1,
          name: "Sin calificación",
          img: require("@/assets/images/icons/icon-matriz-iper/sin-calification.png"),
        },
        {
          id: 2,
          name: "Riesgo muy alto",
          img: require("@/assets/images/icons/icon-matriz-iper/risk-muy-alto.png"),
        },
        {
          id: 3,
          name: "Riesgo alto",
          img: require("@/assets/images/icons/icon-matriz-iper/risk-alto.png"),
        },
        {
          id: 4,
          name: "Riesgo Sustancial",
          img: require("@/assets/images/icons/icon-matriz-iper/risk-sustancial.png"),
        },
        {
          id: 5,
          name: "Riesgo posible",
          img: require("@/assets/images/icons/icon-matriz-iper/risk-posible.png"),
        },
        {
          id: 6,
          name: "Riesgo leve",
          img: require("@/assets/images/icons/icon-matriz-iper/risk-leve.png"),
        },
      ],
      isOpen: false,
    };
  },
};
</script>

<style lang="scss" scoped>
.category-area {
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
}
.category-area span {
  background-color: #ececff;
  padding: 4px;
  width: 100%;
  color: #263238;
  font-size: 16px;
  font-weight: 500;
}
</style>
