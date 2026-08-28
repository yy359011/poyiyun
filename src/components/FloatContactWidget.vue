<template>
  <div class="float-contact-widget" id="float-contact-bar">
    <!-- 预约演示入口 -->
    <el-tooltip content="预约专属演示" placement="left" effect="dark">
      <button class="float-btn primary" @click="$emit('open-demo-dialog')">
        <el-icon><Calendar /></el-icon>
        <span class="btn-text">预约演示</span>
      </button>
    </el-tooltip>

    <!-- 电话咨询 -->
    <el-tooltip content="全国咨询热线: 400-820-9688" placement="left" effect="dark">
      <button class="float-btn hotline" @click="handleCall">
        <el-icon><PhoneFilled /></el-icon>
        <span class="btn-text">热线咨询</span>
      </button>
    </el-tooltip>

    <!-- 微信顾问 -->
    <el-tooltip content="扫码添加企业微信顾问" placement="left" effect="dark">
      <button class="float-btn wechat" @click="showQr = true">
        <el-icon><ChatDotSquare /></el-icon>
        <span class="btn-text">微信客服</span>
      </button>
    </el-tooltip>

    <!-- 回到顶部 -->
    <transition name="fade">
      <button v-if="showBackTop" class="float-btn top" @click="scrollToTop">
        <el-icon><CaretTop /></el-icon>
        <span class="btn-text">回顶部</span>
      </button>
    </transition>

    <!-- 微信顾问二维码悬浮弹窗 -->
    <el-dialog v-model="showQr" title="云智破企业微信官方顾问" width="340px" align-center>
      <div style="text-align: center; padding: 10px 0;">
        <div class="qr-mock-frame">
          <svg viewBox="0 0 140 140" width="140" height="140">
            <rect width="140" height="140" fill="#FFFFFF"/>
            <rect x="10" y="10" width="36" height="36" fill="#0D53D6" rx="4"/>
            <rect x="16" y="16" width="24" height="24" fill="#FFFFFF" rx="2"/>
            <rect x="22" y="22" width="12" height="12" fill="#0D53D6"/>
            <rect x="94" y="10" width="36" height="36" fill="#0D53D6" rx="4"/>
            <rect x="100" y="16" width="24" height="24" fill="#FFFFFF" rx="2"/>
            <rect x="106" y="22" width="12" height="12" fill="#0D53D6"/>
            <rect x="10" y="94" width="36" height="36" fill="#0D53D6" rx="4"/>
            <rect x="16" y="100" width="24" height="24" fill="#FFFFFF" rx="2"/>
            <rect x="22" y="106" width="12" height="12" fill="#0D53D6"/>
            <circle cx="70" cy="70" r="14" fill="#0D53D6"/>
            <path d="M64 70L68 74L76 66" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <p style="font-size: 13px; font-weight: 700; color: var(--text-title); margin: 8px 0 4px;">微信扫码 · 立即建立办案顾问咨询</p>
        <p style="font-size: 11px; color: var(--text-secondary);">支持破产案件排期、文书套用及专属报价咨询</p>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { ElMessage } from 'element-plus';

defineEmits<{
  (e: 'open-demo-dialog'): void;
}>();

const showQr = ref(false);
const showBackTop = ref(false);

const handleScroll = () => {
  showBackTop.value = window.scrollY > 300;
};

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

const handleCall = () => {
  ElMessage.info('全国业务咨询与紧急办案热线：400-820-9688 (7×24小时服务)');
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>

<style scoped>
.float-contact-widget {
  position: fixed;
  right: 20px;
  bottom: 80px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 999;
}

.float-btn {
  width: 50px;
  height: 50px;
  border-radius: var(--radius-md);
  background: #ffffff;
  border: 1px solid var(--border-light);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.25s ease;
  color: var(--text-regular);
  padding: 4px;
}

.float-btn:hover {
  transform: translateX(-4px);
  box-shadow: 0 6px 20px rgba(13, 83, 214, 0.25);
  color: var(--primary-color);
}

.float-btn.primary {
  background: var(--primary-color);
  color: #ffffff;
  border-color: var(--primary-color);
}

.float-btn.primary:hover {
  background: var(--primary-hover);
  color: #ffffff;
}

.float-btn .el-icon {
  font-size: 18px;
}

.btn-text {
  font-size: 9px;
  margin-top: 2px;
  font-weight: 600;
  line-height: 1;
}

.qr-mock-frame {
  display: inline-block;
  padding: 8px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-light);
  background: #ffffff;
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

@media screen and (max-width: 768px) {
  .float-contact-widget {
    right: 10px;
    bottom: 40px;
  }
  .float-btn {
    width: 44px;
    height: 44px;
  }
}
</style>
