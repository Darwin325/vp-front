import { defineComponent } from 'vue'
import { mapActions, mapGetters } from 'vuex'
import _ from 'lodash'
export default defineComponent ({
    name: 'approval'
    , props: { id: Number }
    , computed: {
        headerImgLeft() {
            return this.backendPath.concat('/modules/permisos-sindicales/icon/bavaria.png')
        }
        , headerImgRight() {
            return this.backendPath.concat('/modules/common/img/logo.png')
        }
        , headerCaption() {
            return this.backendPath || ''
        }
        , backgroundImagePath () {
            return {
                backgroundImage: `url(${this.backendPath.concat('/modules/common/img/logo-with-opacity.png')})`
                , backgroundRepeat: 'no-repeat'
                , backgroundPosition: '50% 70%'
                , backgroundSize: '60%'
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
        , laborUnionName () {
            return this.getLicenseGetter.labor_union ? this.getLicenseGetter.labor_union.name : null
        }
        , petitioner () {
            return this.getLicenseGetter.petitioner || {}
        }
        , petitionerName () {
            return this.petitioner.name || null
        }
        , petitionerRole () {
            return this.petitioner.core_role ? this.petitioner.core_role.name : '<Solicitante Sindical>'
        }
        , licenseId () {
            return this.getLicenseGetter.id || null
        }
        , licenseEmployeeCount () {
            return this.getLicenseGetter.license_employees_count || 0
        }
        , daysEmployees () {
            return this.getLicenseGetter.license_employees ? this.arrayColumn(this.getLicenseGetter.license_employees, 'days') : null
        }
        , daysEmployeesFlatten () {
            return this.daysEmployees? this.arrayColumn(this.arrayFlat(this.daysEmployees), 'status') : null
        }
        , daysEmployeeInclude () {
            return (state) => {
                return this.daysEmployeesFlatten ? this.daysEmployeesFlatten.includes(state) : false
            }
        }
        , tickets () {
            return this.getLicenseGetter.tickets || false
        }
        , ...mapGetters('permisosSindicalesV2License' ,[
            'getLicenseGetter'
        ])
    }
    , async beforeMount () {
        await this.getLicenseAction({ id: this.id })
    }
    , methods: {
        ...mapActions('permisosSindicalesV2License', [
            'getLicenseAction'
        ])
    }
})