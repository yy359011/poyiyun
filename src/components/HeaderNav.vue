<template>
  <header id="header-nav" :class="['header-nav', { 'header-scrolled': isScrolled }]">
    <div class="yzp-container header-inner">
      <!-- 品牌 Logo -->
      <router-link to="/" class="brand-logo" id="nav-brand-logo">
        <div class="logo-icon-wrapper">
          <img :src="logoImg" alt="云智破 Logo" class="logo-img" />
        </div>
      </router-link>

      <!-- 导航链接 -->
      <nav class="nav-menu" id="nav-desktop-menu">
        <router-link
          v-for="item in navList"
          :key="item.href"
          :to="navTo(item.href)"
          :class="['nav-link', { 'nav-link-active': activeSection === item.href.substring(1) }]"
          :id="'nav-link-' + item.href.replace('#', '')"
        >
          {{ item.name }}
          <span v-if="item.isHot" class="nav-hot-badge">NEW</span>
        </router-link>
      </nav>

      <!-- 头部操作区与联系电话 -->
      <div class="header-actions">
        <div class="hotline-box" id="header-hotline">
          <el-icon class="hotline-icon"><PhoneFilled /></el-icon>
          <div class="hotline-text">
            <span class="hotline-label">全国咨询热线</span>
            <span class="hotline-number">400-820-9688</span>
          </div>
        </div>

        <!-- 移动端汉堡菜单 -->
        <button
          class="mobile-menu-btn"
          id="btn-mobile-menu"
          aria-label="打开菜单"
          @click="drawerVisible = true"
        >
          <el-icon :size="24"><Operation /></el-icon>
        </button>
      </div>
    </div>

    <!-- 移动端弹出抽屉 -->
    <el-drawer
      v-model="drawerVisible"
      title="云智破平台导航"
      direction="rtl"
      size="280px"
      custom-class="mobile-nav-drawer"
    >
      <div class="drawer-nav-list">
        <router-link
          v-for="item in navList"
          :key="item.href"
          :to="navTo(item.href)"
          class="drawer-nav-item"
          @click="drawerVisible = false"
        >
          <span>{{ item.name }}</span>
          <el-tag v-if="item.isHot" size="small" type="danger" effect="plain">NEW</el-tag>
        </router-link>
        <div class="drawer-action-wrap">
          <div class="drawer-phone">
            <el-icon><PhoneFilled /></el-icon>
            400-820-9688 (7×24h 专家支持)
          </div>
        </div>
      </div>
    </el-drawer>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue';
import { useRoute } from 'vue-router';
import { navList } from '../data/mockData';
import logoImg from '../images/logo.png';

const route = useRoute();
const isScrolled = ref(false);
const activeSection = ref('hero');
const drawerVisible = ref(false);

// 生成 RouterLink 的 to：首页 hash 锚点 or 详情页先回首页
const navTo = (href: string) => {
  if (route.name === 'home') return { path: '/', hash: href };
  return { path: '/', hash: href };
};

