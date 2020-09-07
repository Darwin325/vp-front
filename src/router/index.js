import Vue from 'vue'
import VueRouter from 'vue-router'

/**
 * Login
 */
import HomeLogin from '../views/login/HomeLogin.vue'

/**
 * On boarding
 */
import HomeOnboarding from '../views/onboarding/HomeOnboarding.vue'

/**
 * New Request
 */
import HomeRequest from '../views/newRequest/HomeRequest.vue'

Vue.use(VueRouter)

const routes = [
  /**
   * Login
   */
  {
    path: '/',
    name: 'HomeLogin',
    component: HomeLogin
  },
  /**
   * On boarding
   */
  {
    path: '/on-boarding',
    name: 'HomeOnboarding',
    component: HomeOnboarding
  },
  {
    path: '/homerequest',
    name: 'HomeRequest',
    component: HomeRequest
  },
  
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

export default router
