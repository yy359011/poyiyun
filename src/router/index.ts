import { createRouter, createWebHashHistory } from 'vue-router';
import HomePage from '../views/HomePage.vue';
import NewsDetail from '../views/NewsDetail.vue';

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: HomePage },
    { path: '/news/:id', name: 'news-detail', component: NewsDetail },
  ],
  scrollBehavior(to) {
    // 详情页直接滚到顶部；首页 hash 锚点交给浏览器默认处理
    if (to.name === 'home' && to.hash) return false;
    return { top: 0 };
  },
});

export default router;
