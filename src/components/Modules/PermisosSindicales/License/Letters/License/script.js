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
            const { name, core_role, template, site } = this.getLicenseGetter.petitioner || { }
            return {
                 name: name || '<Petitioner name>'
                , role_name: core_role ? core_role.name : '<Petitioner role>'
                , template_img: template ? template.header_img : '#'
                , footer_img: template ? template.footer_img: '#'
                , city: site ? (site.city ? this.capitalizeText(site.city.name) :'<Petitioner city>') : '<Petitioner city>'
            }
        }
        , licenseEmployee () {
            return this.getLicenseGetter.license_employees || {}
        }
        , createdAt () {
            return this.getLicenseGetter.created_at || this.get_today
        }
        , businessPartner () {
            const { name, society, core_role} = this.getLicenseGetter.bp || {  }
            return {
                name: name || '<BP name>'
                , society: society ? society.name :  '<BP society>'
                , role: core_role ? core_role.name : '<BP role>'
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
            const { name, sharp_id, cc } = this.getFirstCoreEmployee.core_employee || {  }
            return {
                name: name || '<Colaborador name>'
                , sharp_id: sharp_id || '<Colaborador sharp id>'
                , cc: cc || '<Colaborador identification>'
            }
        }
        , getCountCollaborators () {
            return this.isEdit ? this.isEditParams.count_collaborators : this.licenseEmployeeCount
        }
        , templateLicense () {
            const { template } = this.getLicenseGetter.petitioner || { }
            return {
                signature_one: template ? this.backendPath.concat(`/${template.signature1}`) : '#'
                , name_one: template ? template.name1 : '<Name presidente>'
                , position_one: template ? template.position1 : 'Presidente'
                , signature_two: template ? this.backendPath.concat(`/${template.signature2}`) : '#'
                , name_two: template ? template.name2 : '<Name secretario>'
                , position_two: template ? template.position2 : 'Secretario'
            }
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
                , current_city: this.user.city_name || null
                , template_name_one: this.user.template_name_one || '<Name presidente>'
                , template_position_one: this.user.template_position_one || 'Presidente'
                , template_signature_one: this.user.template_signature_one ? this.backendPath.concat(`/${this.user.template_signature_one}`) : '#'
                , template_name_two: this.user.template_name_two || '<Name secretario>'
                , template_position_two: this.user.template_position_two || 'Secretario'
                , template_signature_two: this.user.template_signature_two ? this.backendPath.concat(`/${this.user.template_signature_two}`) : '#'
                , destination_city_name: this.objectEdit.destination_city_name || null
                , business_partner_society: this.objectEdit.business_partner_society || null
                , business_partner_name: this.objectEdit.business_partner_name || ''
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
                , origin_city_name: this.objectEdit.origin_city_name || ''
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