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
        <p> {{ destinationCityName }}, {{ createdAt | moment('D [de] MMMM [del] YYYY') }}</p>
        <p>Sres.</p>
        <p class="text-bold"><em>{{ businessPartner.society }}</em></p>
        <p>{{ businessPartner.name }}</p>
        <p> {{ businessPartner.role }}</p>

        <p class="pt-4">Ref: Solicitud Permisos Sindicales</p>

        <p class="pt-4">Cordial saludo,</p>
        <p>
          Me dirijo a ustedes en calidad de solicitante sindical del {{ laborUnionName }}, {{ petitioner.name }},
          con el fin de informar sobre el ejercicio de nuestros permisos
          sindicales, conforme a lo estipulado en la convención colectiva de trabajo.
        </p>

        <p class="pt-4">
          En esta ocasión haremos uso de nuestros permisos sindicales
          {{ licenseEmployeeCount > 1 ? 'en las siguientes fechas de días' : 'en los siguiente días'}}
          <span v-for="({ day }, days_index) in getFirstCoreEmployee.days"
                :key="days_index"
                class="text-bold">
            {{ day | moment('DD') }}{{ ((getFirstCoreEmployee.days.length - 1) > days_index) ? ',' : null }}
          </span>
          <span class="text-bold">
            /{{ getDay | moment('MMMM[/]YYYY') }} {{ tickets ? 'con':'sin' }} tiquetes
            {{ tickets ? `${getFistsTicket.type.toLowerCase()}es desde` : null }}
            {{ tickets ? (getFistsTicket.origin_city_id ? `${getFistsTicket.origin_city.name} hacia` : null) : null }}
            {{ tickets ? mapperText(getFistsTicket.destination_city_name) : `en ${mapperText(getFistsTicket.destination_city_name)}` }}
            {{ tickets ? (getFistsTicket.destination_department_id ? mapperText(getFistsTicket.destination_department.name): null) : null }}
          </span>
          con motivo de
          {{ getLicenseGetter.reason ? `${getLicenseGetter.reason.toLowerCase().trim()}.` : null }}
          <span :class="licenseEmployeeCount > 1 ? 'text-bold' : null">
            {{ licenseEmployeeCount > 1 ? 'para los siguientes colaboradores:' : 'para el colaborador' }}
          </span>
          <template v-if="licenseEmployeeCount > 1">
            <ul style="list-style: disc;" class="pt-4">
              <li v-for="({ core_employee }, employee_index) in licenseEmployee"
                  :key="employee_index">
                    <span class="text-bold">
                      Colaborador {{ core_employee.name }}
                      identificado con sharp id {{ core_employee.sharp_id }}
                      y número de cédula {{ `${core_employee.cc}.` }}
                    </span>
              </li>
            </ul>
          </template>
          <template v-else>
            <span class="text-bold"> {{ getFirstCollaborator.name }}</span>
            con sharp id <span class="text-bold"> {{ getFirstCollaborator.sharp_id }}</span>
            y número de cédula <span class="text-bold"> {{ `${getFirstCollaborator.cc}.`}}</span>
          </template>
        </p>

        <p class="pt-4" v-if="additionalInformation">
          Información adicional importante para el permiso
          {{ `${additionalInformation}.` }}
        </p>

        <p class="pt4">
          La solicitud presentada se fundamenta en el artículo 57 del código laboral,
          así como en los artículos 38 y 39 de la constitución política de Colombia, además de los
          artículos 353, 354, 405, 467, 468, y 475 del CST. Asimismo, se respalda en
          los convenios 87 y 98 de la OIT.
        </p>

        <p class="pt4 body-thanks">
          Agradezco su atención y pronta respuesta.
        </p>

        <p class="pt-5 pb-5">
          Cordialmente.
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