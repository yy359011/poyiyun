<template>
  <div id="yzp-app-root" class="yzp-app-layout">
    <!-- 1. 顶部固定导航栏 -->
    <HeaderNav @open-demo-dialog="openDemoDialog" />

    <main class="main-content">
      <!-- 2. Hero 主视觉区 -->
      <HeroSection @open-demo-dialog="openDemoDialog" />

      <!-- 3. 核心数据统计与效能测算器 -->
      <CoreStatistics @open-demo-dialog="openDemoDialog" />

      <!-- 4. 三大核心产品服务 (案件管理 / 债权会议 / 通知送达) -->
      <ProductServices @open-demo-dialog="openDemoDialog" />

      <!-- 5. 多方角色协同办案 (破产管理人 / 债权人 / 法院法官) -->
      <RoleCollaboration @open-demo-dialog="openDemoDialog" />

      <!-- 6. 客户真实评价与标杆案例 -->
      <CustomerTestimonials @open-demo-dialog="openDemoDialog" />

      <!-- 7. 行动召唤区与快速预约 -->
      <CallToAction />
    </main>

    <!-- 8. 完整页脚与联系方式 -->
    <FooterSection />

    <!-- 9. 预约演示交互弹窗 -->
    <DemoBookingDialog v-model="demoDialogVisible" />

    <!-- 10. 右下角悬浮操作条 -->
    <FloatContactWidget @open-demo-dialog="openDemoDialog" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import HeaderNav from './components/HeaderNav.vue';
import HeroSection from './components/HeroSection.vue';
import CoreStatistics from './components/CoreStatistics.vue';
import ProductServices from './components/ProductServices.vue';
import RoleCollaboration from './components/RoleCollaboration.vue';
import CustomerTestimonials from './components/CustomerTestimonials.vue';
import CallToAction from './components/CallToAction.vue';
import FooterSection from './components/FooterSection.vue';
import DemoBookingDialog from './components/DemoBookingDialog.vue';
import FloatContactWidget from './components/FloatContactWidget.vue';

const demoDialogVisible = ref(false);

const openDemoDialog = () => {
  demoDialogVisible.value = true;
};

const handleCustomTrigger = () => {
  demoDialogVisible.value = true;
};

onMounted(() => {
  window.addEventListener('trigger-open-demo', handleCustomTrigger);
});

onUnmounted(() => {
  window.removeEventListener('trigger-open-demo', handleCustomTrigger);
});
</script>

<style scoped>
.yzp-app-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: var(--bg-page);
  position: relative;
}

.main-content {
  flex: 1;
}
</style>
