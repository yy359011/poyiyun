<template>
  <section id="hero" class="hero-section">
    <!-- 背景科技光感与网格纹理 -->
    <div class="hero-bg-shapes">
      <div class="glow-orb glow-orb-1"></div>
      <div class="glow-orb glow-orb-2"></div>
      <div class="hero-grid-pattern"></div>
    </div>

    <div class="yzp-container hero-container">
      <div class="hero-layout">
        <!-- 左侧核心文案与行动按钮 -->
        <div class="hero-content">
          <!-- 权威认证标签 -->
          <div class="hero-badge" id="hero-auth-badge">
            <span class="badge-dot"></span>
            <span class="badge-text">司法科技创新成果 · 全流程破产重整一体化SaaS平台</span>
          </div>

          <!-- 主标题 -->
          <h1 class="hero-main-title">
            破产案件一体化<br />
            <span class="gradient-text">智慧协同云平台</span>
          </h1>

          <!-- 行动按钮组 -->
          <div class="hero-actions">
            <router-link to="/#contact" class="hero-btn-primary">
              <el-icon><Service /></el-icon>
              联系我们
            </router-link>

            <router-link to="/#services" class="hero-btn-secondary">
              <el-icon><Compass /></el-icon>
              探索三大核心服务
            </router-link>
          </div>
        </div>

        <!-- 右侧 SaaS 协同控制台主视觉（4个悬浮框大小一致、规律分布在背景内） -->
        <div class="hero-visual" id="hero-dashboard-preview">
          <!-- 背景圆角主窗口面板 -->
          <div class="app-window-panel">
            <!-- 窗口顶栏：3个柔和交通灯控制点 -->
            <div class="window-header-dots">
              <span class="w-dot red"></span>
              <span class="w-dot yellow"></span>
              <span class="w-dot green"></span>
            </div>

            <!-- 窗口内部主区域：错落悬浮卡片 + 装饰元素 -->
            <div class="window-inner-content">
              <!-- 背景装饰元素：4个蓝色径向渐变光晕 + 网格 -->
              <div class="deco-circle deco-tl"></div>
              <div class="deco-circle deco-tr"></div>
              <div class="deco-circle deco-bl"></div>
              <div class="deco-circle deco-br"></div>
              <div class="deco-grid-bg"></div>

              <div class="quadrant-cards-grid">
                <!-- 悬浮卡片 1：破产案件管理 -->
                <div class="quadrant-float-card card-meeting">
                  <div class="card-icon-squircle green">
                    <el-icon><Briefcase /></el-icon>
                  </div>
                  <div class="card-text-group">
                    <div class="card-title">破产案件管理</div>
                    <div class="card-subtitle">全流程数字化 · 智能办案</div>
                  </div>
                </div>

                <!-- 悬浮卡片 2：债权人线上会议 -->
                <div class="quadrant-float-card card-notice">
                  <div class="card-icon-squircle amber">
                    <el-icon><VideoCamera /></el-icon>
                  </div>
                  <div class="card-text-group">
                    <div class="card-title">债权人线上会议</div>
                    <div class="card-subtitle">万人无延时 · 实时统筹</div>
                  </div>
                </div>

                <!-- 悬浮卡片 3：消息送达 -->
                <div class="quadrant-float-card card-vote">
                  <div class="card-icon-squircle teal">
                    <el-icon><Promotion /></el-icon>
                  </div>
                  <div class="card-text-group">
                    <div class="card-title">消息送达</div>
                    <div class="card-subtitle">短信/微信/直连 · 秒级触达</div>
                  </div>
                </div>

                <!-- 悬浮卡片 4：存证服务 -->
                <div class="quadrant-float-card card-evidence">
                  <div class="card-icon-squircle royal-blue">
                    <el-icon><Lock /></el-icon>
                  </div>
                  <div class="card-text-group">
                    <div class="card-title">存证服务</div>
                    <div class="card-subtitle">区块链存证 · 全程留痕可溯</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
