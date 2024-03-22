import { defineComponent } from 'vue'
import { mapGetters } from 'vuex'
import _ from 'lodash'

export default defineComponent ({
    name: 'approval'
    , props: {
        isEdit: {
            type: Boolean
            , required: false
            , default: false
        }
        , objectEdit: {
            type: Array
            , required: false
            , default: () => ([])
        }
    }
    , data: () => ({
        showImgLeft: true
    })
    , computed: {
         headerImgLeft () {
             return this.backendPath.concat(`/modules/permisos-sindicales/letters/societies/${this.businessPartner.society}_.png`)
         }
        ,headerImgRight() {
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
            const { site } =  this.getLicenseGetter.petitioner || {}
            return site ? (site.city ? this.capitalizeText(site.city.name) :'<Petitioner city>') : '<Petitioner city>'
        }
        , filingDay () {
            return this.getLicenseGetter.statusDate || this.get_today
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
        , countDaysType () {
             return (array, key = 'rejected') => {
                 return array.reduce((count, valor) => {
                     if (valor === key) return count + 1
                     return count
                 }, 0)
             }
        }
        , canBeDownloaded () {
            const states = this.flatten(this.licenseArrayColumn('license_employees', 'days'), 'status')
            const permit = ['approved', 'rejected', 'closed']
            return !!(states.filter((item) => permit.indexOf(item) !== -1)).length || this.canWithCode('aprobador')
        }
        , getResponseTicketEventToCreate () {
            const tickets = this.licenseArrayColumn('license_employees', 'ticket')
            let result = false
            tickets.forEach(({ audits }) => {
                const response = audits.length > 0 ? audits[audits.length - 1] : false
                result = (response && ((response['event'] ?? null) === 'created' && (response['state'] ?? null) === 'rejected'))
            })
            return result
        }
        , getLastRegisterToAudit () {
             return (array) => {
                 const response = array.length > 0 ? array[array.length - 1] : false
                 return (response && ((response['event'] ?? null) === 'created' && (response['state'] ?? null) === 'rejected')) ? '(limite pactado en la convención colectiva de trabajo)' : ''
             }
        }
        , businessPartner () {
           return  {
               name: this.getLicenseGetter.bp ? this.getLicenseGetter.bp.name : '< Business Partner >'
               , role: this.getLicenseGetter.bp ? (this.getLicenseGetter.bp.core_role ? this.getLicenseGetter.bp.core_role.name : '< Business Partner >') : '< Business Partner >'
               , society: this.getLicenseGetter.bp ? (this.getLicenseGetter.bp.society ? this.getLicenseGetter.bp.society.name : '< Bavaria >') : '< Bavaria >'
               , signature: this.getLicenseGetter.bp ? this.backendPath.concat(this.getLicenseGetter.bp.signature) : '#'
           }
        }
        , getFirstCoreEmployee () {
            return _.head(this.licenseEmployee) || {}
        }
        , getDay () {
            return this.getFirstCoreEmployee.days ? this.getFirstCoreEmployee.days.at(-1).day : this.get_today
        }
        , ...mapGetters('permisosSindicalesV2License' , [
            'getLicenseGetter', 'getIsAvailableTickets'
        ])
        /**
         * SI es editable
         */
        , isEditInclude () {
            return (array = []) => {
                return array.some(value => value !== null)
            }
        }
        , isEditFilterDays () {
            return (days = '') => {
                return this.objectEdit.filter((item) => item[days] !== null)
            }
        }
        , comments () {
            const result = this.getLicenseGetter.lic_comments.map(comment => comment.text)
            return result.join(' ')
        }
    }
    , methods: {
        handleImgErrorLeft () {
            this.showImgLeft = false
        }
    },
})