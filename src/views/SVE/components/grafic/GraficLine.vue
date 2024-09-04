<template>
  <apexchart
    type="line"
    height="350"
    :options="options"
    :series="series2"
  ></apexchart>
</template>

<script>
export default {
  props: {
    series: {
      type: Array,
      default: () => [],
    },
    categories: {
      type: Array,
      default: () => [],
    },
    title: {
      type: String,
      default: "",
    }
  },
  data() {
    return {
      options: {
        chart: {
          type: "line",
          height: 350,
          width: '100%',
          toolbar: {
            show: false,
          },
        },
        stroke: {
          width: [0, 4],
        },
        title: {
          text: "",
        },
        dataLabels: {
          enabled: true,
          enabledOnSeries: [1],
        },
        labels: [
          "01 Jan 2001",
          "02 Jan 2001",
          "03 Jan 2001",
          "04 Jan 2001",
          "05 Jan 2001",
          "06 Jan 2001",
          "07 Jan 2001",
          "08 Jan 2001",
          "09 Jan 2001",
          "10 Jan 2001",
          "11 Jan 2001",
          "12 Jan 2001",
        ],
        yaxis: [
          {
            title: {
              text: "Personas",
            },
          },
          {
            opposite: true,
            title: {
              text: "Enfermedad laboral",
            },
          },
        ],
      },
      series2: [],
    };
  },
  created() {
    const me = this;
    me.options.title.text = me.title;
    me.series2 = me.series;
  }
};
</script>

<style lang="scss" scoped></style>
