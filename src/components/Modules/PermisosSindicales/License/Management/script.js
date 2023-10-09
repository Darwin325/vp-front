import { defineComponent } from 'vue'
import { mapActions, mapGetters } from 'vuex'

export default defineComponent ({
    name: 'Management'
    , props: {
         beginRetraction: {
            type: Boolean
            , required: false
            , default: false
        }
    }
    , components: {
        VuePagination: () => import('laravel-vue-pagination')
    }
    , computed: {
        ...mapGetters('permisosSindicalesV2License', [
            'traceabilityGetter'
            , 'processingTraceabilityGetter'
        ])
        , fields () {
            return [
                {
                    key: 'selected'
                    , label: ''
                    , sortable: false
                }
                , {
                    key: 'collaborator_name'
                    , label: 'Colaborador'
                    , sortable: false
                }
                , {
                    key: 'management'
                    , label: 'Gestión del permiso'
                    , sortable: false
                }
                , {
                    key: 'updated_at'
                    , label: 'Fecha y hora'
                    , sortable: false
                }
            ]
        }
        , id () {
            return Number(this.$route.params.id || 0)
        }
        , formatUpdateAt () {
            return (date = '') => {
                return date ? this.$moment(date).format('DD [de] MMMM [de] YYYY [-] h:m A') : 'Pendiente'
            }
        }
        , formatStateManagement () {
            return ({ status, modified_employee_name, modified_employee_profile, is_automatic_approval }) => {
                const list = {
                    approved: is_automatic_approval ? 'Aprobación automatica' : `Aprobado por ${modified_employee_name} (${modified_employee_profile})`
                    , pending: 'Pendiente'
                    , rejected: `Rechazado por ${modified_employee_name} (${modified_employee_profile})`
                    , retraction: 'Retractación del permiso'
                }
                return list[status] ? list[status] : '<Sin Estado>'
            }
        }
    }
    , async beforeMount () {
        await this.getTraceabilityAction({ id: this.id })
    }
    , watch: {
        beginRetraction () {
            if(this.beginRetraction === false) this.$refs.tableManagement.clearSelected()
        }
    }
    , methods: {
        ...mapActions('permisosSindicalesV2License', [
            'getTraceabilityAction'
        ])
        , async changePage(page = 1) {
            await this.getTraceabilityAction({ id: this.id, data: { page }})
        }
        , onRowSelected (items) {
            this.$emit('selected:collaborator', items)
        }
    }
})