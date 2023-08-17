import { defineComponent } from 'vue'
import { mapGetters } from 'vuex'
import _ from 'lodash'

export default defineComponent ({
    name: 'license'
    , props: {
        isEdit: {
            type: Boolean
            , required: false
            , default: false
        }
        , objectEdit: {
            type: Object
            , required: false
            , default: () => ({
                collaborators: Array
            })
        }
    }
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
        , getCountCollaborators () {
            return this.isEdit ? this.isEditParams.count_collaborators : this.licenseEmployeeCount
        }
        , ...mapGetters('permisosSindicalesV2License' , [
            'getLicenseGetter'
        ])
        /**
         * Si es editable
         */
        , isEditParams () {
            return {
                header_img: this.user.template_header_img ? this.backendPath.concat(`/${this.user.template_header_img}`) : '#'
                , destination_city_name: this.objectEdit.destination_city_name ? this.mapperText(this.objectEdit.destination_city_name): null
                , business_partner_society: this.objectEdit.business_partner_society || null
                , business_partner_name: this.objectEdit.business_partner_name ? this.capitalizeText(this.objectEdit.business_partner_name) : null
                , business_partner_role: 'Business Partner'
                , labor_union: this.user.labor_union_admin_name
                , petitioner_name: this.user.name
                , motive: this.objectEdit.motive ? `${this.objectEdit.motive.toLowerCase().trim()}.` : null
                , additional_information: this.objectEdit.additional_information || null
                , count_collaborators: this.objectEdit.collaborators.length || 0
                , tickets: this.objectEdit.tickets || false
                , ticket_type: this.objectEdit.ticket_type || ''
                , start_date: this.objectEdit.start_date || ''
                , end_date: this.objectEdit.end_date || ''
                , origin_city_name: this.objectEdit.origin_city_name ? this.mapperText(this.objectEdit.origin_city_name.split(',')[0]): ''
                , collaborators: this.objectEdit.collaborators || []
            }
        }
        , isEditGetFistCollaborator () {
            return _.head(this.objectEdit.collaborators) || { }
        }
        , isEditDates () {
            if (
                this.isEditParams.start_date && this.isEditParams.end_date
            ) {
                const start_date = new Date(this.isEditParams.start_date)
                const end_date = new Date(this.isEditParams.end_date)
                let response = []
                while(end_date.getTime() >= start_date.getTime()) {
                    start_date.setDate(start_date.getDate() + 1);
                    response.push(start_date.getFullYear() + '-' + (start_date.getMonth() + 1) + '-' + start_date.getDate())
                }
                return response
            }
            return []

        }
        , ...mapGetters('modEditLetter' , [
            'getTemplateGetter'
        ])
    }
})