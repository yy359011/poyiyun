<template>
  <section id="news" class="news-section">
    <div class="yzp-container">
      <!-- 区域标题 -->
      <div class="section-header">
        <div class="section-tag">
          <el-icon><Bell /></el-icon>
          <span>动态资讯</span>
        </div>
        <h2 class="section-title">发现最新的行业动态</h2>
      </div>

      <!-- 分类 Tab -->
      <div class="news-tabs">
        <button
          v-for="tab in tabs"
          :key="tab.key"
          :class="['tab-item', { active: activeTab === tab.key }]"
          @click="activeTab = tab.key"
        >
          {{ tab.label }}
        </button>
      </div>

      <!-- 资讯卡片网格 -->
      <div class="news-grid">
        <router-link
          v-for="item in filteredNews"
          :key="item.id"
          :to="`/news/${item.id}`"
          class="news-card"
        >
          <div class="nc-meta">
            <span :class="['nc-cat', 'cat-' + item.category]">
              {{ getCatLabel(item.category) }}
            </span>
            <span class="nc-date">
              <el-icon><Calendar /></el-icon>
              {{ item.date }}
            </span>
          </div>
          <h3 class="nc-title">{{ item.title }}</h3>
          <p class="nc-excerpt">{{ item.excerpt }}</p>
          <div class="nc-foot">
            <span class="nc-source">{{ item.source }}</span>
            <span class="nc-more">
              阅读全文
              <el-icon><ArrowRight /></el-icon>
            </span>
          </div>
        </router-link>
      </div>

      <!-- 底部加载更多 -->
      <div v-if="filteredNews.length > defaultCount" class="news-more">
        <a href="javascript:void(0)" class="more-btn" @click.prevent="toggleShowAll">
          {{ showAll ? '收起' : '加载更多' }}
          <el-icon><component :is="showAll ? 'CaretTop' : 'ArrowDown'" /></el-icon>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { newsList, getCatLabel } from '../data/news';

const tabs = [
  { key: 'all', label: '全部' },
  { key: 'policy', label: '政策法规' },
  { key: 'product', label: '产品动态' },
  { key: 'industry', label: '行业洞察' },
];

const activeTab = ref('all');
const showAll = ref(false);
const defaultCount = 4;

const filteredNews = computed(() => {
  const list = activeTab.value === 'all'
    ? newsList
    : newsList.filter((n) => n.category === activeTab.value);
  return showAll.value ? list : list.slice(0, defaultCount);
});

const toggleShowAll = () => {
  showAll.value = !showAll.value;
};

watch(activeTab, () => {
  showAll.value = false;
});
</script>

<style scoped>
.news-section {
  padding: 80px 0;
  background: var(--bg-page);
}

/* Tab */
.news-tabs {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-bottom: 32px;
  flex-wrap: wrap;
}

.tab-item {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-secondary);
  background: #ffffff;
  border: 1px solid rgba(13, 83, 214, 0.12);
  border-radius: var(--radius-pill);
  padding: 8px 20px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.tab-item:hover {
  color: var(--primary-color);
  border-color: rgba(13, 83, 214, 0.35);
}

.tab-item.active {
  background: var(--primary-gradient);
  color: #ffffff;
  border-color: transparent;
  box-shadow: 0 4px 14px rgba(13, 83, 214, 0.3);
}

/* 卡片网格 */
.news-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.news-card {
  background: linear-gradient(135deg, #ffffff 0%, #f2f6ff 100%);
  border: 1px solid rgba(13, 83, 214, 0.2);
  border-radius: var(--radius-lg);
  padding: 28px;
  transition: all 0.25s ease;
  display: flex;
  flex-direction: column;
  cursor: pointer;
  color: inherit;
  text-decoration: none;
}

.news-card:hover {
  border-color: rgba(13, 83, 214, 0.25);
  box-shadow: 0 12px 32px rgba(13, 83, 214, 0.1);
  transform: translateY(-3px);
}

.nc-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
  flex-wrap: wrap;
}

.nc-cat {
  font-size: 11px;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: var(--radius-pill);
  letter-spacing: 0.3px;
}

.cat-policy { background: rgba(24, 144, 255, 0.12); color: #1677ff; }
.cat-product { background: rgba(82, 196, 26, 0.12); color: #389e0d; }
.cat-industry { background: rgba(250, 140, 22, 0.12); color: #d46b08; }

.nc-date {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: var(--text-muted);
}

.nc-date .el-icon { font-size: 13px; }

.nc-title {
  font-size: 20px;
  font-weight: 750;
  color: var(--text-title);
  line-height: 1.45;
  margin-bottom: 12px;
  letter-spacing: -0.2px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.nc-excerpt {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.75;
  flex: 1;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: 16px;
}

.nc-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 14px;
  border-top: 1px dashed rgba(13, 83, 214, 0.1);
}

.nc-source {
  font-size: 12px;
  color: var(--text-muted);
}

.nc-more {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 13px;
  font-weight: 600;
  color: var(--primary-color);
  transition: gap 0.2s;
}

.news-card:hover .nc-more {
  gap: 6px;
}

/* 底部加载更多 */
.news-more {
  text-align: center;
  margin-top: 36px;
}

.more-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 600;
  color: var(--primary-color);
  text-decoration: none;
  padding: 10px 24px;
  border: 1px solid rgba(13, 83, 214, 0.25);
  border-radius: var(--radius-pill);
  transition: all 0.25s ease;
}

.more-btn:hover {
  background: var(--primary-gradient);
  color: #ffffff;
  border-color: transparent;
  box-shadow: 0 6px 20px rgba(13, 83, 214, 0.3);
  gap: 10px;
}

/* 响应式 */
@media screen and (max-width: 768px) {
  .news-section { padding: 48px 0; }
  .news-grid { grid-template-columns: 1fr; }
  .tab-item { padding: 6px 14px; font-size: 13px; }
}
</style>
