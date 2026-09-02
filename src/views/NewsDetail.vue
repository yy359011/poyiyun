<template>
  <div class="news-detail-page">
    <!-- 顶部导航（与首页共享） -->
    <HeaderNav />

    <!-- Banner + 面包屑 -->
    <section class="nd-banner" :style="{ backgroundImage: `url(${bannerImg})` }">
      <div class="yzp-container">
        <h2 class="nd-banner-title">动态资讯</h2>
        <p class="nd-banner-sub">实时掌握行业政策、产品动态与实践案例</p>
        <nav class="nd-breadcrumbs" aria-label="面包屑">
          <router-link to="/" class="bc-item">首页</router-link>
          <span class="bc-sep">/</span>
          <router-link to="/#news" class="bc-item">动态资讯</router-link>
          <span class="bc-sep">/</span>
          <span class="bc-current">{{ getCatLabel(item!.category) }}</span>
        </nav>
      </div>
    </section>

    <article class="nd-article">
      <div class="yzp-container">
        <!-- 头部：标题 + 发布日期 + 分隔线 -->
        <header class="nd-header">
          <h1 class="nd-title">{{ item!.title }}</h1>
          <div class="nd-meta">
            <span>发布时间：{{ item!.date }}</span>
            <span v-if="item!.source" class="nd-source">来源：{{ item!.source }}</span>
          </div>
          <div class="nd-divider"></div>
        </header>

        <!-- 正文 -->
        <div class="nd-body" v-html="item!.content"></div>

        <!-- 底部翻页 -->
        <footer class="nd-footer">
          <router-link
            v-if="prevItem"
            :to="`/news/${prevItem.id}`"
            class="nd-nav nd-prev"
          >
            <el-icon><ArrowLeft /></el-icon>
            <div class="nv-text">
              <div class="nv-label">上一篇</div>
              <div class="nv-title">{{ prevItem.title }}</div>
            </div>
          </router-link>
          <div v-else class="nd-nav nd-prev disabled">
            <el-icon><ArrowLeft /></el-icon>
            <div class="nv-text"><div class="nv-label">已是第一篇</div></div>
          </div>

          <router-link
            v-if="nextItem"
            :to="`/news/${nextItem.id}`"
            class="nd-nav nd-next"
          >
            <div class="nv-text">
              <div class="nv-label">下一篇</div>
              <div class="nv-title">{{ nextItem.title }}</div>
            </div>
            <el-icon><ArrowRight /></el-icon>
          </router-link>
          <div v-else class="nd-nav nd-next disabled">
            <div class="nv-text"><div class="nv-label">已是最后一篇</div></div>
            <el-icon><ArrowRight /></el-icon>
          </div>
        </footer>
      </div>
    </article>

    <!-- 页脚 -->
    <FooterSection />

    <!-- 预约演示弹窗 -->
    <DemoBookingDialog v-model="demoDialogVisible" />

    <!-- 右下角悬浮操作条 -->
    <FloatContactWidget />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRoute } from 'vue-router';
import HeaderNav from '../components/HeaderNav.vue';
import FooterSection from '../components/FooterSection.vue';
import DemoBookingDialog from '../components/DemoBookingDialog.vue';
import FloatContactWidget from '../components/FloatContactWidget.vue';
import { newsList, getCatLabel } from '../data/news';
import bannerImg from '../images/screen.png';

const route = useRoute();
const demoDialogVisible = ref(false);
const id = Number(route.params.id);

const item = computed(() => newsList.find((n) => n.id === id) || null);

const prevItem = computed(() => {
  const idx = newsList.findIndex((n) => n.id === id);
  return idx > 0 ? newsList[idx - 1] : null;
});

const nextItem = computed(() => {
  const idx = newsList.findIndex((n) => n.id === id);
  return idx >= 0 && idx < newsList.length - 1 ? newsList[idx + 1] : null;
});
</script>

<style scoped>
.news-detail-page {
  background: #fff;
  min-height: calc(100vh - 72px);
}

/* Banner */
.nd-banner {
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  height: 350px;
  color: #fff;
  position: relative;
  overflow: hidden;
}

.nd-banner::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(10, 25, 50, 0.75) 0%, rgba(26, 86, 219, 0.55) 60%, rgba(59, 130, 246, 0.45) 100%);
  pointer-events: none;
}

.nd-banner .yzp-container {
  position: relative;
  z-index: 1;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding-bottom: 40px;
}

.nd-banner-title {
  font-size: 38px;
  font-weight: 800;
  letter-spacing: 2px;
  margin: 0 0 12px;
}

.nd-banner-sub {
  font-size: 15px;
  color: rgba(255, 255, 255, 0.75);
  letter-spacing: 1px;
  margin: 0 0 28px;
}

/* 面包屑 */
.nd-breadcrumbs {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  margin-top: 32px;
}

.bc-item {
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  transition: color 0.2s;
}

.bc-item:hover { color: #fff; }

.bc-sep { color: rgba(255, 255, 255, 0.45); }

.bc-current {
  color: #fff;
  font-weight: 600;
  max-width: 420px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  vertical-align: bottom;
}

/* 文章容器 */
.nd-article {
  padding: 56px 0 80px;
}

/* 头部 */
.nd-header {
  text-align: center;
  padding: 0 0 32px;
  margin-bottom: 32px;
}

.nd-title {
  font-size: 30px;
  font-weight: 700;
  color: #1a1a1a;
  line-height: 1.6;
  letter-spacing: 0.5px;
  margin: 0 0 18px;
}

.nd-meta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  font-size: 14px;
  color: #999;
}

.nd-source { margin-left: 4px; }

.nd-divider {
  height: 1px;
  background: #e8e8e8;
  margin-top: 28px;
}

/* 正文 — 朴素排版，不做标题样式 */
.nd-body {
  font-size: 15px;
  line-height: 2;
  color: #333;
  padding: 0 20px;
}

.nd-body :deep(p) {
  margin: 14px 0;
  text-indent: 2em;
}

/* 底部翻页 */
.nd-footer {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-top: 60px;
  padding-top: 32px;
  border-top: 1px solid #e8e8e8;
}

.nd-nav {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px 12px;
  color: #333;
  text-decoration: none;
  transition: color 0.2s;
}

.nd-nav:hover:not(.disabled) { color: #1a56db; }
.nd-nav.disabled { opacity: 0.4; cursor: default; }

.nd-prev { flex-direction: row; }
.nd-next { flex-direction: row-reverse; text-align: right; }

.nv-text { min-width: 0; flex: 1; }
.nv-label { font-size: 12px; color: #999; margin-bottom: 4px; }
.nv-title {
  font-size: 14px;
  color: #333;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 响应式 */
@media screen and (max-width: 768px) {
  .nd-banner { height: 260px; }
  .nd-banner-title { font-size: 26px; letter-spacing: 1px; }
  .nd-banner-sub { font-size: 13px; margin-bottom: 20px; }
  .bc-current { max-width: 200px; }
  .nd-article { padding: 32px 0 60px; }
  .nd-title { font-size: 22px; }
  .nd-body { padding: 0 4px; }
  .nd-footer { grid-template-columns: 1fr; }
}
</style>
