<template>
  <div>
    <div class="category-area">
      <div class="">
        <button class="btn-edit-activity" @click.prevent="$emit('editActivity', record)">
          <img src="@/assets/images/icons/edit.svg" alt="" />
        </button>
      </div>
      <div class="w-100 d-flex justify-content-between" @click.prevent="isOpen = !isOpen">
        <span>{{ record.name }}</span>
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
    </div>
    <div v-if="isOpen">
      <button class="btn-calification" @click.prevent="$emit('calification', record)">
        <img src="@/assets/images/icons/icon-matriz-iper/sin-calification.png" alt="" />
        <span class="ml-2">Sin Calificación</span>
      </button>
      <div class="mt-3">
        <div class="content-risks-activity mb-3">
          <span>Sin mitigación</span>
          <div class="risk-activity">
            <img class="mr-2" src="@/assets/images/icons/icon-matriz-iper/risk-alto.png" alt="">
            <span>Riesgo alto</span>
          </div>
        </div>
        <div class="content-risks-activity mt-3 mb-4">
          <span>Con mitigación</span>
          <div class="risk-activity">
            <img class="mr-2" src="@/assets/images/icons/icon-matriz-iper/risk-alto.png" alt="">
            <span>Riesgo alto</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    record: {
      type: Object,
      default: null,
    }
  },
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
  margin-bottom: 8px;
}
.category-area span {
  background-color: #ececff;
  padding: 4px;
  width: 100%;
  color: #263238;
  font-size: 16px;
  font-weight: 500;
  border-radius: 8px;
  padding-left: 8px;
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
}
.btn-calification {
  border: none;
  width: 85%;
  padding: 5px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.content-risks-activity span {
  font-size: 14px;
  color: #263238;
  font-weight: 600;
}
.risk-activity {
  background-color: #FFFBE6;
  width: 70%;
  padding: 5px;
  border-radius: 8px
}
.risk-activity span {
  font-weight: 500 !important;
  color: #E56401 !important;
}
.btn-edit-activity {
  border: none;
  background-color: #5d5fef;
  color: white;
  padding: 5px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 5px;
  img {
    width: 20px;
  }
}
</style>
