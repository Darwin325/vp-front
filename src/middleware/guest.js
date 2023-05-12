export default function guest({ /*to*/ next, router}) {
    if (
        localStorage.getItem('user')
    ) {
        const user = localStorage.getItem('userData')
        if (
            user !== 'undefined'  || user !== undefined
        ) {
            return router.push({ name: 'HomeOnboarding' })
        }

    }
    return next()
}