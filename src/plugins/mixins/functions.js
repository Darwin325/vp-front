const {
    mapState
} = require('vuex')
module.exports = {
    computed: {
        // get current day
        get_today () {
            return this.get_year+'-'+(this.get_mont)+'-'+this.get_day
        },
        /***
         * Obtener el dia
         **/
        get_day() {
            return (new Date().getDate())
        },
        /***
         * Obtener el año
         **/
        get_year () {
            return (new Date().getFullYear())
        },
        // get current mont
        get_mont () {
            return (new Date().getMonth()+1)
        },
        /***
         * mostrar pop ups una sola vez al dia
         ***/
        show_pop_ups () {
            this.valid_pop_ups()
            const storage = JSON.parse(localStorage.getItem('pop_ups_' + this.user.id))
            return storage.show
        },
        /***
         * Obtener el usuaruario logueqado
         **/
        ...mapState('modCore',
            ['user']
        ),
    },
    methods: {
        // show modal of x name
        showModal (name = '') {
            this.$refs[name].show()
        },
        // hide modal of x name
        hideModal (name = '') {
            this.$refs[name].hide()
        },
        // toggle modal of x name
        toggleModal (name = '', id_button = '') {
            this.$refs[name].toggle(`#${id_button}`)
        },
        // get name mont when parse key (1-12)
        get_mont_name(key= 0) {
            const values = {
                1: 'Enero',
                2: 'Febrero',
                3: 'Marzo',
                4: 'Abril',
                5: 'Mayo',
                6: 'Junio',
                7: 'Julio',
                8: 'Agosto',
                9: 'Septiembre',
                10: 'Octubre',
                11: 'Noviembre',
                12: 'Diciembre'
            }
            if (values[key]) {
                return values[key]
            }
            return '¡Lo sentemos!, mala información'
        },
        /***
         * Validar si el usuario logueado tiene el rol separados por |
         ***/
        can(id_roles = '|') {
            const roles = id_roles.split('|')
            return roles.includes(this.user.core_role_id.toString())
        },
        /**
         * VALIDAR EL ROL CON EL NOMBRE QUE SE INGRESA
         **/
        is_role(code = '') {
            const { core_role_code } = this.user
            return code === core_role_code
        },
        /***
         * obtener la diferencia de fecha
         ***/
        get_date_difference (started_date = '', end_date = '', type = 'days') {
            const started = started_date ? new Date(started_date) : new Date()
            const end = end_date ? new Date(end_date) : started
            const values = {
                days: this.difference_day,
                months: this.difference_months,
                hours: this.difference_hours
            }
            if (values[type]) {
                return values[type](started, end)
            }
            return '¡Lo siento!, el tipo de diferencia aun no es soportada'
        },
        /***
         * retorna la diferencia de las hora entre fechas
         ***/
        difference_hours (started_date = new Date(), end_date= new Date()) {
            let difference = (started_date.getTime() - end_date.getTime()) / 1000
            difference /= (60 * 60)
            return Math.abs(Math.round(difference))
        },
        /***
         * retorna los dias
         ***/
        difference_day(started_date = new Date(), end_date= new Date()) {
            const difference = Math.abs(started_date.getTime() - end_date.getTime())
            return Math.ceil(difference/(1000 * 3600 * 24))
        },
        /***
         * retorna los meses
         ***/
        difference_months(started_date= new Date(), end_date= new Date()) {
            return Math.abs((started_date.getFullYear() - end_date.getFullYear()) * 12)
        },
        /***
         * valida si el pop ups fue mostrado el dia actual, de ser asi no debe mostrarse
         ***/
        valid_pop_ups() {
            const key = 'pop_ups_' + this.user.id
            if(localStorage.getItem(key)) {
                const storage = JSON.parse(localStorage.getItem(key))
                if (this.get_today <= storage.last_time) {
                    if (storage.views !== 0 || storage.views === 0) {
                        return localStorage.setItem(key, JSON.stringify({
                            last_time: this.get_today,
                            views: 0,
                            show: false
                        }))
                    }
                }
                if (this.get_today > storage.last_time) {
                    return localStorage.setItem(key, JSON.stringify({
                        last_time: this.get_today,
                        views: 1,
                        show: true
                    }))
                }
            } else {
                return localStorage.setItem(key, JSON.stringify({
                    last_time: this.get_today,
                    views: 1,
                    show: true
                }))
            }
        },
        /***
         * Valida si exite en la lista de roles que recibe
         ***/
        roleCan(...roles) {
            return roles.includes(this.user.core_role_id.toString())
        }
    }
}