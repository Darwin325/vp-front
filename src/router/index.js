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
import HomeRequest from '../views/requests/HomeRequest.vue'

/**
 * Demands
 */
import AllDemands from '../views/demands/AllDemands.vue'

/**
 * Dashboard 
 */
import Dashboard from '../views/dashboard/Dashboard.vue'

/**
 * Letter 
 */
import EditLetter from '../views/editLetter/homeLetter.vue'
import TemplateLetter from '../views/editLetter/TemplateLetter.vue'

/**
 * Approval 
 */
import Approval from '../views/approvals/HomeApproval.vue'
import Approver from '../views/approvals/approver.vue'

/**
 * Free User 
 */
import FreeUser from '../views/freeUser/freeUser.vue'
import InfoRequest from '../views/freeUser/infoRequest.vue'

/**
 * test
 */
import Test from '../views/test.vue'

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
   * Requests
   */
  {
    path: '/homerequest',
    name: 'HomeRequest',
    component: HomeRequest
  },
  /**
   * Demands
   */
  {
    path: '/solicitudes',
    name: 'AllDemands',
    component: AllDemands
  },
  /**
   * Dashboard
   */
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: Dashboard
  },

  /**
   * Letter
   */
  {
    path: '/editletter',
    name: 'EditLetter',
    component: EditLetter
  },
  {  
    path: '/templateletter',
    name: 'TemplateLetter',
    component: TemplateLetter    
  },

  /**
   * Approval
   */
  {
    path: '/approval',
    name: 'Approval',
    component: Approval
  },
  {
    path: '/approver',
    name: 'Approver',
    component: Approver
  },

  /**
   * Free User
   */
  {
    path: '/freeuser',
    name: 'FreeUser',
    component: FreeUser
  },
  {
    path: '/inforequest',
    name: 'InfoRequest',
    component: InfoRequest
  },

  /**
   * Test
   */
  {
    path: '/test',
    name: 'Test',
    component: Test
  },
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

export default router
