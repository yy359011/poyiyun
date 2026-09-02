<template>
  <footer id="footer-section" class="yzp-footer">
    <div class="yzp-container">
      <!-- 页脚主要内容 -->
      <div class="footer-main-grid">
        <!-- 品牌栏 -->
        <div class="footer-brand-col">
          <div class="footer-logo">
            <img :src="logoImg" alt="云智破 Logo" class="footer-logo-img" />
          </div>
          <p class="footer-tagline">
            破产重整与清算案件一体化智慧云平台。以司法科技创新赋能法院审判监督、管理人高效履职与债权人阳光维权。
          </p>
        </div>

        <!-- 产品与服务 -->
        <div class="footer-links-col">
          <h4 class="footer-col-title">产品与服务</h4>
          <ul class="footer-link-list">
            <li><router-link to="/#services">案件全生命周期智能管理</router-link></li>
            <li><router-link to="/#services">万人线上债权人会议系统</router-link></li>
            <li><router-link to="/#services">全渠道智能消息送达与存证</router-link></li>
          </ul>
        </div>

        <!-- 联系与服务支持 -->
        <div class="footer-contact-col">
          <h4 class="footer-col-title">联系与服务支持</h4>
          <div class="contact-items">
            <div class="c-item">
              <el-icon class="ci-icon"><PhoneFilled /></el-icon>
              <div>
                <div class="ci-val">400-820-9688</div>
                <div class="ci-tip">全国业务咨询 / 紧急办案保障 (24h)</div>
              </div>
            </div>
            <div class="c-item">
              <el-icon class="ci-icon"><Message /></el-icon>
              <div>
                <div class="ci-val">contact@yunzhipo.com</div>
                <div class="ci-tip">商务合作与方案咨询</div>
              </div>
            </div>
            <div class="c-item">
              <el-icon class="ci-icon"><Location /></el-icon>
              <div>
                <div class="ci-val">杭州研发总部 / 北京运营中心</div>
                <div class="ci-tip">杭州市滨江区科技产业园智慧司法大厦 A座18层</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 底部版权 -->
      <div class="footer-bottom-bar">
        <div class="copyright-text">
          Copyright © 2026 云智破 (YunZhiPo SaaS). All Rights Reserved. 破产案件一体化智慧云平台 版权所有
        </div>
        <div class="record-text">
          <span>浙ICP备2025089201号-1</span>
          <span class="fl-sep">|</span>
          <span>浙公网安备 33010802011988号</span>
          <span class="fl-sep">|</span>
          <span>增值电信业务经营许可证：浙B2-20250912</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import logoImg from '../images/logo.png';
</script>

<style scoped>
.yzp-footer {
  background-color: #0c1427;
  color: #a0aec0;
  padding: 64px 0 32px;
  border-top: 1px solid #1a233a;
  font-size: 13px;
}

.footer-main-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1.5fr;
  gap: 48px;
  margin-bottom: 40px;
}

/* 品牌栏 */
.footer-logo {
  display: flex;
  align-items: center;
  margin-bottom: 16px;
}

.footer-logo-img {
  width: 140px;
  height: auto;
  object-fit: contain;
}

.footer-tagline {
  font-size: 12px;
  color: #8c9ba5;
  line-height: 1.7;
  max-width: 340px;
}

/* 链接列 */
.footer-col-title {
  font-size: 15px;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 18px;
  letter-spacing: 0.5px;
}

.footer-link-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer-link-list a {
  color: #a0aec0;
  transition: color 0.2s ease;
  font-size: 13px;
}

.footer-link-list a:hover {
  color: #ffffff;
  padding-left: 4px;
}

/* 联系列 */
.contact-items {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.c-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.ci-icon {
  font-size: 16px;
  color: #3182ce;
  margin-top: 2px;
}

.ci-val {
  font-size: 14px;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 2px;
}

.ci-tip {
  font-size: 11px;
  color: #718096;
}

/* 底部版权 */
.footer-bottom-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 12px;
  color: #718096;
}

.record-text {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

/* 响应式适配 */
@media screen and (max-width: 1200px) {
  .footer-main-grid {
    grid-template-columns: 1fr 1fr;
    gap: 32px;
  }
}

@media screen and (max-width: 768px) {
  .footer-main-grid {
    grid-template-columns: 1fr;
  }
  .footer-bottom-bar {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
