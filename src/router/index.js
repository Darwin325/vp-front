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
 * Demands
 */
import AllDemands from '../views/demands/AllDemands.vue'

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
  /**
   * Demands
   */
  {
    path: '/solicitudes',
    name: 'AllDemands',
    component: AllDemands
  },

]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

export default router
