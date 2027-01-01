import { createRouter, createWebHistory } from 'vue-router'
import TheContainer from '@/containers/TheContainer.vue'
import HomeView from '@/views/HomeView.vue'
import ArticleView from '@/views/ArticleView.vue'
import PostListView from '@/views/PostListView.vue'
import AboutView from '@/views/AboutView.vue'
import ContactView from '@/views/ContactView.vue'
import ServicesView from '@/views/ServicesView.vue'
import PortfolioView from '@/views/PortfolioView.vue'
import AiView from '@/views/AiView.vue'
import ShareView from '@/views/ShareView.vue'

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition // bấm Quay lại / Tiến: về đúng chỗ cũ
    if (to.hash) return { el: to.hash, top: 70 }
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      component: TheContainer,
      children: [
        { path: '', component: HomeView },
        { path: 'lien-he', component: ContactView },
        { path: 'thu-vien', component: PostListView },
        { path: 'tin-tuc', component: PostListView },
        { path: 'thu-vien/:slug', component: ArticleView },
        { path: 'tin-tuc/:slug', component: ArticleView },
        { path: 'gioi-thieu', component: AboutView },
        { path: 'gioi-thieu/ve-kpat', redirect: '/gioi-thieu' },
        { path: 'dich-vu/:path(.*)*', component: ServicesView },
        { path: 'du-an/:slug?', component: PortfolioView },
        { path: 'ai', component: AiView },
        { path: 'goc-chia-se', redirect: '/goc-chia-se/kinh-nghiem' },
        { path: 'goc-chia-se/kinh-nghiem/:slug?', component: ShareView }

      ]
    }
  ]
})