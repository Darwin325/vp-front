import { defineComponent } from 'vue'
import { mapGetters, mapActions } from 'vuex'
import _ from 'lodash'

export default defineComponent ({
    name: 'WorkerData'
    , data: () => ({
        processing_employees_by_search: true
        , selected_employee: null
        , processing_search_employee: false
        , search: ''
    })
    , computed: {
        ...mapGetters('modOhAnalyst', [
            'getEmployeesBySearch'
        ])
    }
    , async beforeMount() {
        await this.getEmployees()
    }
    , watch: {
        search: _.debounce(function () {
            this.processing_search_employee = false
        }, 3000)

        , async processing_search_employee (value) {
            if (!value) await this.getEmployees()
        }
    }
    , methods: {
        ...mapActions('modOhAnalyst', [
            'actGetEmployeesBySearch'
        ])
        , async getEmployees () {
            this.processing_employees_by_search = true
            await this.actGetEmployeesBySearch({ search: this.search }).finally(() => this.processing_employees_by_search = false)
        }
        , searchEmployee (search) {
            if (!search) return
            this.processing_search_employee = true
            this.search = search
        }
        , selectEmployee (employee) {
            if (!employee) return
            this.$emit('change:employee', employee)
        }
    }
})