import { createRouter, createWebHistory } from 'vue-router'
import TheContainer from '../containers/TheContainer.vue'
import HomeView from '../views/HomeView.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: TheContainer,
      children: [{ path: '', component: HomeView }]
    }
  ]
})