</script>

<style scoped>
.hero-section {
  position: relative;
  padding-top: 160px;
  padding-bottom: 110px;
  background: var(--hero-bg-gradient);
  overflow: hidden;
  border-bottom: 1px solid var(--border-subtle);
}

/* 背景动效与网格 */
.hero-bg-shapes {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  overflow: hidden;
}

.glow-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.45;
}

.glow-orb-1 {
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(13, 83, 214, 0.25) 0%, rgba(26, 115, 232, 0) 70%);
  top: -100px;
  right: 5%;
}

.glow-orb-2 {
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(0, 181, 120, 0.18) 0%, rgba(0, 181, 120, 0) 70%);
  bottom: -50px;
  left: 10%;
}

.hero-grid-pattern {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(13, 83, 214, 0.12) 1px, transparent 1px);
  background-size: 32px 32px;
  opacity: 0.7;
}

/* 栅格布局 */
.hero-layout {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 56px;
  align-items: center;
  position: relative;
  z-index: 2;
}

/* 左侧文案 */
.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 16px;
  background: rgba(13, 83, 214, 0.08);
  border: 1px solid rgba(13, 83, 214, 0.18);
  border-radius: var(--radius-pill);
  margin-bottom: 20px;
}

.badge-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: var(--primary-color);
  box-shadow: 0 0 0 3px rgba(13, 83, 214, 0.2);
  animation: pulse-dot 2s infinite;
}

@keyframes pulse-dot {
  0% { transform: scale(0.95); opacity: 0.8; }
  50% { transform: scale(1.2); opacity: 1; }
  100% { transform: scale(0.95); opacity: 0.8; }
}

.badge-text {
  font-size: 13px;
  font-weight: 600;
  color: var(--primary-color);
  letter-spacing: 0.3px;
}

.hero-main-title {
  font-size: 66px;
  font-weight: 850;
  color: var(--text-title);
  line-height: 1.5;
  letter-spacing: -1px;
  margin-bottom: 0;
}

.gradient-text {
  background: linear-gradient(120deg, #0d53d6 0%, #1668dc 40%, #0099ff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  display: inline-block;
}

.hero-actions {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 80px;
}

.hero-btn-primary {
  padding: 16px 32px;
  font-size: 16px;
  font-weight: 600;
  border-radius: var(--radius-pill);
  background: var(--primary-gradient);
  border: none;
  box-shadow: 0 8px 28px rgba(13, 83, 214, 0.35);
  transition: all 0.25s ease;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: auto;
  text-decoration: none;
  color: #fff;
}

.hero-btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 36px rgba(13, 83, 214, 0.45);
}

.hero-btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 15px 28px;
  font-size: 16px;
  font-weight: 600;
  color: var(--text-title);
  background: #ffffff;
  border: 1px solid var(--border-light);
  border-radius: var(--radius-pill);
  box-shadow: var(--shadow-sm);
  transition: all 0.2s ease;
}

.hero-btn-secondary:hover {
  color: var(--primary-color);
  border-color: var(--primary-color);
  background-color: var(--primary-lighter);
  transform: translateY(-1px);
}

/* 右侧 SaaS 协同控制台主视觉 */
.hero-visual {
  position: relative;
  width: 100%;
}

/* 背景圆角主窗口面板 - 半透明毛玻璃 */
.app-window-panel {
  background: rgba(255, 255, 255, 0.35);
  backdrop-filter: blur(24px) saturate(180%);
  -webkit-backdrop-filter: blur(24px) saturate(180%);
  border-radius: 28px;
  padding: 18px 18px 20px;
  min-height: 440px;
  border: 1.5px solid rgba(255, 255, 255, 0.5);
  box-shadow: 
    0 28px 60px -12px rgba(26, 45, 90, 0.12),
    0 12px 28px rgba(0, 0, 0, 0.04);
  position: relative;
  display: flex;
  flex-direction: column;
}

