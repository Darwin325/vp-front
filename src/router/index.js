import Vue from 'vue'
import VueRouter from 'vue-router'

/**
 * Login
 */
import HomeLogin from '../views/login/HomeLogin.vue'
import PwdRecovery from '../views/login/pwdRecovery.vue'
import PwdChange from '../views/login/pwdChange.vue'
import EmailRecovery from '../views/login/emailRecovery.vue'

/**
 * On boarding
 */

import HomeOnboarding from '../views/onboarding/HomeOnboarding.vue'

/**
 * Request
 */
import HomeRequest from '../views/requests/HomeRequest.vue'
import ConsulRequest from '../views/requests/consulRequest.vue'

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
import Absenteeism from '../views/freeUser/absenteeism.vue'

/**
 * Help
 */
import Help from '../views/help/homeHelp.vue'

/**
 * Profile Admin
 */
import Profile from '../views/login/profileAdmin.vue'

/**
 * Settle
 */
import Settle from '../views/settle/homeSettle.vue'

/**
 * Right Petition
 */
import RightPetition from '../views/responsibles/rightPetition.vue'

/**
 * Informer
 */
import Informer from '../views/informer/informer.vue'
import Forum from '../views/informer/forum.vue'

/**
 *
 *
 *
 * DISCIPLINARY PROCESSES
 *
 *
 *
 */
/**
 * HOME
 */
import HomeProcesses from '../views/processes/homeProcesses.vue'
import Process from '../views/processes/process.vue'
import ProcessDetail from '../views/processes/processDetail.vue'
import ProcessDashboard from '../views/processes/processDashboard.vue'
import AllProcess from '../views/processes/allProcess.vue'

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

  {
    path: '/pwdrecovery',
    name: 'PwdRecovery',
    component: PwdRecovery
  },

  {
    path: '/pwdchange',
    name: 'PwdChange',
    component: PwdChange
  },

  {
    path: '/emailrecovery',
    name: 'EmailRecovery',
    component: EmailRecovery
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
  {
    path: '/consulrequest/:id',
    name: 'ConsulRequest',
    component: ConsulRequest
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
    path: '/approverTks/:id',
    name: 'Approval',
    component: Approval
  },
  {
    path: '/approverSol/:id',
    name: 'Approver',
    component: Approver
  },

  /**
   * Free User
   */
  {
    path: '/freeuser/:cc',
    name: 'FreeUser',
    component: FreeUser
  },
  {
    path: '/inforequest/:id/:cc',
    name: 'InfoRequest',
    component: InfoRequest
  },
  {
    path: '/absenteeism/:id/:cc',
    name: 'absenteeism',
    component: Absenteeism
  },

  /**
  * Help
  */
  {
    path: '/help',
    name: 'help',
    component: Help
  },

  /**
   * Profile Admin
   */
  {
    path: '/profile',
    name: 'profile',
    component: Profile
  },

  /**
   * Settle
   */
  {
    path: '/settle',
    name: 'settle',
    component: Settle
  },

  /**
   * Right Petition
   */
  {
    path: '/rightpetition',
    name: 'rightpetition',
    component: RightPetition
  },

  /**
   * Informer
   */
  {
    path: '/informer',
    name: 'informer',
    component: Informer
  },

  {
    path: '/forum',
    name: 'forum',
    component: Forum
  },
  /**
   *
   *
   *
   * DISCIPLINARY PROCESSES
   *
   *
   *
   */
  {
    path: '/homeProcesses',
    name: 'homeProcesses',
    component: HomeProcesses
  },
  {
    path: '/process/:report/:id',
    name: 'process',
    component: Process
  },
  {
    path: '/processDetail/:id',
    name: 'processDetail',
    component: ProcessDetail
  },
  {
    path: '/processDashboard',
    name: 'ProcessDashboard',
    component: ProcessDashboard
  },
  {
    path: '/allProcess',
    name: 'allProcess',
    component: AllProcess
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
