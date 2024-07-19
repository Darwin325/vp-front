import { defineComponent } from "vue";
import OverlayButton from "@/components/core/overlay/overlay-button.vue";

export default defineComponent({
  name: "DataTable",
  props: {
    id: Number,
  },
  components: {
    OverlayButton,
  },
  data: () => ({
    processing: false,
  }),
  computed: {
    fields() {
      return [
        {
          label: "Diagnóstico",
          key: "diagnostic",
        },
        {
          label: "Tipo de enfermedad",
          key: "type",
        },
        {
          label: "Calificaciones",
          key: "rating",
        },
        {
          label: "Última calificación",
          key: "last_rating",
        },
        {
          label: "APT",
          key: "apt",
        },
        {
          label: "PCL",
          key: "pcl",
        },
        {
          label: "",
          key: "options",
        },
      ];
    },
    columns() {
      return [
        {
          id: 1,
          diagnostic: "Infecciones localizadas debida a salmonella",
          type: "Común",
          rating: "3",
          last_rating: "2024-01-01",
          apt: "Si",
          pcl: "No",
        },
        {
          id: 2,
          diagnostic: "Infecciones localizadas debida a salmonella",
          type: "Común",
          rating: "3",
          last_rating: "2024-01-01",
          apt: "Si",
          pcl: "No",
        },
        {
          id: 3,
          diagnostic: "Infecciones localizadas debida a salmonella",
          type: "Común",
          rating: "3",
          last_rating: "2024-01-01",
          apt: "Si",
          pcl: "No",
        },
      ];
    },
  },
  watch: {
    id() {
      this.getData();
    },
  },
  beforeMount() {
    this.getData();
  },
  methods: {
    getData() {
      if (this.id < 1) return;
      this.processing = true;
      setTimeout(() => {
        this.processing = false;
      }, 3000);
    },
    findItem() {
      console.log("find");
    },
    editItem() {
      console.log("edi");
    },
    deleteItem() {
      console.log("delete");
    },
    changePage(page = 1) {
      if (page < 1) return;
      alert(page);
    },
  },
});