// 当路由切换到首页 + hash 时，等 DOM 渲染完再滚动
watch(
  () => route.fullPath,
  async () => {
    if (route.name === 'home' && route.hash) {
      await nextTick();
      const el = document.querySelector(route.hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }
);

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20;

  // Scroll spy detection
  const sections = ['hero', 'services', 'contact', 'news'];
  const scrollPosition = window.scrollY + 100;

  for (const section of sections) {
    const el = document.getElementById(section);
    if (el) {
      const top = el.offsetTop;
      const height = el.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        activeSection.value = section;
        break;
      }
    }
  }
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>

<style scoped>
.header-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 76px;
  background-color: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(228, 231, 237, 0.7);
  z-index: 1000;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.header-scrolled {
  height: 68px;
  background-color: rgba(255, 255, 255, 0.55);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  box-shadow: 0 4px 24px rgba(13, 83, 214, 0.1);
  border-bottom-color: rgba(255, 255, 255, 0.6);
}

.header-inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* 品牌 Logo 区域 */
.brand-logo {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  cursor: pointer;
}

.logo-icon-wrapper {
  width: 120px;
  height: 44px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.3s ease;
}

.brand-logo:hover .logo-icon-wrapper {
  transform: scale(1.05);
}

.logo-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.brand-text-wrap {
  display: flex;
  flex-direction: column;
}

.brand-name {
  font-size: 20px;
  font-weight: 800;
  color: #101c3d;
  letter-spacing: -0.5px;
  line-height: 1.2;
}

.brand-subname {
  font-size: 13px;
  font-weight: 600;
  color: var(--primary-color);
  margin-left: 4px;
}

.brand-tagline {
  font-size: 11px;
  color: var(--text-secondary);
  font-weight: 500;
  letter-spacing: 0.2px;
}

/* 导航链接 */
.nav-menu {
  display: flex;
  align-items: center;
  gap: 32px;
}

.nav-link {
  position: relative;
  font-size: 15px;
  font-weight: 500;
  color: var(--text-regular);
  padding: 8px 0;
  transition: color 0.2s ease;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.nav-link:hover {
  color: var(--primary-color);
}

.nav-link-active {
  color: var(--primary-color);
  font-weight: 600;
}

.nav-link-active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2.5px;
  background-color: var(--primary-color);
  border-radius: 2px;
}

.nav-hot-badge {
  font-size: 10px;
  background-color: #ff4d4f;
  color: #fff;
  padding: 1px 5px;
  border-radius: 10px;
  font-weight: 700;
  line-height: 1;
  transform: translateY(-4px);
}

/* 右侧操作区 */
.header-actions {
  display: flex;
  align-items: center;
  gap: 20px;
}

.hotline-box {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 14px;
  background-color: var(--bg-subtle);
  border-radius: var(--radius-pill);
  border: 1px solid var(--border-light);
}

.hotline-icon {
  font-size: 16px;
  color: var(--primary-color);
}

.hotline-text {
  display: flex;
  flex-direction: column;
}

.hotline-label {
  font-size: 10px;
  color: var(--text-muted);
  line-height: 1;
}

.hotline-number {
  font-size: 13px;
  font-weight: 700;
  color: var(--text-title);
  letter-spacing: 0.5px;
  line-height: 1.3;
}

.btn-demo-trigger {
  padding: 10px 22px;
  font-weight: 600;
  font-size: 14px;
  border-radius: var(--radius-pill);
  background: var(--primary-gradient);
  border: none;
  box-shadow: 0 4px 14px rgba(13, 83, 214, 0.25);
  transition: all 0.25s ease;
}

.btn-demo-trigger:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(13, 83, 214, 0.35);
  opacity: 0.95;
}

.mobile-menu-btn {
  display: none;
  background: none;
  border: none;
  color: var(--text-title);
  cursor: pointer;
  padding: 4px;
}

/* 抽屉样式 */
.drawer-nav-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-top: 10px;
}

.drawer-nav-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  font-size: 16px;
  color: var(--text-main);
  border-radius: var(--radius-md);
  background-color: var(--bg-subtle);
  font-weight: 500;
}

.drawer-phone {
  margin-top: 16px;
  font-size: 13px;
  color: var(--text-secondary);
  display: flex;
  align-items: center;
  gap: 8px;
  justify-content: center;
}

/* 响应式断点 */
@media screen and (max-width: 1200px) {
  .nav-menu {
    gap: 20px;
  }
  .hotline-box {
    display: none;
  }
}

@media screen and (max-width: 992px) {
  .nav-menu {
    display: none;
  }
  .mobile-menu-btn {
    display: block;
  }
  .header-nav {
    height: 64px;
  }
}

@media screen and (max-width: 768px) {
  .btn-demo-trigger {
    display: none;
  }
  .brand-name {
    font-size: 18px;
  }
}
</style>
