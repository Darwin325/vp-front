<template>
<div id="supportBag" class="col-12 p-0">
    <div class="row">
        <div>
            <!-- CREAR -->

            <!-- 1 MODAL CREACIÓN LINEA DE NEGOCIO -->

        <b-modal id="modal-create-sb" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                <h2 class="text-uppercase font-weight-bold">agregar línea de negocio</h2>
                <input v-model="nameLN" type="text" class="form-control mt-5 input-vp2" placeholder="Nombre de la línea de negocio">
                <button :disabled="nameLN === ''" class="mt-5 col-6 btn btn-outline-success" @click="nextStep1LN('next')">Guardar Cambios</button>
                <button class="regular" @click="$bvModal.hide('modal-create')">Cancelar</button>
            </div>
        </b-modal>

            <!-- 2 MODAL CREACIÓN LINEA DE NEGOCIO -->

        <!-- <b-modal id="modal-create2" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/warning.svg" width="15%">
                <h3 class="pt-5 font-weight-bold">¿Estás seguro de guardar está línea de negocio?</h3>
                <p class="pt-5">Línea de negocio <span class="text-uppercase">{{nameLN}}</span></p>
                <button class="regular mt-3" @click="nextStep1LN('previous')">Seguir Editando</button>
                <button class="mt-2 mb-5 col-6 btn btn-success" @click="nextStep1LN('save')">Guardar Cambios</button>
            </div>
        </b-modal> -->

            <!-- 3 MODAL CREACIÓN LINEA DE NEGOCIO -->

        <!-- <b-modal id="modal-create3" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/check_circle_green.svg" width="20%">
                <h3 class="pt-5 font-weight-bold">¡Proceso exitoso!</h3>
                <p class="pt-5">Has agregado la nueva línea de negocio <span class="text-uppercase">{{nameLN}}</span></p>
                <button class="mt-2 mb-5 col-6 btn btn-success" @click="$bvModal.hide('modal-create3')">Entendido</button>
            </div>
        </b-modal> -->

        <!-- EDITAR/ELIMINAR -->

        <!-- 1 MODAL EDICIÓN LINEA DE NEGOCIO -->

        <!-- <b-modal id="modal-edit" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                <h2 class="text-uppercase font-weight-bold">Editar LÍNEA DE NEGOCIO</h2>
                <input v-model="nameLN" type="text" class="form-control mt-5 input-vp2" placeholder="Nombre de la línea de negocio">
                <button :disabled="checkEdit" class="mt-5 col-6 btn btn-outline-success" @click="nextStep2LN('next')">Guardar Cambios</button>
                <button class="delete" @click="nextStep2LN('nextD')">Borrar línea de negocio <img src="@/assets/images/icons/delete_trash.svg" alt=""></button>
            </div>
        </b-modal> -->

        <!-- 2 MODAL EDICIÓN LINEA DE NEGOCIO -->

        <!-- <b-modal id="modal-edit2" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/warning.svg" width="15%">
                <h3 class="pt-5 font-weight-bold">¿Estás seguro de modificar la línea de negocio?</h3>
                <p class="pt-5"><span class="text-uppercase">{{nameLN}}</span></p>
                <button class="regular mt-3" @click="nextStep2LN('previous')">Seguir Editando</button>
                <button class="mt-2 mb-5 col-6 btn btn-success" @click="nextStep2LN('edit')">Guardar Cambios</button>
            </div>
        </b-modal> -->

            <!-- 3 MODAL EDICIÓN LINEA DE NEGOCIO -->

        <!-- <b-modal id="modal-edit3" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/check_circle_green.svg" width="20%">
                <h3 class="pt-5 font-weight-bold">¡Proceso exitoso!</h3>
                <p class="pt-5">Los cambios de la línea de negocio han sido guardados</p>
                <button class="mt-5 mb-5 col-6 btn btn-success" @click="$bvModal.hide('modal-edit3')">Entendido</button>
            </div>
        </b-modal> -->

        <!-- 4 MODAL ELIMINAR LINEA DE NEGOCIO -->

        <!-- <b-modal id="modal-delete" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/warning.svg" width="15%">
                <h3 class="pt-5 font-weight-bold">¿Estás seguro de eliminar la Línea de Negocio?</h3>
                <p class="pt-5 text-danger">Al confirmar no podrás recuperar los cambios.</p>
                <p class="pt-5"><span class="text-uppercase">{{nameLN}}</span></p>
                <button class="regular mt-3" @click="nextStep2LN('previous')">Seguir Editando</button>
                <button class="mt-2 mb-5 col-6 btn btn-danger" @click="nextStep2LN('delete')">Borrar línea de negocio</button>
            </div>
        </b-modal> -->

        <!-- 5 MODAL EDICIÓN LINEA DE NEGOCIO -->

        <!-- <b-modal id="modal-delete2" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/check_circle_green.svg" width="20%">
                <h3 class="pt-5 font-weight-bold">¡Proceso exitoso!</h3>
                <p class="pt-5">Has borrado la Línea de Negocio</p>
                <button class="mt-5 mb-5 col-6 btn btn-success" @click="$bvModal.hide('modal-delete2')">Entendido</button>
            </div>
        </b-modal> -->
</div>
    </div>
    <!-- <div class="row">
        <div class="col-8 table-views">
          <div class="table-responsive">
              <div class="t-head">
                  <p>Lista de Líneas de Negocio</p>
              </div>
              <div class="px-3">
              <input v-model="datatable.filter" type="text" class="form-control mt-5 input-vp2" placeholder="Buscar línea de negocio">
              </div>
              <div class="mx-3">
                <datatable
                :columns="datatable.columns"
                :data="datatable.rows"
                :filter="datatable.filter"
                :per-page="datatable.perPage"
                :page="datatable.page"
                class="col-12 mt-5"
                >
                <template slot-scope="{ row, columns }">
                    <tr @click="editLineOfBussiness(row)">
                    <template>
                        <datatable-cell v-for="(column, j) in columns"
                        :key="j"
                        :column="column"
                        :row="row">
                        </datatable-cell>
                    </template>
                    </tr>
                </template>
                </datatable>
            </div>
          </div>
        </div>
    </div> -->
</div>
</template>

<script>
export default {

}
</script>

<style>

</style>