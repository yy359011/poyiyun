<template>
  <section id="testimonials" class="testimonials-section">
    <div class="yzp-container">
      <!-- 顶部主副标题（严格呼应参考图1） -->
      <div class="section-header-custom">
        <div class="header-pill-badge">
          <span class="pulse-dot"></span>
          <span>500+ 重大案件实战验证 · 99.4% 满意度</span>
        </div>
        <h2 class="main-title">真实客户的真实声音</h2>
        <p class="sub-title">云智破追求客户成功，追求让进步在破产行业发生</p>
      </div>

      <!-- 核心交互区：客户头像横向选择器与卡片展台 -->
      <div 
        class="testimonial-showcase"
        @mouseenter="pauseAutoPlay" 
        @mouseleave="resumeAutoPlay"
      >
        <!-- 客户头像轮播栏（参考图1交互原型，异质化光环与悬停动效） -->
        <div class="avatar-nav-wrapper">
          <button 
            class="nav-arrow-btn prev" 
            @click="prevTestimonial" 
            aria-label="上一个客户评价"
          >
            <el-icon><ArrowLeft /></el-icon>
          </button>

          <div class="avatar-track">
            <div
              v-for="(item, index) in testimonials"
              :key="item.id"
              class="avatar-item"
              :class="{ 'is-active': activeIndex === index }"
              @click="setActive(index)"
            >
              <div class="avatar-ring">
                <img :src="item.avatar" :alt="item.clientName" class="avatar-photo" />
                <div v-if="activeIndex === index" class="active-glow-halo"></div>
              </div>
              <div class="avatar-caption">
                <span class="cap-name">{{ item.clientName }}</span>
                <span class="cap-org">{{ getShortOrg(item.orgName) }}</span>
              </div>
            </div>
          </div>

          <button 
            class="nav-arrow-btn next" 
            @click="nextTestimonial" 
            aria-label="下一个客户评价"
          >
            <el-icon><ArrowRight /></el-icon>
          </button>
        </div>

        <!-- 客户评价主展板（异质化毛玻璃与司法SaaS深度背书） -->
        <div class="testimonial-content-stage">
          <transition name="testi-fade" mode="out-in">
            <div :key="currentTestimonial.id" class="testimonial-main-card">
              <!-- 顶部名片行 -->
              <div class="client-header-bar">
                <div class="client-identity">
                  <div class="name-title-group">
                    <span class="client-name">{{ currentTestimonial.clientName }}</span>
                    <span class="client-org-title">{{ currentTestimonial.orgName }} · {{ currentTestimonial.roleTitle }}</span>
                  </div>
                  <span class="org-type-tag">{{ currentTestimonial.orgType }}</span>
                </div>

                <div class="rating-auth-box">
                  <div class="stars-row">
                    <el-rate :model-value="currentTestimonial.rating" disabled size="small" />
                    <span class="rating-text">5.0 满分好评</span>
                  </div>
                  <div class="verified-pill">
                    <el-icon><Check /></el-icon>
                    <span>实名执业回访</span>
                  </div>
                </div>
              </div>

              <!-- 评价正文 -->
              <div class="quote-content-area">
                <div class="large-quote-mark left">“</div>
                <p class="quote-paragraph">
                  {{ currentTestimonial.quote }}
                </p>
                <div class="large-quote-mark right">”</div>
              </div>

              <!-- 异质化增强区：标杆案例亮点与效能提升指标 -->
              <div class="testimonial-evidence-grid">
                <!-- 标杆亮点 -->
                <div class="evidence-block case-block">
                  <div class="evidence-title">
                    <el-icon class="icon-trophy"><Trophy /></el-icon>
                    <span>主办标杆案例</span>
                  </div>
                  <p class="evidence-text">{{ currentTestimonial.caseHighlights }}</p>
                  <div class="case-tags">
                    <span v-for="tag in currentTestimonial.tags" :key="tag" class="case-tag-item">
                      # {{ tag }}
                    </span>
                  </div>
                </div>

                <!-- 效能实测 -->
                <div class="evidence-block stat-block">
                  <div class="stat-value-badge">
                    <span class="stat-num">{{ currentTestimonial.stats.value }}</span>
                    <span class="stat-lbl">{{ currentTestimonial.stats.label }}</span>
                  </div>
                  <div class="badge-ribbon">
                    <el-icon><Medal /></el-icon>
                    <span>{{ currentTestimonial.badge }}</span>
                  </div>
                </div>
              </div>
            </div>
          </transition>
        </div>

        <!-- 底部迷你胶囊指示器 -->
        <div class="indicator-pills">
          <button
            v-for="(_, idx) in testimonials"
            :key="idx"
            class="indicator-pill"
            :class="{ active: activeIndex === idx }"
            @click="setActive(idx)"
            :aria-label="'跳转到第 ' + (idx + 1) + ' 位客户评价'"
          ></button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { testimonials } from '../data/mockData';
