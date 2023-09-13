import auth from '@/views/modules/auth/sso/auth-sso.vue'

const sso = [
    {
        path: '/auth'
        , name: 'auth.sso'
        , component: auth
    }
    ,{
        path: '/auth/callback'
        , name: 'auth.sso.callback'
        , component: auth
        , props: route => ({ query: route.query })
    }
]

export {
    sso
}