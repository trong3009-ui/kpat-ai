import { createRouter, createWebHistory } from 'vue-router'
import TheContainer from '../containers/TheContainer.vue'
import HomeView from '../views/HomeView.vue'
import ArticleView from '@/views/ArticleView.vue'

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior: (to) => (to.hash ? { el: to.hash, top: 70 } : { top: 0 }),
  routes: [
    {
      path: '/',
      component: TheContainer,
      children: [
        { path: '', component: HomeView },
        { path: 'thu-vien/:slug', component: ArticleView }
      ]
    }
  ]
})