import { Trophy, Medal, ArrowLeft, ArrowRight, Check } from '@element-plus/icons-vue';

defineEmits<{
  (e: 'open-demo-dialog'): void;
}>();

const activeIndex = ref(0);
let timer: ReturnType<typeof setInterval> | null = null;

const currentTestimonial = computed(() => {
  return testimonials[activeIndex.value] || testimonials[0];
});

// 缩略机构名用于头像下方标签
function getShortOrg(orgName: string) {
  if (orgName.includes('湖北忠三')) return '湖北忠三律所';
  if (orgName.includes('破产管理人')) return '全国律所管理人';
  if (orgName.includes('中级人民法院')) return '市中院破产法庭';
  if (orgName.includes('金融资产管理')) return '国有金融 AMC';
  if (orgName.includes('会计师事务所')) return '清算审计中心';
  if (orgName.includes('破产管理人协会')) return '省管理人协会';
  return orgName.slice(0, 7);
}

function setActive(index: number) {
  activeIndex.value = index;
}

function prevTestimonial() {
  activeIndex.value = (activeIndex.value - 1 + testimonials.length) % testimonials.length;
}

function nextTestimonial() {
  activeIndex.value = (activeIndex.value + 1) % testimonials.length;
}

// 自动轮播管理
function startAutoPlay() {
  stopAutoPlay();
  timer = setInterval(() => {
    nextTestimonial();
  }, 6500);
}

function stopAutoPlay() {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
}

function pauseAutoPlay() {
  stopAutoPlay();
}

function resumeAutoPlay() {
  startAutoPlay();
}

onMounted(() => {
  startAutoPlay();
});

onUnmounted(() => {
  stopAutoPlay();
});
</script>

<style scoped>
.testimonials-section {
  padding: 90px 0 100px;
  background: linear-gradient(180deg, #f8fafd 0%, #edf3f9 100%);
  border-bottom: 1px solid var(--border-light);
  position: relative;
  overflow: hidden;
}

/* 顶部标题区（精准契合图1，并增加精致微胶囊） */
.section-header-custom {
  text-align: center;
  margin-bottom: 44px;
}

.header-pill-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(13, 83, 214, 0.08);
  color: var(--primary-color);
  font-size: 13px;
  font-weight: 600;
  padding: 6px 16px;
  border-radius: var(--radius-pill);
  border: 1px solid rgba(13, 83, 214, 0.15);
  margin-bottom: 16px;
}

.pulse-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #00c48c;
  box-shadow: 0 0 0 3px rgba(0, 196, 140, 0.25);
  animation: pulse-glow 2s infinite;
}

@keyframes pulse-glow {
  0% { box-shadow: 0 0 0 0 rgba(0, 196, 140, 0.4); }
  70% { box-shadow: 0 0 0 6px rgba(0, 196, 140, 0); }
  100% { box-shadow: 0 0 0 0 rgba(0, 196, 140, 0); }
}

