module.exports = {
    computed: {
        // get current day
        get_today () {
            const today = new Date()
            return today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate()
        },
        // get current mont
        get_mont () {
            return (new Date().getMonth()+1)
        }
    },
    methods: {
        // show modal of x name
        showModal (name = "") {
            this.$refs[name].show()
        },
        // hide modal of x name
        hideModal (name = "") {
            this.$refs[name].hide()
        },
        // toggle modal of x name
        toggleModal (name = "", id_button = "") {
            this.$refs[name].toggle(`#${id_button}`)
        },
        // get name mont when parse key (1-12)
        get_mont_name(key= 0) {
            const values = {
                1: "Enero",
                2: "Febrero",
                3: "Marzo",
                4: "Abril",
                5: "Mayo",
                6: "Junio",
                7: "Julio",
                8: "Agosto",
                9: "Septiembre",
                10: "Octubre",
                11: "Noviembre",
                12: "Diciembre"
            }
            if (values[key]) {
                return values[key]
            }
            return "¡Lo sentemos!, mala información"
        }
    }
}