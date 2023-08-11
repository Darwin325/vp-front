<template>
  <b-container :style="backgroundImagePath">
    <b-row align-h="between"
           class="pt-5 header">
      <b-col cols="4">
        <b-img fluid
               :src="headerImgLeft"
               class="header-img-left"
               alt="header-img-left"/>
      </b-col>
      <b-col cols="4"
             class="header-right">
          <b-img fluid
                 :src="headerImgRight"
                 class="header-img-right"
                 alt="header-img-right"/>
          <span class="header-img-right-caption">
            {{ headerCaption }}
          </span>
      </b-col>
    </b-row>

    <b-row class="pt-5 body">
      <b-col cols="12">
        <p>
          {{ destinationCityName }}, {{ createdAt | moment('D [de] MMMM [del] YYYY') }}
        </p>
        <p class="pt-5">
          Señores
        </p>
        <p class="bold text-uppercase">
          <em>{{ laborUnionName }}</em>
        </p>
        <p>
          {{ petitionerName }}
        </p>
        <p class="bold">
          {{ petitionerRole }}
        </p>


        <p class="pt-5">
          Ref: Respuesta permiso sindical número {{ licenseId }}
        </p>

        <p class="pt-5">Cordial saludo,</p>
        <p>
          <span :class="licenseEmployeeCount > 1 ? null : 'bold'">
            En respuesta a su solicitud de permiso sindical número {{ licenseId }}
          </span>,
          nos complace informarle que la Empresa reconoce y respeta plenamente los derechos de Asociación y Libertad Sindical,
          respaldados por la legislación vigente y la Jurisprudencia de la Corte Constitucional. Luego de
          evaluar su solicitud de permisos, en cumplimiento de los principios de necesidad,
          proporcionalidad y razonabilidad para el ejercicio de la actividad sindical.
        </p>

        <template v-if="licenseEmployeeCount > 1">
          <div v-if="daysEmployeeInclude('approved')">
            <p>
              Nos complace
              <span class="bold">
                 aprobar los siguientes días de permiso {{ tickets ? 'y tiquetes' :  ''}}:
              </span>
            </p>
            <ul>
              <li>ssa</li>
            </ul>
          </div>
        </template>
        <template v-else>
          un colaborador
        </template>

        <p>
          Asimismo, les agradecemos que, antes de su ausencia en la Empresa en la fecha
          correspondiente , informen previamente a sus jefes inmediatos sobre el siguiente turno
          programado por la compañía en el cual deberán laborar.
        </p>

        <p class="pt-4">
          Agradecemos su comprensión y colaboración en este proceso.
        </p>
        <p class="pt-4">
          Cordialmente,
        </p>

        <p class="pt-4">
          Business Partner
        </p>
        <p>Business Partner</p>
        <p> Bavaria S.A.</p>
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