.main-title {
  font-size: 34px;
  font-weight: 800;
  color: #1e293b;
  letter-spacing: -0.5px;
  margin-bottom: 12px;
}

.sub-title {
  font-size: 16px;
  color: #64748b;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
}

/* 核心展台容器 */
.testimonial-showcase {
  margin: 0 auto;
  position: relative;
}

/* 1. 头像轮播轨道 */
.avatar-nav-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin-bottom: 32px;
}

.nav-arrow-btn {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #ffffff;
  border: 1.5px solid rgba(215, 225, 240, 0.85);
  color: #475569;
  font-size: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(16, 28, 61, 0.06);
  transition: all 0.25s ease;
  flex-shrink: 0;
}

.nav-arrow-btn:hover {
  background: var(--primary-color);
  color: #ffffff;
  border-color: var(--primary-color);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(13, 83, 214, 0.25);
}

.avatar-track {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
  padding: 12px 6px;
  overflow-x: auto;
  scrollbar-width: none;
}

.avatar-track::-webkit-scrollbar {
  display: none;
}

.avatar-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
}

.avatar-ring {
  width: 68px;
  height: 68px;
  border-radius: 50%;
  padding: 3px;
  background: rgba(255, 255, 255, 0.8);
  border: 2px solid transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  transition: all 0.35s ease;
}

.avatar-photo {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  filter: grayscale(20%);
  transition: all 0.35s ease;
}

.avatar-caption {
  margin-top: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  opacity: 0.7;
  transition: all 0.3s ease;
}

.cap-name {
  font-size: 13px;
  font-weight: 700;
  color: #334155;
  white-space: nowrap;
}

.cap-org {
  font-size: 11px;
  color: #64748b;
  white-space: nowrap;
}

/* 激活态头像高亮光环（参考图1的突出状态，进一步赋予渐变流光质感） */
.avatar-item.is-active .avatar-ring {
  transform: scale(1.15);
  background: #ffffff;
  border-color: #fa8c16;
  box-shadow: 
    0 10px 24px -4px rgba(250, 140, 22, 0.4),
    0 0 0 3px rgba(250, 140, 22, 0.2);
}

.avatar-item.is-active .avatar-photo {
  filter: grayscale(0%);
}

.avatar-item.is-active .avatar-caption {
  opacity: 1;
  transform: translateY(2px);
}

.avatar-item.is-active .cap-name {
  color: #fa8c16;
  font-weight: 800;
}

.avatar-item:hover:not(.is-active) {
  transform: translateY(-3px);
}

.avatar-item:hover:not(.is-active) .avatar-photo {
  filter: grayscale(0%);
}

/* 2. 客户评价主展板（异质化毛玻璃卡片） */
.testimonial-content-stage {
  min-height: 280px;
}

.testimonial-main-card {
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(24px) saturate(180%);
  -webkit-backdrop-filter: blur(24px) saturate(180%);
  border-radius: 26px;
  padding: 36px 44px;
  border: 1.5px solid rgba(255, 255, 255, 0.95);
  box-shadow: 
    0 24px 60px -15px rgba(26, 45, 90, 0.12),
    0 10px 20px -5px rgba(0, 0, 0, 0.03),
    inset 0 1px 2px rgba(255, 255, 255, 0.9);
  position: relative;
}

/* 展板头栏：客户身份与满星好评 */
.client-header-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 22px;
  padding-bottom: 18px;
  border-bottom: 1px solid rgba(226, 232, 240, 0.8);
  gap: 16px;
}

.name-title-group {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 4px;
  flex-wrap: wrap;
}

.client-name {
  font-size: 24px;
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -0.3px;
}

.client-org-title {
  font-size: 15px;
  font-weight: 600;
  color: #334155;
}

.org-type-tag {
  display: inline-block;
  font-size: 11.5px;
  font-weight: 700;
  color: var(--primary-color);
  background: rgba(13, 83, 214, 0.08);
  padding: 2px 10px;
  border-radius: 6px;
  border: 1px solid rgba(13, 83, 214, 0.16);
}

