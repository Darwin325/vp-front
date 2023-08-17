import { defineComponent } from 'vue'
import { mapGetters } from 'vuex'
import _ from 'lodash'

export default defineComponent ({
    name: 'approval'
    , data: () => ({
        // processing: true
    })
    , computed: {
        headerImgRight() {
            return this.backendPath.concat('/modules/common/img/logo.png')
        }
        , headerCaption() {
            return window.location.host || ''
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
        , licenseArrayColumn () {
            return (attribute  = '', key = '') =>  {
               return this.getLicenseGetter[attribute] ? this.arrayColumn(this.getLicenseGetter[attribute], key) : []
            }
        }
        , flatten () {
            return (array ,key = '') => {
                return this.arrayColumn(this.arrayFlat(array), key)
            }
        }
        , include () {
            return (array, key = '') =>  {
                return array.includes(key)
            }
        }
        , tickets () {
            return this.getLicenseGetter.tickets || false
        }
        , licenseEmployeeFilterDays () {
            return (state = '') => {
                return this.licenseEmployee.filter(({ days }) => {
                    return days.find(({ status }) => status === state)
                })
            }
        }
        , licenseEmployeeMapDays () {
            return (filter, state = '') => {
                return filter.map((result) => {
                    let item = JSON.parse(JSON.stringify(result))
                    item.days = result.days.filter(({ status }) => status === state)
                    return item
                })
            }
        }
        , canBeDownloaded () {
            const states = this.flatten(this.licenseArrayColumn('license_employees', 'days'), 'status')
            const permit = ['approved', 'rejected', 'closed']
            return !!(states.filter((item) => permit.indexOf(item) !== -1)).length
        }
        , canSee () {
            return !!this.canBeDownloaded
        }
        , businessPartner () {
           return  {
               name: this.getLicenseGetter.bp ? this.getLicenseGetter.bp.name : '< Business Partner >'
               , role: this.getLicenseGetter.bp ? (this.getLicenseGetter.bp.core_role ? this.getLicenseGetter.bp.core_role.name : '< Business Partner >') : '< Business Partner >'
               , society: this.getLicenseGetter.bp ? (this.getLicenseGetter.bp.society ? this.getLicenseGetter.bp.society.name : '< Bavaria >') : '< Bavaria >'
               , signature: this.getLicenseGetter.bp ? this.backendPath.concat(this.getLicenseGetter.bp.signature) : '#'
           }
        }
        , ...mapGetters('permisosSindicalesV2License' , [
            'getLicenseGetter'
        ])
    }
})