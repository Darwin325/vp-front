/*
   middleware
 */
import auth from '@/middleware/auth'

/*
    components
 */
import create from '@/views/modules/health-tracker/V2/sve/diagnostics-register/create.vue'

const module = '/sve/diagnostics-register'

const healthTrackerSVEDiagnosticsRegister = [
    {
        path: module.concat('employee/:employee_id/create')
        , name: 'sveDiagnosticsRegisterCreate'
        , component: create
        , meta: {
            middleware: [auth]
            , roles: [
                'oh-specialist'
                , 'oh-analyst'
            ]
        }
    }
]

export default healthTrackerSVEDiagnosticsRegister