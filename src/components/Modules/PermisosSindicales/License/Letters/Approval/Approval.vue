<template>
  <div>
    <div v-if="canBeDownloaded">
      <b-container :style="backgroundImagePath">

        <b-row :align-h="showImgLeft ? 'between' : 'end'"
               class="pt-1 header">
          <b-col cols="4" v-if="showImgLeft">
            <b-img fluid
                   :src="headerImgLeft"
                   @error="handleImgErrorLeft"
                   class="header-img-left"
                   alt="header-img-left"/>
          </b-col>
          <b-col cols="4"
                 class="header-right"
                 align-self="end">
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
            <p class="pt-4">
              Señores
              <br>
                <em class="bold text-uppercase">{{ laborUnionName }}</em>
              <br>
              {{ capitalizeText(petitionerName) }}
              <br>
              <span class="bold">
                {{ petitionerRole }}
              </span>
            </p>

            <p class="pt-4">
              Ref: Respuesta permiso sindical número {{ licenseId }}
            </p>

            <p class="pt-5">Cordial saludo,</p>
            <p>
              <span :class="licenseEmployeeCount > 1 ? null : 'bold'">
                En respuesta a su solicitud de permiso sindical número {{ licenseId }},
              </span>
              nos complace informarle que la Empresa reconoce y respeta plenamente los derechos de Asociación y Libertad Sindical,
              respaldados por la legislación vigente y la Jurisprudencia de la Corte Constitucional. Luego de
              evaluar su solicitud de permisos, en cumplimiento de los principios de necesidad,
              proporcionalidad y razonabilidad para el ejercicio de la actividad sindical.
            </p>

            <template v-if="licenseEmployeeCount > 1">
              <div v-if="isEdit">
                <!-- aprobados -->
                <div v-if="isEditInclude(arrayColumn(objectEdit, 'days_approval'))">
                  <p class="pb-4">
                    Nos complace
                    <span class="bold">
                    aprobar los siguientes días de permiso {{ tickets ? 'con tiquetes' :  ''}}:
                     </span>
                  </p>
                  <ul class="ul-disc">
                    <li v-for="({ days_approval, name, sharp_id, cc }, license_employee_index) in isEditFilterDays('days_approval')"
                        :key="license_employee_index">
                      <strong>
                        Los días
                        <span class="bold">
                          {{ days_approval.slice(0, -1) }}
                      </span>
                        {{ getDay | moment('[/]YYYY') }}
                        para el colaborador
                        {{ capitalizeText(name) }}
                        identificado con sharp id
                        {{ sharp_id }}
                        y número de cédula
                        {{ cc }}
                        con motivo de
                        {{ getLicenseGetter.reason ? `${getLicenseGetter.reason.toLowerCase().trim()}.` : null }}
                      </strong>
                    </li>
                  </ul>
                </div>

                <!-- rechazados -->
                <div v-if="isEditInclude(arrayColumn(objectEdit, 'days_rejected'))">
                  <p class="pb-4">
                    También comunicamos el
                    <span class="bold">
                    rechazo de los siguientes días de permiso {{ tickets ? 'con tiquetes' :  ''}}:
                     </span>
                  </p>
                  <ul class="ul-disc">
                    <li v-for="({ days_rejected, sharp_id, name, cc }, license_employee_index) in isEditFilterDays('days_rejected')"
                        :key="license_employee_index">
                      <strong>
                        Los días
                        <span class="bold">
                          {{ days_rejected.slice(0, -1) }}
                      </span>
                        {{ getDay | moment('[/]YYYY') }}
                        para el colaborador
                        {{ capitalizeText(name) }}
                        identificado con sharp id
                        {{ sharp_id }}
                        y número de cédula
                        {{ cc }}
                        con motivo de
                        {{ getLicenseGetter.reason ? `${getLicenseGetter.reason.toLowerCase().trim()}.` : null }}
                      </strong>
                    </li>
                  </ul>
                </div>
              </div>
              <div v-else>
                <!-- aprobados -->
                <div v-if="include(flatten(licenseArrayColumn('license_employees', 'days'),'status'), 'approved')">
                  <p class="pb-4">
                    Nos complace
                    <span class="bold">
                     aprobar los siguientes días de permiso {{ tickets ? 'con tiquetes' :  ''}}:
                  </span>
                  </p>
                  <ul class="ul-disc">
                    <li v-for="(license_employee, license_employee_index) in licenseEmployeeMapDays(licenseEmployeeFilterDays('approved'), 'approved')"
                        :key="license_employee_index">
                      <strong>Los días
                        <span v-for="(days, days_index) in license_employee.days"
                              :set="date_of_license_employe = days.day"
                              :key="days_index"
                              class="bold">
                  {{ days.day | moment('DD') }}{{ ((license_employee.days.length - 1) > days_index) ? ',' : null }}
                </span>
                        de {{ date_of_license_employe | moment('MMMM[/]YYYY') }}
                        para el colaborador
                        {{ capitalizeText(license_employee.core_employee.name) }}
                        identificado con sharp id
                        {{ license_employee.core_employee.sharp_id }}
                        y número de cédula
                        {{ license_employee.core_employee.cc }}
                        con motivo de
                        {{ getLicenseGetter.reason ? `${getLicenseGetter.reason.toLowerCase().trim()}.` : null }}
                      </strong>
                    </li>
                  </ul>
                </div>

                <!-- rechazados -->
                <div v-if="include(flatten(licenseArrayColumn('license_employees', 'days'),'status'), 'rejected')">
                  <p class="pb-4">
                    También comunicamos el
                    <span class="bold">
                    rechazo de los siguientes días de permiso {{ tickets ? 'con tiquetes' :  ''}}:
                     </span>
                  </p>
                  <ul class="ul-disc">
                    <li v-for="(license_employee, license_employee_index) in licenseEmployeeMapDays(licenseEmployeeFilterDays('rejected'), 'rejected')"
                        :key="license_employee_index">
                      <strong>Los días
                        <span v-for="(days, days_index) in license_employee.days"
                              :set="date_of_license_employe = days.day"
                              :key="days_index"
                              class="bold">
                          {{ days.day | moment('DD') }}{{ ((license_employee.days.length - 1) > days_index) ? ',' : null }}
                        </span>
                        de {{ date_of_license_employe | moment('MMMM[/]YYYY') }}
                        para el colaborador
                        {{ capitalizeText(license_employee.core_employee.name) }}
                        identificado con sharp id
                        {{ license_employee.core_employee.sharp_id }}
                        y número de cédula
                        {{ license_employee.core_employee.cc }}
                        con motivo de
                        {{ license_employee.reason ? `${license_employee.reason.toLowerCase().trim()}.` : null }}
                      </strong>
                    </li>
                  </ul>
                </div>

                <!-- pendientes -->
                <div v-if="include(flatten(licenseArrayColumn('license_employees', 'days'),'status'), 'pending')">
                  <p class="pb-4">
                    Estan pendientes por gestionar los siguientes permisos:
                  </p>
                  <ul class="ul-disc">
                    <li v-for="(license_employee, license_employee_index) in licenseEmployeeMapDays(licenseEmployeeFilterDays('pending'), 'pending')"
                        :key="license_employee_index">
                      <strong>Los días
                        <span v-for="(days, days_index) in license_employee.days"
                              :set="date_of_license_employe = days.day"
                              :key="days_index"
                              class="bold">
                  {{ days.day | moment('DD') }}{{ ((license_employee.days.length - 1) > days_index) ? ',' : null }}
                </span>
                        de {{ date_of_license_employe | moment('MMMM[/]YYYY') }}
                        para el colaborador
                        {{ license_employee.core_employee.name }}
                        identificado con sharp id
                        {{ license_employee.core_employee.sharp_id }}
                        y número de cédula
                        {{ license_employee.core_employee.cc }}
                        con motivo de
                        {{ getLicenseGetter.reason ? `${getLicenseGetter.reason.toLowerCase().trim()}.` : null }}
                      </strong>
                    </li>
                  </ul>
                </div>
              </div>
            </template>
            <template v-else>
              <div v-if="isEdit">
                <!-- aprobados -->
                <div v-if="isEditInclude(arrayColumn(objectEdit, 'days_approval'))">
                  <p class="pb-4">
                    Nos complace
                    <span class="bold"> aprobar los días </span>
                    <span v-for="({ days_approval, name, sharp_id, cc }, license_employee_index) in isEditFilterDays('days_approval')"
                          :key="license_employee_index">
                       <span class="bold">
                         {{ days_approval.slice(0, -1) }}
                         {{ getDay | moment('[/]YYYY') }}
                       </span>
                      para el colaborador
                      <span class="bold">
                        {{ capitalizeText(name) }}
                        identificado con sharp id
                        {{ sharp_id }}
                        y número de cédula
                        {{ cc }}
                        con motivo de
                        {{ getLicenseGetter.reason ? `${getLicenseGetter.reason.toLowerCase().trim()}.` : null }}
                      </span>
                    </span>
                  </p>
                </div>

                <!-- rechazados -->
                <div v-if="isEditInclude(arrayColumn(objectEdit, 'days_rejected'))">
                  <p class="pb-4">
                    Comunicamos
                    <span class="bold"> rechazar los días </span>
                    <span v-for="({ days_rejected, sharp_id, name, cc }, license_employee_index) in isEditFilterDays('days_rejected')"
                          :key="license_employee_index">
                      <span class="bold">
                        {{ days_rejected.slice(0, -1) }}
                        {{ getDay | moment('[/]YYYY') }}
                      </span>
                       para el colaborador
                      <span class="bold">
                         {{ capitalizeText(name) }}
                        identificado con sharp id
                        {{ sharp_id }}
                        y número de cédula
                        {{ cc }}
                        con motivo de
                        {{ getLicenseGetter.reason ? `${getLicenseGetter.reason.toLowerCase().trim()}.` : null }}
                      </span>
                    </span>
                  </p>
                </div>
              </div>
              <div v-else>
                <!-- aprobados -->
                <div v-if="include(flatten(licenseArrayColumn('license_employees', 'days'),'status'), 'approved')">
                  <p class="pb-4">
                    Nos complace
                    <span class="bold"> aprobar los días </span>
                    <span v-for="(license_employee, license_employee_index) in licenseEmployeeMapDays(licenseEmployeeFilterDays('approved'), 'approved')"
                          :key="license_employee_index"
                          class="bold">
                    <span v-for="(days, days_index) in license_employee.days"
                          :set="date_of_license_employe = days.day"
                          :key="days_index"
                          class="bold">
                      {{ days.day | moment('DD') }}{{ ((license_employee.days.length - 1) > days_index) ? ',' : null }}
                    </span>
                     de {{ date_of_license_employe | moment('MMMM[/]YYYY') }}
                      para el colaborador
                     {{ capitalizeText(license_employee.core_employee.name) }}
                     identificado con sharp id
                     {{ license_employee.core_employee.sharp_id }}
                     y número de cédula
                     {{ license_employee.core_employee.cc }}
                     con motivo de
                     {{ getLicenseGetter.reason ? `${getLicenseGetter.reason.toLowerCase().trim()}.` : null }}
                  </span>
                  </p>
                </div>

                <!-- rechazo -->
                <div v-if="include(flatten(licenseArrayColumn('license_employees', 'days'),'status'), 'rejected')">
                  <p class="pb-4">
                    Comunicamos
                    <span class="bold"> rechazar los días </span>
                    <span v-for="(license_employee, license_employee_index) in licenseEmployeeMapDays(licenseEmployeeFilterDays('rejected'), 'rejected')"
                          :key="license_employee_index"
                          class="bold">
                      <span v-for="(days, days_index) in license_employee.days"
                            :set="date_of_license_employe = days.day"
                            :key="days_index"
                            class="bold">
                        {{ days.day | moment('DD') }}{{ ((license_employee.days.length - 1) > days_index) ? ',' : null }}
                      </span>
                       de {{ date_of_license_employe | moment('MMMM[/]YYYY') }}
                       para el colaborador
                       {{ capitalizeText(license_employee.core_employee.name) }}
                       identificado con sharp id
                       {{ license_employee.core_employee.sharp_id }}
                       y número de cédula
                       {{ license_employee.core_employee.cc }}
                       con motivo de
                       {{ license_employee.reason ? `${license_employee.reason.toLowerCase().trim()}.` : null }}
                  </span>
                  </p>
                </div>
              </div>
            </template>

            <!-- valida si trae tiquetes y si fue rechazado de forma automatica -->

            <template v-if="tickets && include(flatten(licenseArrayColumn('license_employees', 'ticket'), 'status'), 'rejected')">
              <div>
                <p class="bold pt-4 pb-4">
                  Se comunica el rechazo de los  tiquetes<span v-if="getResponseTicketEventToCreate"> por haber alcanzado el limite pactado en la
                  convención colectiva de trabajo</span>:
                </p>
                <ul class="ul-disc">
                <template v-if="isEdit">
                  <!-- aprobados -->
                    <li v-for="({ days_approval, name, sharp_id, cc }, license_employee_index) in isEditFilterDays('days_approval')"
                        :key="license_employee_index">
                      <strong>
                        Aprobar los días
                        <span class="bold">
                        {{ days_approval.slice(0, -1) }}
                    </span>
                        {{ getDay | moment('[/]YYYY') }}
                        {{ `y rechazo de los tiquetes aéreos ${getFirstCoreEmployee.ticket.type.toLowerCase()}es desde` }}
                        {{ getFirstCoreEmployee.ticket.origin_city ? mapperText(getFirstCoreEmployee.ticket.origin_city.name) : null }}
                        {{ getFirstCoreEmployee.ticket.origin_city ? getFirstCoreEmployee.ticket.origin_city.department_ ? `- ${mapperText(getFirstCoreEmployee.ticket.origin_city.department_.name)}` : '' : '' }}
                        {{ tickets ? 'hasta' : 'a' }}
                        {{ mapperText(getFirstCoreEmployee.ticket.destination_city_name) }}{{ getFirstCoreEmployee.ticket.destination_department_id ?  `- ${mapperText(getFirstCoreEmployee.ticket.destination_department.name)}` : null}}
                        para el colaborador
                        {{ capitalizeText(name) }}
                        identificado con sharp id
                        {{ sharp_id }}
                        y número de cédula
                        {{ cc }}
                        con motivo de
                        {{ getLicenseGetter.reason ? `${getLicenseGetter.reason.toLowerCase().trim()}.` : null }}
                      </strong>
                    </li>
                </template>

                <template v-else>
                  <li v-for="(license_employee, license_employee_index) in licenseEmployeeMapDays(licenseEmployeeFilterDays('approved'), 'approved')"
                      :key="license_employee_index">
                    <strong>Aprobar los días
                      <span v-for="(days, days_index) in license_employee.days"
                            :set="date_of_license_employe = days.day"
                            :key="days_index"
                            class="bold">
                    {{ days.day | moment('DD') }}{{ ((license_employee.days.length - 1) > days_index) ? ',' : null }}
                  </span>
                      de {{ date_of_license_employe | moment('MMMM[/]YYYY') }}
                      {{ `y rechazo de los tiquetes aéreos ${license_employee.ticket.type.toLowerCase()}es`}}
                      desde
                      {{ license_employee.ticket.origin_city ? mapperText(license_employee.ticket.origin_city.name) : null }}
                      {{ license_employee.ticket.origin_city ? license_employee.ticket.origin_city.department_ ? `- ${mapperText(license_employee.ticket.origin_city.department_.name)}` : '' : '' }}
                      hasta
                      {{ mapperText(license_employee.ticket.destination_city_name) }}{{ license_employee.ticket.destination_department_id ?  `- ${mapperText(license_employee.ticket.destination_department.name)}` : null}}
                      {{ getLastRegisterToAudit(license_employee.ticket.audits) }}
                    </strong>
                    para el colaborador
                    <strong>
                      {{ capitalizeText(license_employee.core_employee.name) }}
                      identificado con sharp id
                      {{ license_employee.core_employee.sharp_id }}
                      y número de cédula
                      {{ license_employee.core_employee.cc }}
                      con motivo de
                      {{ getLicenseGetter.reason ? `${getLicenseGetter.reason.toLowerCase().trim()}.`: null }}
                    </strong>
                  </li>
                </template>
                </ul>
                <p class="pt-4 pb-4" v-if="getResponseTicketEventToCreate">
                  Sin embargo, nos permitimos notificarle que en virtud de lo pactado en la
                  convención colectiva vigente la organización sindical ha llegado al limite de tiquetes aéreos,
                  por tal razón no es posible gestionar los tiquetes solicitados.
                </p>

                <p class="pt-2 pb-4"
                   v-if="include(flatten(licenseArrayColumn('license_employees', 'ticket'), 'status'), 'rejected')">
                  Teniendo en cuenta que
                  {{ countDaysType(flatten(licenseArrayColumn('license_employees', 'ticket'), 'status')) > 1 ? 'los tiquetes aéreos fueron rechazados,' : 'el tiquete aéreo fue rechazado,' }}
                  <strong> no es posible otorgar viáticos.</strong>
                </p>
              </div>
            </template>

            <p>
              {{ licenseEmployeeCount > 1 ? 'Asimismo, les' : 'Les' }} agradecemos que, antes de su ausencia en la Empresa en la fecha
              correspondiente , informen previamente a sus jefes inmediatos sobre el siguiente turno
              programado por la compañía en el cual deberán laborar.
            </p>

            <p class="pt-4">
              Agradecemos su comprensión y colaboración en este proceso.
            </p>
            <p class="pt-4">
              Cordialmente,
            </p>

            <div class="pb-5">
              <b-img fluid
                     :src="businessPartner.signature"
                     class="signature-business-partner"
                     alt="signature-business-partner"/>
            </div>

            <p class="pt-4">
              {{ capitalizeText(businessPartner.name) }}
              <br>
              {{ businessPartner.role }}
              <br>
              {{ businessPartner.society }}
            </p>
          </b-col>
        </b-row>
      </b-container>
    </div>
    <div v-else>
      <b-alert show
               variant="danger">
        Esta solicitud tiene aprobaciones pendientes
      </b-alert>
    </div>
  </div>
</template>

<script>
import controller from './controller'
const { script } = controller()
export default script
</script>

<style
    lang="scss"
    src="./styles.scss" />