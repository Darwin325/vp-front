// ## debe estar autenticado para ello se usa el middleware
import auth from '@/middleware/auth'

// ## rutas

const permisosSindicalesRequestV2Routes = [
    {
        path: '/requests-gestor-impuestos'
        , name: 'request-of-gestor-impuestos'
        , component: () => import('@/views/modules/permisos-sindicales/requests/v2/index.vue')
        , props: route => ({ query: route.query })
        , meta: {
            middleware: [auth]
            , roles: [
                'gestor-impuestos'
            ]
        }
    }
]

export {
    permisosSindicalesRequestV2Routes
}