import { defineComponent } from 'vue'
// import { mapGetters, mapActions } from 'vuex'
// import serverConfig from '@/services/config'

export default defineComponent ({
    name: 'DataTable'
    , props: {
        id: Number
    }
    , components : {
        // Pagination: () => import('laravel-vue-pagination')
    }
    , data: () => ({
        processing: false
    })
    , computed: {
        fields () {
            return [
                {
                    label: 'Diagnóstico'
                    , key: 'startDate'
                }
                , {
                    label: 'Tipo de enfermedad'
                    , key: 'endDate'
                }
                , {
                    label: 'Calificaciones'
                    , key: 'endDate1'
                }
                , {
                    label: 'Última calificación'
                    , key: 'endDate2'
                }
                , {
                    label: ''
                    , key: 'options'
                }
            ]
        }
        , columns () {
            return [
                {
                    startDate: 'Prueba'
                    , endDate: 'Prueba'
                    , endDate1: 'Prueba'
                    , endDate2: 'Prueba'
                    , id: 1
                }
                ,  {
                    startDate: 'Prueba'
                    , endDate: 'Prueba'
                    , endDate1: 'Prueba'
                    , endDate2: 'Prueba'
                    , id: 2
                }
                ,  {
                    startDate: 'Prueba'
                    , endDate: 'Prueba'
                    , endDate1: 'Prueba'
                    , endDate2: 'Prueba'
                    , id: 3
                }
            ]
        }
    }
    , watch: {
        id () {
           this.getData()
        }
    }
    , beforeMount () {
        this.getData()
    }
    , methods: {
         getData () {
             if (this.id < 1) return
             this.processing = true
             setTimeout(() => {
                 this.processing = false
             }, 9000)
         }
        ,edit ({ id }) {
            alert ('editar: '.concat(id))
        }
        , forget ({ id }) {
            alert ('eliminar: '.concat(id))
        }
        , changePage (page = 1) {
            if (page < 1) return
            alert(page)
        }
    }
})