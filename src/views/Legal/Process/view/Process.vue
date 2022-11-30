<template>
  <div class="d-flex">
    <MainBarMenuV2 />
    <div class="header-top">
      <div class="container-fluid ">
        <HeadingUser />
      </div>
    </div>
    <div class="layout-content container-fluid mt-5">
      <div class="row mt-5">
        <div class="col-11 mx-auto my-5">
          <div class="d-flex justify-content-between align-content-center pt-4">
            <Typography text="Administrador de Procesos" variant="h1" />
            <Button variant="primary" small label="Crear Proceso" showIcon icon="plus" @click="goCreate" />
          </div>
          <Typography text="Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint velit officia."
                      variant="body" />
          <!-- Filter component -->
          <div class="my-5 col-12 p-0">
            <div
                :class="['d-flex align-content-center', !isDisabled ? 'justify-content-end' : 'justify-content-between']">
              <div class="d-flex">
                <Button variant="danger" small pill label="Limpiar filtros" v-show="isDisabled" @click="clearFilter" />
                <Button variant="primary" small pill label="Aplicar filtros" class="ml-2" v-show="isDisabled"
                        @click="onSubmitFilter" />
              </div>
              <div class="d-flex align-content-center">
                <Button variant="secondary" label="Exportar CSV/XLS" icon="download" showIcon colorIcon="#5d5fef" />
                <Button v-b-toggle.accordion-1 variant="secondary" pill class="ml-4">
                <span class="when-opened">
                  Filtros
                  <img class="centerImg1 pl-0" src="@/assets/images/icons/filter.svg" />
                </span>
                </Button>
              </div>
            </div>
            <div class="mt-5">
              <b-collapse id="accordion-1" class="filters p-4 position-relative" accordion="my-accordion" role="tabpanel">
                <div>
                  <div class="row col-12 mx-0 px-0">
                    <div class="col-md-3">
                      <Typography text="Fecha" variant="CTA" color="#5d5fef" class="border-filters-title" />
                      <div class="pt-2">
                        <Date name="start_date" label="Inicio" v-model="valuesFilter.start_date"
                              :value="valuesFilter.start_date" :max="valuesFilter.end_date" />
                        <Date name="end_date" label="Fin" v-model="valuesFilter.end_date" :value="valuesFilter.end_date"
                              class="mt-4" :min="valuesFilter.start_date" />
                      </div>
                    </div>
                    <div class="col-md-3 ml-8">
                      <Typography text="Estado" variant="CTA" color="#5d5fef" class="border-filters-title" />
                      <div class="pt-2">
                        <Select label="Estado" name="status" :options="options.status" :value="valuesFilter.status"
                                v-model="valuesFilter.status" />
                      </div>
                    </div>
                    <div class="col-md-3 ml-8">
                      <Typography text="General" variant="CTA" color="#5d5fef" class="border-filters-title" />
                      <div class="pt-2 space-y-4">
                        <Input label="Nro. Radicado" name="file_number" :value="valuesFilter.file_number"
                               @input="event => valuesFilter.file_number = event.target.value" />
                        <Input label="Demandante" name="demandante" :value="valuesFilter.demandante"
                               @input="event => valuesFilter.demandante = event.target.value" />
                        <Select label="Demandado" name="defendants" :options="options.defendants"
                                :value="valuesFilter.defendants" v-model="valuesFilter.defendants" />
                        <Select label="Juzgado" name="courts" :options="options.courts" :value="valuesFilter.courts"
                                v-model="valuesFilter.courts" />
                      </div>
                    </div>
                  </div>
                  <div class="position-absolute img-filters">
                    <img class="h-100" src="@/assets/images/onboarding/add_information.svg" />
                  </div>
                </div>
              </b-collapse>
            </div>
          </div>
          <!-- Table component -->
          <div>
            <div class="mt-2 mb-1">
              <datatable :columns="datatable.columns" :data="datatable.rows" :filter="datatable.filter"
                         :per-page="datatable.perPage" :page="datatable.page" class="table table-hover table-borderless"
                         id="labor-table">
                <template slot-scope="{ row, columns }">
                  <tr>
                    <template>
                      <datatable-cell v-for="(column, j) in columns" :key="j" :column="column" :row="row"
                                      class="cell-border">
                      </datatable-cell>
                    </template>
                  </tr>
                </template>
              </datatable>
              <div class="col-12">
                <b-pagination class="justify-content-center pt-3" v-model="pagina" :total-rows="datatable.total"
                              :per-page="datatable.per_page" aria-controls="my-table"></b-pagination>
              </div>
              <div class="cont-no-data" v-show="datatable.rows.length <= 0">
                <div class="col-12 col-md-8 col-lg-7 mx-auto mt-3">
                  <img src="@/assets/images/demands/user-mail.svg" alt="user email" width="100%" />
                </div>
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
const { useProcess } = useLegal();
const { useView } = useProcess();

export default useView;
</script>

<style  lang="scss" src="./Process.scss">

</style>