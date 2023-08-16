import { defineComponent } from 'vue'
import { mapGetters } from 'vuex'
import _ from 'lodash'

export default defineComponent ({
    name: 'license'
    , computed: {
        headerImg () {
            return this.backendPath.concat(`/${this.petitioner.template_img}`)
        }
        , petitioner () {
            return {
                 name: this.getLicenseGetter.petitioner ? this.getLicenseGetter.petitioner.name : '<Petitioner name>'
                , role_name: this.getLicenseGetter.petitioner ? this.getLicenseGetter.petitioner.core_role.name : '<Petitioner role>'
                , template_img: this.getLicenseGetter.petitioner ? this.getLicenseGetter.petitioner.template.header_img : '#'
            }
        }
        , licenseEmployee () {
            return this.getLicenseGetter.license_employees || {}
        }
        , destinationCityName () {
            const fist = _.head(this.licenseEmployee)
            return fist ? fist.ticket.destination_city_name : null
        }
        , createdAt () {
            return this.getLicenseGetter.created_at || this.get_today
        }
        , businessPartner () {
            return {
                name: this.getLicenseGetter.bp ? this.getLicenseGetter.bp.name : '<BP name>'
                , society: this.getLicenseGetter.bp ? this.getLicenseGetter.bp.society.name :  '<BP society>'
                , role: this.getLicenseGetter.bp ? this.getLicenseGetter.bp.core_role.name : '<BP role>'
            }
        }
        , laborUnionName () {
            return this.getLicenseGetter.labor_union ? this.getLicenseGetter.labor_union.name : null
        }
        , licenseEmployeeCount () {
            return this.getLicenseGetter.license_employees_count || 0
        }
        , getFirstCoreEmployee () {
            return _.head(this.licenseEmployee) || {}
        }
        , getFistsTicket () {
            return this.getFirstCoreEmployee.ticket || {}
        }
        , getDay () {
            return this.getFirstCoreEmployee.days ? this.getFirstCoreEmployee.days.at(-1).day : this.get_today
        }
        , tickets () {
            return this.getLicenseGetter.tickets || false
        }
        , additionalInformation () {
            return this.getLicenseGetter.additionalInfo ? this.getLicenseGetter.additionalInfo.toLowerCase().trim() : false
        }
        , getFirstCollaborator () {
            return {
                name: this.getFirstCoreEmployee.core_employee ? this.getFirstCoreEmployee.core_employee.name : '<Colaborador name>'
                , sharp_id: this.getFirstCoreEmployee.core_employee ? this.getFirstCoreEmployee.core_employee.sharp_id : '<Colaborador sharp id>'
                , cc: this.getFirstCoreEmployee.core_employee ? this.getFirstCoreEmployee.core_employee.cc : '<Colaborador identification>'
            }
        }
        , ...mapGetters('permisosSindicalesV2License' , [
            'getLicenseGetter'
        ])
    }
})