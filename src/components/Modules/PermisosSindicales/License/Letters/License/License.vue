<template>
  <b-container>
    <b-row>
      <b-col cols="12">
        <b-img fluid
               :src="isEdit ? isEditParams.header_img : headerImg"
               class="header-img"
               alt="header"/>
      </b-col>

      <b-col cols="12"
             class="body pb-5">
        <p> {{ isEdit ? capitalizeText(isEditParams.current_city) : capitalizeText(petitioner.city) }},
          <span v-if="isEdit"> {{ getDate | moment('D [de] MMMM [del] YYYY') }} </span>
          <span v-else> {{ createdAt | moment('D [de] MMMM [del] YYYY') }} </span>
        </p>
        <p>Sres.</p>
        <p class="text-bold"><em>{{ isEdit ? isEditParams.business_partner_society : businessPartner.society }}</em></p>
        <p>{{ isEdit ? capitalizeText(isEditParams.business_partner_name) : capitalizeText(businessPartner.name) }}</p>
        <p> {{ isEdit ? isEditParams.business_partner_role : businessPartner.role }}</p>

        <p class="pt-4">Ref: Solicitud Permisos Sindicales</p>

        <p class="pt-4">Cordial saludo,</p>
        <p>
          Me dirijo a ustedes en calidad de solicitante sindical del {{ isEdit ? isEditParams.labor_union : laborUnionName }}, {{ isEdit ? capitalizeText(isEditParams.petitioner_name) : capitalizeText(petitioner.name) }},
          con el fin de informar sobre el ejercicio de nuestros permisos
          sindicales, conforme a lo estipulado en la convención colectiva de trabajo.
        </p>

        <div class="pt-4">
          En esta ocasión haremos uso de nuestros permisos sindicales
          {{ getCountCollaborators > 1 ? 'en las siguientes fechas de días' : 'en los siguiente días' }}
          <div v-if="isEdit">
            <span v-for="(value, value_index) in isEditDates"
                  :key="value_index"
                  class="text-bold">
              {{ value.split('-')[2] }}{{ ((isEditDates.length - 1) > value_index) ? ',' : null }}
            </span>
            <span class="text-bold">
              /{{ isEditParams.end_date | moment('MMMM[/]YYYY') }} {{ isEditParams.tickets ? 'con':'sin' }} tiquetes
              {{ isEditParams.tickets ? `${isEditParams.ticket_type.toLowerCase()}es desde` : null }}
              {{ isEditParams.tickets ? `${isEditParams.origin_city_name} hacia`  : null }}
              {{ isEditParams.tickets ? isEditParams.destination_city_name : `en ${isEditParams.destination_city_name || ''}` }}
            </span>
          </div>
          <div v-else>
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
          </div>
          con motivo de
          {{ isEdit ? isEditParams.motive : (getLicenseGetter.reason ? `${getLicenseGetter.reason.toLowerCase().trim()}.` : null) }}
          <span :class="getCountCollaborators > 1 ? 'text-bold' : null">
            {{ getCountCollaborators > 1 ? 'para los siguientes colaboradores:' : 'para el colaborador' }}
          </span>
          <div v-if="isEdit">
            <template v-if="getCountCollaborators > 1">
              <ul style="list-style: disc;" class="pt-4">
                <li v-for="({ name, sharp_id, cc}, collaborator_index) in isEditParams.collaborators"
                    :key="collaborator_index">
                    <span class="text-bold">
                      Colaborador {{ capitalizeText(name) }}
                      identificado con sharp id {{ sharp_id }}
                      y número de cédula {{ `${cc}.` }}
                    </span>
                </li>
              </ul>
            </template>
            <template v-else>
              <span class="text-bold"> {{ capitalizeText(isEditGetFistCollaborator.name || '') }}</span>
              con sharp id <span class="text-bold"> {{ isEditGetFistCollaborator.sharp_id }}</span>
              y número de cédula <span class="text-bold"> {{ `${isEditGetFistCollaborator.cc || ''}.`}}</span>
            </template>
          </div>
          <div v-else>
            <template v-if="getCountCollaborators > 1">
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
          </div>
        </div>

        <p class="pt-4" v-if="isEdit ? isEditParams.additional_information : additionalInformation">
          Información adicional importante para el permiso
          {{ `${isEdit ? isEditParams.additional_information : additionalInformation}.` }}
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

        <p class="pt-5">
          Cordialmente.
        </p>

        <table width="100%" class="pb-5">
          <tr>
            <td align="center">
              <img width="150"
                   height="50"
                   align="center"
                   :src="isEdit ? isEditParams.template_signature_one : templateLicense.signature_one"
                   alt="signature-presidente">
              <hr width="150">
              <p>
                {{ isEdit ? capitalizeText(isEditParams.template_name_one) : capitalizeText(templateLicense.name_one) }}
                <br>
                {{isEdit ? isEditParams.template_position_one : templateLicense.position_one }}
              </p>
            </td>
            <td align="center">
              <img width="150"
                   height="50"
                   align="center"
                   :src="isEdit ? isEditParams.template_signature_two : templateLicense.signature_two"
                   alt="signature-secretario">
              <hr width="150">
              <p>
                {{ isEdit ? capitalizeText(isEditParams.template_name_two) : capitalizeText(templateLicense.name_two) }}
                <br>
                {{ isEdit ? isEditParams.template_position_two : templateLicense.position_two }}
              </p>
            </td>
          </tr>
        </table>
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