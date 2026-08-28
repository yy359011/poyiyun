<template>
  <section id="statistics" ref="statsSectionRef" class="stats-section">
    <div class="yzp-container">
      <!-- 核心指标大卡片组 -->
      <div class="stats-grid" id="stats-numbers-grid">
        <div
          v-for="(item, index) in statisticsData"
          :key="item.id"
          class="stat-card"
          :class="{ 'stat-card-animated': hasAnimated }"
          :id="'stat-card-' + item.id"
        >
          <div class="stat-card-top">
            <div class="stat-icon-wrapper">
              <el-icon :size="26">
                <component :is="getStatIcon(item.id)" />
              </el-icon>
            </div>
            <div class="stat-number-box">
              <span class="stat-num-val" :class="{ 'is-counting': isAnimating }">
                {{ displayNumbers[index] || '0' }}
              </span>
              <span class="stat-num-suffix">{{ item.suffix }}</span>
            </div>
          </div>
          <div class="stat-label-title">{{ item.label }}</div>
          <p class="stat-desc-text">{{ item.description }}</p>
          <div class="stat-bottom-line"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { statisticsData } from '../data/mockData';

defineEmits<{
  (e: 'open-demo-dialog'): void;
}>();

const statsSectionRef = ref<HTMLElement | null>(null);
const displayNumbers = ref<string[]>(['0', '0', '0', '0']);
const hasAnimated = ref(false);
const isAnimating = ref(false);
let animationFrameId: number | null = null;
let observer: IntersectionObserver | null = null;

const getStatIcon = (id: string) => {
  switch (id) {
    case 'cases': return 'Briefcase';
    case 'creditors': return 'UserFilled';
    case 'efficiency': return 'TrendCharts';
    case 'assets': return 'Money';
    default: return 'DataAnalysis';
  }
};

// 缓动函数 (easeOutExpo)
const easeOutExpo = (t: number): number => {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
};

// 执行滚动数字增长动画
const startCountUpAnimation = () => {
  if (hasAnimated.value) return;
  hasAnimated.value = true;
  isAnimating.value = true;

  const duration = 2000; // 动画时长 2000ms
  const startTime = performance.now();
  const targetNumbers = statisticsData.map(s => s.number);

  const updateNumber = (currentTime: number) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easeProgress = easeOutExpo(progress);

    displayNumbers.value = targetNumbers.map(target => {
      const currentVal = Math.round(target * easeProgress);
      return currentVal.toLocaleString('en-US');
    });

    if (progress < 1) {
      animationFrameId = requestAnimationFrame(updateNumber);
    } else {
      isAnimating.value = false;
      displayNumbers.value = statisticsData.map(s => s.value);
    }
  };

  animationFrameId = requestAnimationFrame(updateNumber);
};

onMounted(() => {
  // 设置初始默认显示（如果视口已经处于该区域则立即触发，否则等滚动进入视口）
  if (typeof IntersectionObserver !== 'undefined' && statsSectionRef.value) {
    observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting) {
          startCountUpAnimation();
          if (observer && statsSectionRef.value) {
            observer.unobserve(statsSectionRef.value);
          }
        }
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
      }
    );
    observer.observe(statsSectionRef.value);
  } else {
    // 降级兜底直接呈现
    displayNumbers.value = statisticsData.map(s => s.value);
    hasAnimated.value = true;
  }
});

onUnmounted(() => {
  if (observer) {
    observer.disconnect();
  }
  if (animationFrameId !== null) {
    cancelAnimationFrame(animationFrameId);
  }
});
</script>

<style scoped>
.stats-section {
  padding: 80px 0;
  background-color: #ffffff;
  position: relative;
}

/* 核心数字卡片网格 */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.stat-card {
  background: #ffffff;
  border-radius: var(--radius-lg);
  padding: 30px 24px;
  border: 1px solid var(--border-light);
  box-shadow: var(--shadow-sm);
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.3s ease;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 30px rgba(13, 83, 214, 0.12);
  border-color: rgba(13, 83, 214, 0.3);
}

.stat-card-top {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
}

.stat-icon-wrapper {
  width: 52px;
  height: 52px;
  border-radius: 12px;
  background: var(--primary-light);
  color: var(--primary-color);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: transform 0.3s ease;
}

.stat-card:hover .stat-icon-wrapper {
  transform: scale(1.08);
}

.stat-number-box {
  display: flex;
  align-items: baseline;
}

.stat-num-val {
  font-size: 38px;
  font-weight: 850;
  color: var(--text-title);
  line-height: 1;
  font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  letter-spacing: -1px;
  font-variant-numeric: tabular-nums;
  display: inline-block;
  min-width: 1.2ch;
  transition: color 0.3s ease;
}

.stat-num-val.is-counting {
  color: var(--primary-color);
}

.stat-num-suffix {
  font-size: 22px;
  font-weight: 700;
  color: var(--primary-color);
  margin-left: 2px;
}

.stat-label-title {
  font-size: 17px;
  font-weight: 700;
  color: var(--text-title);
  margin-bottom: 8px;
}

.stat-desc-text {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 8px;
  flex-grow: 1;
}

.stat-bottom-line {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: transparent;
  transition: background 0.3s ease;
}

.stat-card:hover .stat-bottom-line {
  background: var(--primary-gradient);
}

/* 响应式断点 */
@media screen and (max-width: 1200px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .stat-num-val {
    font-size: 32px;
  }
}

@media screen and (max-width: 768px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
  .stats-section {
    padding: 50px 0 40px;
  }
}
</style>
