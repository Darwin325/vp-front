import Vue from 'vue'
import VueRouter from 'vue-router'
import HomeLogin from '../views/login/HomeLogin.vue'
import Hello from '../components/HelloWorld.vue'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'HomeLogin',
    component: HomeLogin
  },
  {
    path: '/hello',
    name: 'Hello',
    component: Hello
  },
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

export default router
