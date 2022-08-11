
import { Pie } from "vue-chartjs";

export default {
    extends: Pie,
    props: ['data','labels','color'],
    mounted() {
        this.renderChart(
            {
            hoverBorderWidth: 10,
            labels: this.labels,
              datasets: [
                  {
                  backgroundColor: this.color,
                  data: this.data
                  }
              ]
          },
          {
            hoverBorderWidth: 150,
            legend: {
                display: false
            }
          },
        )
    }
};