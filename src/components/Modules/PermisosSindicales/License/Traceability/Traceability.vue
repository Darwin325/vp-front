<script>
  import controller from './controller'
  const { script } = controller()
  export default script
</script>

<template>
  <div>
    <p class="title"> Trazabilidad del permiso sindical </p>
    <p class="sub-title">Solicitud</p>
    <div class="box">
      <p class="box-body">
        <span class="box-body-bold">Fecha y hora:</span> {{ $moment(createdAt).format('DD [de] MMMM [de] YYYY [-] h:m A') }}
        <br>
        <span class="box-body-bold">Solicitante:</span> {{ capitalizeText(name) }}
      </p>
    </div>


  </div>
</template>

<style lang="scss" src="./styles.scss" />