import {
    defineComponent
} from 'vue'

export default defineComponent ({
    name: 'TableFilter'
    , data: () => ({
        selectTicketType: null
        , selectManagement: null
        , selectTypeManagement: null
    })
    , computed: {
        // ## VALOR INCIAL POR DEFECTO PARA LOS SELECTORES
        optionDefault () {
          return  {
              value: null
              , text: 'Selecciona una opción'
              , disabled: true
          }
        }
        // ## OPCIONES DE LOS TIPOS DE TIQUETES
        , optionsTicketType () {
            const values = [
                {
                    value: 'Nacional'
                    , text: 'Nacionales'
                }
                , {
                    value: 'Internacional'
                    , text: 'Internacionales'
                }
            ]
            return this.setSelectors(values)
        }
        // ## OPCIONES DE LAS GESTIONES DE TIQUETES
        , optionsManagement () {
            const values = [
                {
                    value: 'closed'
                    , text: 'Gestionados'
                }
                , {
                    value: 'pending'
                    , text: 'Sin gestionar'
                }
            ]
            return this.setSelectors(values)
        }
        // ## OPCIONES DE QUIEN GESTIONA LOS PERMISOS
        , optionsTypeManagement () {
            const values = [
                {
                    value: 'automatic'
                    , text: 'Automática'
                }
                , {
                    value: 'by-approver'
                    , text: 'Por aprobador'
                }
            ]
            return this.setSelectors(values)
        }
    }
    , methods: {
        // ## RECIBE Y RETORNA LOS VALORES DE LOS SELECTORES
         setSelectors (values =  []) {
             return [this.optionDefault, ...values]
         }
         // ## LIMPIA TODOS LOS FILTROS EN CASO DE QUE ESTEN SELECCIONADOS
        , clearFilters () {
            const values = [
                 this.selectTicketType
                 , this.selectManagement
                 , this.selectTypeManagement
             ]
            const result = values.some(value => !!value)
            if (result) {
                this.selectTicketType = null
                this.selectManagement = null
                this.selectTypeManagement = null
                this.emitEvent()
            }
        }
        // ## EMITE LOS EVENTOS DEL CAMBIO AL PADRE
        , emitEvent () {
             const values = {
                 types_of_approvals: this.selectTicketType
                 , ticket_management: this.selectManagement
                 , type_of_approval: this.selectTypeManagement
             }
             this.$emit('update:selects', values)
        }
        // ## ASIGNA EL VALOR A EL VALOR DE VUE QUE SE PASE
        , setValueToRoute(key = '', value = '') {
             this[key] = value
        }
        // ## VALIDA LA RUTA Y ASIGNA LOS VALORES CORRESPONDIENTES
        , validRoute () {
            const keys = {
                types_of_approvals: 'selectTicketType'
                , ticket_management: 'selectManagement'
                , type_of_approval: 'selectTypeManagement'
            }
            const params = Object.entries(this.$route.query || {})
            params.forEach(([key, value]) => {
                keys[key] && this.setValueToRoute(keys[key],value)
            })
        }
    }
    , mounted () {
      this.validRoute()
    }
})