<template>
<div id="updateEmployee">
  <b-tabs content-class="">
                <b-tab title="Fotografía de empleados" class="col-12 mt-5 mx-auto" active>
                    <h4>Selecciona un responsable</h4>
                    <p>Recuerda que la persona seleccionada, tendrá habilitado en el sistema la funcionalidad para poder cargar las fotografías de todas las personas asociadas a tu filial.</p>
                    <div class="alert alert-primary d-flex align-items-center">
                        <span class="icon icon-info text-primary mr-4"></span>
                        <p class="p-0 m-0">El sistema solo recibe archivos de imagen en formato <b>JPG</b>  ó <b>JPEG</b>, con un peso máximo de <b>1Mb</b> por cada uno.
                        Para poder relacionar la fotografía a una persona, cada archivo requiere estar nombrado con el <b>número de identificación del empleado.</b></p>
                    </div>
                </b-tab>
                <b-tab title="Teléfonos de contacto">

                </b-tab>
  </b-tabs>
</div>
</template>

<script>
export default {

}
</script>

<style lang="scss">
#updateEmployee{
    font-family: Open Sans;
    h4{
        font-weight: 600;
        font-size: 16px;
    }
    .alert{
        color:black;
    }
    .icon{
        font-size: 20px;
    }
}
</style>