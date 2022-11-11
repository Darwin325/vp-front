<template>
  <div id="sve" class="d-flex">
    <MainBarMenuV2 />
    <div class="layout-content container-fluid px-0 bg-indicators">
      <HeadingUser class="bg-white"/>
      <div class="px-4">
        <div class="col-12 mx-0 my-5">
          <Typography text="Indicadores" variant="h1" class="pt-4" />
        </div>
        <div class="d-flex justify-content-between px-0 mx-0">
          <div class="card_indicator col-7">
            <Typography text="Resultados" variant="h2" class="p-1 border-bottom" />
            <div class="d-flex">
              <BarChart
              :chart-data="chartData.barchart"
              :options="chartOptions.barchart"
              cssClasses="chartLegal col-9"
              />
              <div class="col-3 border-left">
                <Typography v-for="(v, index) in labels" :key="index" :text="index+' - '+v" variant="label" color="#455A64" class="overflow-ellipsis truncate" :title="v"/>
              </div>
            </div>
          </div>
          <div class="card_indicator col-2 mt-0 ml-4">
            <Typography text="Litigios" variant="h2" class="p-1 border-bottom" />
            <div class="d-flex flex-column justify-content-around h-75">
              <Typography variant="labelBold" color="#B0BEC5">Área<span class="float-right">Cant.</span></Typography>
              <Typography v-for="(v, index) in litigios" :key="index" variant="label" color="#455A64">{{v.name}}<span class="float-right">{{v.value}}</span></Typography>
            </div>
          </div>
          <div class="card_indicator col-2 mt-0 ml-4 mr-5">
            <Typography text="Top Ciudades" variant="h2" class="p-1 border-bottom" />
            <div class="d-flex flex-column justify-content-around h-75">
              <Typography variant="labelBold" color="#B0BEC5">Ciudad<span class="float-right">Cant.</span></Typography>
              <Typography v-for="(v, index) in litigios" :key="index" variant="label" color="#455A64">{{v.name}}<span class="float-right">{{v.value}}</span></Typography>
            </div>
          </div>
        </div>
        <div class="d-flex justify-content-between px-0 mx-0 mt-5 mb-4">
          <div class="card_indicator col-4">
            <Typography text="Resultado por Estado" variant="h2" class="p-1 border-bottom" />
            <div>
              <Typography variant="label" class="mb-0">1a Instancia<span class="float-right orange">46% Favorable</span></Typography>
              <b-progress :value="50" :max="100" class="mb-4 color-orange"></b-progress>
            </div>
            <div>
              <Typography variant="label" class="mb-0">2a Instancia<span class="float-right purple">46% Favorable</span></Typography>
              <b-progress :value="50" :max="100" class="mb-4 color-purple"></b-progress>
            </div>
            <div>
              <Typography variant="label" class="mb-0">Casación<span class="float-right blue">46% Favorable</span></Typography>
              <b-progress :value="50" :max="100" class="mb-4 color-blue"></b-progress>
            </div>
          </div>
          <div class="card_indicator col-3 mt-0">
            <Typography text="Juzgados" variant="h2" class="p-1 border-bottom" />
            <div class="d-flex flex-column justify-content-around h-75">
              <Typography variant="labelBold" color="#B0BEC5">Nombre<span class="float-right">Fav|con</span></Typography>
              <div  v-for="(v, index) in juzgados" :key="index"  class="d-flex justify-content-between">
                <Typography variant="label" color="#455A64" class="truncate w-75" :title="v.name">{{v.name}}</Typography>
                <Typography variant="label" class="font-weight-bold"><span class="cyan">{{v.fav}}</span> | <span class="red">{{v.con}}</span></Typography>
              </div>
            </div>
          </div>
          <div class="card_indicator col-4 mt-0 mx-5">
            <Typography text="Sindicatos" variant="h2" class="p-1 border-bottom" />
            <div class="d-flex flex-column justify-content-around h-75">
              <div class="d-flex justify-content-between">
                <Typography variant="labelBold" color="#B0BEC5" class="w-25">Nombre</Typography>
                <Typography variant="labelBold" color="#B0BEC5">Total Procesos</Typography>
                <Typography variant="labelBold" color="#B0BEC5">Fav | Con</Typography>
              </div>
              <div class="d-flex justify-content-between" v-for="(v, index) in sindicato" :key="index">
                <Typography variant="label" color="#455A64" class="w-25">{{v.name}}</Typography>
                <Typography variant="label" color="#455A64">{{v.fav + v.con}}</Typography>
                <Typography variant="label" color="#455A64"><span class="cyan">{{v.fav}}</span> | <span class="red">{{v.con}}</span></Typography>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import useControllers from "@/controllers";
const { useScreenHooks } = useControllers();
const { useLegal } = useScreenHooks();
const { useIndicator } = useLegal();

export default useIndicator;
</script>

<style scope>
  .bg-indicators {
    background: #ECEFF1;
  }
.card_indicator {
  background: rgba(255, 255, 255, 0.88);
  border-radius: 12px;
  max-height: 500px;
}
.chartLegal {
  max-height: 100%;
}

.progress-bar {
  border-radius: 50px;
}

.progress.color-blue {
  background-color: #CCF8FE;
  border-radius: 50px;
}
.progress.color-purple {
  background-color: #B6B0FA;
  border-radius: 50px;
}
.progress.color-orange {
  border-radius: 50px;
  background-color: #FFF5CC;
}
.color-purple  .progress-bar {
  background-color: #4339F2;
}
.color-orange  .progress-bar {
  background-color: #FFB200;
}
.color-blue  .progress-bar {
  background-color: #02A0FC;
}
.purple {
  color: #4339F2;
}
.blue {
  color: #02A0FC;
}
.orange {
  color: #FFB200;
}
.cyan {
  color: #2EBFCA;
}
.red {
  color: #E22613;
}
</style>