.rating-auth-box {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
}

.stars-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.rating-text {
  font-size: 12px;
  font-weight: 700;
  color: #f59e0b;
}

.verified-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  font-weight: 600;
  color: #059669;
  background: #ecfdf5;
  padding: 1px 8px;
  border-radius: var(--radius-pill);
}

/* 评价正文区域 */
.quote-content-area {
  position: relative;
  padding: 10px 30px;
  margin-bottom: 28px;
}

.large-quote-mark {
  position: absolute;
  font-size: 56px;
  font-family: Georgia, serif;
  color: rgba(13, 83, 214, 0.14);
  line-height: 1;
  user-select: none;
  pointer-events: none;
}

.large-quote-mark.left {
  top: -12px;
  left: 0px;
}

.large-quote-mark.right {
  bottom: -28px;
  right: 0px;
}

.quote-paragraph {
  font-size: 17px;
  color: #1e293b;
  line-height: 1.8;
  font-weight: 500;
  text-align: justify;
  letter-spacing: 0.1px;
}

/* 证据与成效增强网格 */
.testimonial-evidence-grid {
  display: grid;
  grid-template-columns: 1.6fr 1fr;
  gap: 18px;
  background: #f8fafd;
  padding: 18px 22px;
  border-radius: 18px;
  border: 1px solid rgba(226, 232, 240, 0.9);
}

.evidence-block {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.evidence-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 700;
  color: #b45309;
  margin-bottom: 6px;
}

.icon-trophy {
  font-size: 16px;
  color: #d97706;
}

.evidence-text {
  font-size: 13px;
  color: #475569;
  line-height: 1.5;
  margin-bottom: 8px;
}

.case-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.case-tag-item {
  font-size: 11px;
  color: #0284c7;
  background: #e0f2fe;
  padding: 2px 8px;
  border-radius: 4px;
  font-weight: 600;
}

.stat-block {
  align-items: flex-end;
  gap: 6px;
}

.stat-value-badge {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.stat-num {
  font-size: 24px;
  font-weight: 900;
  color: var(--primary-color);
  line-height: 1.1;
}

.stat-lbl {
  font-size: 11.5px;
  color: #64748b;
  font-weight: 600;
}

.badge-ribbon {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  color: #475569;
  background: #ffffff;
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid #e2e8f0;
  white-space: nowrap;
}

/* 3. 底部迷你胶囊指示器 */
.indicator-pills {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-top: 24px;
}

.indicator-pill {
  width: 20px;
  height: 5px;
  border-radius: 3px;
  background: #cbd5e1;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 0;
}

.indicator-pill.active {
  width: 36px;
  background: var(--primary-color);
}

/* 切换过渡动画 */
.testi-fade-enter-active,
.testi-fade-leave-active {
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}

.testi-fade-enter-from {
  opacity: 0;
  transform: translateY(12px) scale(0.985);
}

.testi-fade-leave-to {
  opacity: 0;
  transform: translateY(-12px) scale(0.985);
}

/* 响应式适配 */
@media screen and (max-width: 768px) {
  .testimonials-section {
    padding: 60px 0 70px;
  }
  .main-title {
    font-size: 26px;
  }
  .testimonial-main-card {
    padding: 24px 20px;
    border-radius: 20px;
  }
  .client-header-bar {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
  .rating-auth-box {
    align-items: flex-start;
  }
  .quote-content-area {
    padding: 0;
  }
  .large-quote-mark {
    display: none;
  }
  .quote-paragraph {
    font-size: 15px;
  }
  .testimonial-evidence-grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }
  .stat-block {
    align-items: flex-start;
  }
  .stat-value-badge {
    align-items: flex-start;
  }
  .avatar-track {
    gap: 12px;
  }
  .avatar-ring {
    width: 54px;
    height: 54px;
  }
}
</style>
