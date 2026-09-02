<template>
  <div id="yzp-app-root" class="yzp-app-layout">
    <!-- 1. 顶部固定导航栏 -->
    <HeaderNav @open-demo-dialog="openDemoDialog" />

    <main class="main-content">
      <!-- 2. Hero 主视觉区 -->
      <HeroSection @open-demo-dialog="openDemoDialog" />

      <!-- 3. 三大核心产品服务 (案件管理 / 债权会议 / 通知送达) -->
      <ProductServices @open-demo-dialog="openDemoDialog" />

      <!-- 4. 行动召唤区与快速预约 -->
      <CallToAction />

      <!-- 5. 动态资讯 -->
      <NewsSection />
    </main>

    <!-- 8. 完整页脚与联系方式 -->
    <FooterSection />

    <!-- 9. 预约演示交互弹窗 -->
    <DemoBookingDialog v-model="demoDialogVisible" />

    <!-- 10. 右下角悬浮操作条 -->
    <FloatContactWidget />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import HeaderNav from '../components/HeaderNav.vue';
import HeroSection from '../components/HeroSection.vue';
import ProductServices from '../components/ProductServices.vue';
import CallToAction from '../components/CallToAction.vue';
import NewsSection from '../components/NewsSection.vue';
import FooterSection from '../components/FooterSection.vue';
import DemoBookingDialog from '../components/DemoBookingDialog.vue';
import FloatContactWidget from '../components/FloatContactWidget.vue';

const demoDialogVisible = ref(false);
const openDemoDialog = () => {
  demoDialogVisible.value = true;
};
</script>
