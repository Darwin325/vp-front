<template>
  <b-container>
    <b-row>
      <b-col cols="12">
        <b-img fluid
               :src="headerImg"
               class="header-img"
               alt="header"/>
      </b-col>

      <b-col cols="12"
             class="body pb-5">
        <p>Bogotá d.c., 31 de Julio del 2023</p>
        <p>Sres.</p>
        <p class="text-bold"><em>Bavaria S.A.</em></p>
        <p>Business Partner</p>
        <p>Business Partner</p>

        <p class="pt-4"> Cordial saludo,</p>
        <p>
          Me dirijo a ustedes en calidad de solicitante sindical del SINALTRAINBEC, Solicitante
          Sindical Develop, con el fin de informar sobre el ejercicio de nuestros permisos
          sindicales, conforme a lo estipulado en la convención colectiva de trabajo.
        </p>

        <p class="pt-4">
          En esta ocasión haremos uso de nuestros permisos sindicales en las siguientes fechas
          de días 25, 26 /Agosto/2023 con tiquetes nacionales desde Sincelejo hacia Bogotá
          d.c. con motivo de prueba dos colaboradores para los siguientes colaboradores:
        </p>

        <p class="pt-4">
          Información adicional importante para el permiso
        </p>

        <p class="pt4">
          La solicitud presentada se fundamenta en el artículo 57 del código laboral,
          así como en los artículos 38 y 39 de la constitución política de Colombia, además de los
          artículos 353, 354, 405, 467, 468, y 475 del CST. Asimismo, se respalda en
          los convenios 87 y 98 de la OIT.
        </p>

        <p class="pt4 body-thanks">
          Agradezco su atención y pronta respuesta
        </p>

        <p class="pt-5 pb-5">
          Cordialmente
        </p>
      </b-col>

      <b-col cols="12"
             class="footer">
        <p class="pt-2">
          NOTIFICACIÓN: Cra 47b N° 26-100 Barrio San Isidro, bloque 32 apartamento 4ª BARRANQUILLA -
        </p>
        <p>
          ATLÁNTICO, TEL: 3133019949-3154684281, CORREO ELECTRÓNICO: <span class="footer-email">sinaltraemsicol@gmail.com</span>
        </p>
      </b-col>
    </b-row>
  </b-container>
</template>

<script>
import controller from './controller'
const { script } = controller()
export default script
</script>

<style
    lang="scss"
    src="./styles.scss" />