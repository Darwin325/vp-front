import { defineComponent } from "vue";

// Components
import MainBarMenuV2 from "@/components/layouts/MainBarMenuV2.vue";
import HeadingUser from "@/components/user/HeadingUser.vue";
import Typography from "@/components/general/Typography";
import BarChart from "@/components/charts/BarChart.js";

export default defineComponent({
  components: {
    MainBarMenuV2,
    HeadingUser,
    Typography,
    BarChart,
  },
  methods: {
    redirect() {
      alert("Redirigiendo");
    },
  },
  data() {
    return {
      labels: [
        "Contrato realidad",
        "Solidaridad",
        "Derechos pensionales",
        "Reconocimiento de régimen anterior",
        "Nulidad de transacción",
        "Reconocimiento de cláusulas convencionales o pacto",
        "Protección especial por fuero",
        "Acoso Laboral",
        "Culpa Patronal",
        "Sanción Moratoria",
        "Reintegro",
        "Acreencias laborales insolutas",
        "Reinstalación",
      ],
      litigios: [
        { name: "Procurement", value: 139 },
        { name: "Logística", value: 139 },
        { name: "Pensiones", value: 139 },
        { name: "Security", value: 139 },
        { name: "Finanzas", value: 139 },
        { name: "Solutions", value: 139 },
      ],
      juzgados: [
        { name: "Nombre Juzgado 001 de medellin municipal", fav: 139, con: 150 },
        { name: "Nombre Juzgado 002 de medellin municipal", fav: 139, con: 150 },
        { name: "Nombre Juzgado 003 de medellin municipal", fav: 139, con: 150 },
        { name: "Nombre Juzgado 004 de medellin municipal", fav: 139, con: 150 },
        { name: "Nombre Juzgado 005 de medellin municipal", fav: 139, con: 150 },
      ],
      sindicato: [
        { name: "SINALTRAINBEC", fav: 139, con: 150 },
        { name: "SINALTRACERVCOL", fav: 139, con: 150 },
        { name: "SINALTRACEBA", fav: 139, con: 150 },
        { name: "SINALTRACEBA", fav: 139, con: 150 },
        { name: "ASOINDUCERNA", fav: 139, con: 150 },
      ],
      chartData: {
        barchart: {
          labels: Object.keys(Array.from({ length: 13 })).map((v) =>
            parseInt(v) + 1 < 10 ? "0" + (parseInt(v) + 1) : parseInt(v) + 1
          ),
          datasets: [
            {
              label: "A favor",
              data: [40, 20, 12],
              backgroundColor: "#2EBFCA",
              stack: "Stack 0",
            },
            {
              label: "En Contra",
              data: [40, 20, 12],
              backgroundColor: "#DA1414",
              stack: "Stack 0",
              borderRadius: 50,
            },
          ],
        },
      },
      chartOptions: {
        barchart: {
          responsive: true,
          maintainAspectRatio: false,
        },
      },
    };
  },
});