/* 窗口顶栏：3个柔和交通灯控制点 */
.window-header-dots {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: 8px;
  margin-bottom: 10px;
}

.w-dot {
  width: 13px;
  height: 13px;
  border-radius: 50%;
  box-shadow: inset 0 -1px 2px rgba(0, 0, 0, 0.18), 0 1px 2px rgba(0, 0, 0, 0.08);
}

.w-dot.red { background-color: #ff5f57; }
.w-dot.yellow { background-color: #febc2e; }
.w-dot.green { background-color: #28c840; }

/* 窗口内部白色主画布区域 - 半透明毛玻璃 + 装饰 */
.window-inner-content {
  flex: 1;
  width: 100%;
  background: rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(18px) saturate(160%);
  -webkit-backdrop-filter: blur(18px) saturate(160%);
  border-radius: 20px;
  padding: 32px 28px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

/* ===== 背景装饰元素：3个蓝色径向渐变 + 浅色网格 ===== */
.deco-circle {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}

.deco-tl {
  width: 180px;
  height: 180px;
  background: radial-gradient(circle, rgba(13, 83, 214, 0.14) 0%, rgba(13, 83, 214, 0) 70%);
  top: -30px;
  left: -30px;
}

.deco-tr {
  width: 150px;
  height: 150px;
  background: radial-gradient(circle, rgba(13, 83, 214, 0.12) 0%, rgba(13, 83, 214, 0) 70%);
  top: -25px;
  right: -25px;
}

.deco-bl {
  width: 140px;
  height: 140px;
  background: radial-gradient(circle, rgba(13, 83, 214, 0.1) 0%, rgba(13, 83, 214, 0) 70%);
  bottom: -20px;
  left: 10px;
}

.deco-br {
  width: 160px;
  height: 160px;
  background: radial-gradient(circle, rgba(13, 83, 214, 0.12) 0%, rgba(13, 83, 214, 0) 70%);
  bottom: -20px;
  right: -20px;
}

/* 浅色网格背景 */
.deco-grid-bg {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(13, 83, 214, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(13, 83, 214, 0.04) 1px, transparent 1px);
  background-size: 24px 24px;
  pointer-events: none;
}

/* 4个悬浮卡片错落排列 - 更分散 */
.quadrant-cards-grid {
  position: relative;
  width: 100%;
  height: 280px;
  z-index: 1;
}

/* 错落定位：每张卡片不同位置，更分散 */
.quadrant-float-card {
  position: absolute;
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(12px) saturate(140%);
  -webkit-backdrop-filter: blur(12px) saturate(140%);
  border: 1.5px solid rgba(255, 255, 255, 0.55);
  border-radius: 20px;
  padding: 16px 20px;
  width: 280px;
  min-height: 96px;
  display: flex;
  align-items: center;
  gap: 14px;
  box-shadow: 
    0 8px 20px -4px rgba(16, 28, 61, 0.06),
    0 2px 6px rgba(16, 28, 61, 0.02);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: default;
}

.card-meeting {
  top: 30px;
  left: 10px;
  transform: rotate(-2deg);
}

.card-notice {
  top: 10px;
  right: 0;
  transform: rotate(2deg);
}

.card-vote {
  bottom: 20px;
  left: 0px;
  transform: rotate(1.5deg);
}

.card-evidence {
  bottom: 5px;
  right: 0;
  transform: rotate(-1.5deg);
}

.quadrant-float-card:hover {
  box-shadow: 0 18px 36px -8px rgba(13, 83, 214, 0.14);
  border-color: rgba(255, 255, 255, 0.75);
  background: rgba(255, 255, 255, 0.82);
  z-index: 10;
}

.card-meeting:hover {
  transform: translateY(-6px) scale(1.03) rotate(-2deg) !important;
}

.card-notice:hover {
  transform: translateY(-6px) scale(1.03) rotate(2deg) !important;
}

.card-vote:hover {
  transform: translateY(-6px) scale(1.03) rotate(1.5deg) !important;
}

.card-evidence:hover {
  transform: translateY(-6px) scale(1.03) rotate(-1.5deg) !important;
}

/* 错峰呼吸浮动微动效（更明显的浮动） */
.card-meeting {
  animation: float-q-1 4s ease-in-out infinite;
}

.card-notice {
  animation: float-q-2 4.5s ease-in-out infinite;
  animation-delay: 0.5s;
}

.card-vote {
  animation: float-q-3 4.2s ease-in-out infinite;
  animation-delay: 1s;
}

.card-evidence {
  animation: float-q-4 4.8s ease-in-out infinite;
  animation-delay: 1.5s;
}

@keyframes float-q-1 {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-12px); }
}

@keyframes float-q-2 {
  0%, 100% { transform: translateY(0px) rotate(1deg); }
  50% { transform: translateY(-14px) rotate(1deg); }
}

@keyframes float-q-3 {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

@keyframes float-q-4 {
  0%, 100% { transform: translateY(0px) rotate(-1deg); }
  50% { transform: translateY(-16px) rotate(-1deg); }
}

/* 卡片图标（尺寸统一定制） */
.card-icon-squircle {
  width: 54px;
  height: 54px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 26px;
  color: #ffffff;
  flex-shrink: 0;
  transition: transform 0.3s ease;
}

.quadrant-float-card:hover .card-icon-squircle {
  transform: scale(1.08);
}

.card-icon-squircle.green {
  background: linear-gradient(135deg, #00c48c 0%, #00a86b 100%);
  box-shadow: 0 8px 18px rgba(0, 196, 140, 0.32);
}

.card-icon-squircle.amber {
  background: linear-gradient(135deg, #ffa940 0%, #fa8c16 100%);
  box-shadow: 0 8px 18px rgba(250, 140, 22, 0.32);
}

.card-icon-squircle.teal {
  background: linear-gradient(135deg, #13c2c2 0%, #08979c 100%);
  box-shadow: 0 8px 18px rgba(19, 194, 194, 0.32);
}

.card-icon-squircle.royal-blue {
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
  box-shadow: 0 8px 18px rgba(37, 99, 235, 0.32);
}

/* 卡片文本组 */
.card-text-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  flex: 1;
}

.card-title {
  font-size: 16px;
  font-weight: 800;
  color: #1e293b;
  letter-spacing: -0.2px;
  white-space: normal;
  word-break: break-all;
}

.card-subtitle {
  font-size: 13px;
  font-weight: 500;
  color: #64748b;
  white-space: normal;
  word-break: break-all;
  line-height: 1.4;
}

/* 响应式断点适配 */
@media screen and (max-width: 1440px) {
  .hero-main-title {
    font-size: 46px;
  }
}

@media screen and (max-width: 1200px) {
  .hero-main-title {
    font-size: 40px;
  }
  .hero-layout {
    gap: 40px;
  }
}

@media screen and (max-width: 1024px) {
  .hero-layout {
    grid-template-columns: 1fr;
  }
  .hero-visual {
    max-width: 650px;
    margin: 0 auto;
    width: 100%;
  }
  .hero-main-title {
    font-size: 34px;
  }
}

@media screen and (max-width: 768px) {
  .hero-section {
    padding-top: 100px;
    padding-bottom: 40px;
  }
  .hero-main-title {
    font-size: 28px;
  }
  .hero-actions {
    flex-direction: column;
    align-items: stretch;
  }
  .hero-btn-primary, .hero-btn-secondary {
    justify-content: center;
    width: 100%;
  }
  .quadrant-cards-grid {
    height: auto;
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
  }
  .quadrant-float-card {
    position: relative;
    width: 100%;
  }
  .card-meeting, .card-notice, .card-vote, .card-evidence {
    top: auto; right: auto; bottom: auto; left: auto;
  }
}
</style>
