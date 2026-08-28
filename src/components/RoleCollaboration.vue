<template>
  <section id="roles" class="roles-section">
    <div class="yzp-container">
      <!-- 统一标题 -->
      <div class="section-header">
        <div class="section-tag">
          <el-icon><User /></el-icon>
          多方角色协同共治
        </div>
        <h2 class="section-title">打破信息孤岛 · 构建三方一体化破产协同生态</h2>
        <p class="section-subtitle">
          针对法院、破产管理人、债权人不同主体的核心诉求，提供定制化专属工作台与权限体系，让破产重整阳光、高效、合规
        </p>
      </div>

      <!-- 三方协同流向互动图 -->
      <div class="synergy-flow-card" id="synergy-diagram">
        <div class="flow-header">
          <span class="flow-title">「云智破」多角色数据互通与业务协同中枢</span>
          <span class="flow-tag">全流程留痕 · 权限穿透 · 安全隔离</span>
        </div>

        <div class="synergy-nodes-wrapper">
          <!-- 节点 1：法院法官 -->
          <div
            :class="['synergy-node judge', { active: currentRoleKey === 'judge' }]"
            @click="currentRoleKey = 'judge'"
          >
            <div class="node-icon-circle">
              <el-icon><ScaleToOriginal /></el-icon>
            </div>
            <div class="node-text">
              <span class="node-role">法院与经办法官</span>
              <span class="node-duty">审判监督 · 节点审批 · 质效监管</span>
            </div>
          </div>

          <!-- 交互连接线 1 -->
          <div class="flow-connector">
            <div class="connector-line">
              <span class="pulse-flow-dot"></span>
            </div>
            <span class="connector-label">履职监督 / 节点备案</span>
          </div>

          <!-- 节点 2：破产管理人 (核心中枢) -->
          <div
            :class="['synergy-node manager', { active: currentRoleKey === 'manager' }]"
            @click="currentRoleKey = 'manager'"
          >
            <div class="node-icon-circle highlight">
              <el-icon><Management /></el-icon>
            </div>
            <div class="node-text">
              <span class="node-role">破产管理人 (核心中枢)</span>
              <span class="node-duty">债权审核 · 财产处置 · 组织会议</span>
            </div>
          </div>

          <!-- 交互连接线 2 -->
          <div class="flow-connector">
            <div class="connector-line">
              <span class="pulse-flow-dot reverse"></span>
            </div>
            <span class="connector-label">债权申报 / 在线表决</span>
          </div>

          <!-- 节点 3：各类型债权人 -->
          <div
            :class="['synergy-node creditor', { active: currentRoleKey === 'creditor' }]"
            @click="currentRoleKey = 'creditor'"
          >
            <div class="node-icon-circle">
              <el-icon><UserFilled /></el-icon>
            </div>
            <div class="node-text">
              <span class="node-role">各类型债权人</span>
              <span class="node-duty">线上申报 · 实时参会 · 清偿查询</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 角色角色详情与专属工作台切换 -->
      <div class="role-details-panel" v-if="currentRole">
        <!-- 角色切换子导航 -->
        <div class="role-tabs-bar">
          <button
            v-for="role in roleCollaborators"
            :key="role.roleKey"
            :class="['role-tab-item', { active: currentRoleKey === role.roleKey }]"
            :id="'role-tab-' + role.roleKey"
            @click="currentRoleKey = role.roleKey"
          >
            <span class="role-avatar-circle">{{ role.avatarText }}</span>
            <div class="role-tab-text">
              <span class="r-name">{{ role.roleName }}</span>
              <span class="r-title">{{ role.title }}</span>
            </div>
          </button>
        </div>

        <!-- 角色面板主体 -->
        <div class="role-panel-content">
          <div class="role-info-col">
            <div class="role-header-intro">
              <h3 class="role-h3">{{ currentRole.roleName }} 专属赋能方案</h3>
              <p class="role-p">{{ currentRole.subtitle }}</p>
            </div>

            <!-- 传统痛点 vs 云智破价值对比 -->
            <div class="compare-box">
              <div class="compare-col pain">
                <div class="col-head">
                  <el-icon class="icon-danger"><CircleCloseFilled /></el-icon>
                  <span>传统线下办案痛点</span>
                </div>
                <ul class="compare-list">
                  <li v-for="(pain, pIdx) in currentRole.painPoints" :key="pIdx">
                    <span class="bullet-cross">×</span>
                    <span>{{ pain }}</span>
                  </li>
                </ul>
              </div>

              <div class="compare-col value">
                <div class="col-head">
                  <el-icon class="icon-success"><SuccessFilled /></el-icon>
                  <span>「云智破」数字化解决方案</span>
                </div>
                <ul class="compare-list">
                  <li v-for="(val, vIdx) in currentRole.coreValues" :key="vIdx">
                    <span class="bullet-check">✓</span>
                    <span>{{ val }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>


        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { roleCollaborators } from '../data/mockData';

defineEmits<{
  (e: 'open-demo-dialog'): void;
}>();

const currentRoleKey = ref<'manager' | 'creditor' | 'judge'>('manager');

const currentRole = computed(() => {
  return roleCollaborators.find(r => r.roleKey === currentRoleKey.value) || roleCollaborators[0];
});
</script>

<style scoped>
.roles-section {
  padding: 80px 0;
  background-color: #ffffff;
  border-bottom: 1px solid var(--border-light);
}

/* 协同中枢拓扑图 */
.synergy-flow-card {
  background: linear-gradient(135deg, #0d53d6 0%, #0a2e7a 100%);
  border-radius: var(--radius-xl);
  padding: 32px 40px;
  color: #ffffff;
  margin-bottom: 48px;
  box-shadow: 0 16px 36px rgba(13, 83, 214, 0.25);
}

.flow-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.15);
}

.flow-title {
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 0.5px;
}

.flow-tag {
  font-size: 12px;
  background: rgba(255, 255, 255, 0.15);
  padding: 4px 12px;
  border-radius: var(--radius-pill);
}

.synergy-nodes-wrapper {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.synergy-node {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: var(--radius-lg);
  padding: 18px 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  flex: 1;
}

.synergy-node:hover, .synergy-node.active {
  background: rgba(255, 255, 255, 0.22);
  border-color: #ffffff;
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
}

.synergy-node.manager {
  background: rgba(255, 255, 255, 0.16);
  border-color: rgba(255, 255, 255, 0.35);
}

.node-icon-circle {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  flex-shrink: 0;
}

.node-icon-circle.highlight {
  background: #ffffff;
  color: var(--primary-color);
}

.node-text {
  display: flex;
  flex-direction: column;
}

.node-role {
  font-size: 15px;
  font-weight: 700;
  color: #ffffff;
}

.node-duty {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.75);
}

.flow-connector {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  width: 110px;
  flex-shrink: 0;
}

.connector-line {
  position: relative;
  width: 100%;
  height: 2px;
  background: rgba(255, 255, 255, 0.3);
}

.pulse-flow-dot {
  position: absolute;
  top: -3px;
  left: 0;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 0 8px #ffffff;
  animation: dot-flow 2s infinite linear;
}

.pulse-flow-dot.reverse {
  animation: dot-flow-rev 2s infinite linear;
}

@keyframes dot-flow {
  0% { left: 0%; opacity: 0; }
  20% { opacity: 1; }
  80% { opacity: 1; }
  100% { left: 100%; opacity: 0; }
}

@keyframes dot-flow-rev {
  0% { left: 100%; opacity: 0; }
  20% { opacity: 1; }
  80% { opacity: 1; }
  100% { left: 0%; opacity: 0; }
}

.connector-label {
  font-size: 10px;
  color: rgba(255, 255, 255, 0.8);
  white-space: nowrap;
}

/* 角色面板详情 */
.role-details-panel {
  background: var(--bg-page);
  border-radius: var(--radius-xl);
  border: 1px solid var(--border-light);
  overflow: hidden;
}

.role-tabs-bar {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  background: #ffffff;
  border-bottom: 1px solid var(--border-light);
}

.role-tab-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 20px 24px;
  background: transparent;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: left;
  border-bottom: 3px solid transparent;
}

.role-tab-item:hover {
  background: var(--bg-subtle);
}

.role-tab-item.active {
  background: var(--bg-page);
  border-bottom-color: var(--primary-color);
}

.role-avatar-circle {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--primary-light);
  color: var(--primary-color);
  font-weight: 800;
  font-size: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.role-tab-item.active .role-avatar-circle {
  background: var(--primary-color);
  color: #ffffff;
}

.role-tab-text {
  display: flex;
  flex-direction: column;
}

.r-name {
  font-size: 15px;
  font-weight: 700;
  color: var(--text-title);
}

.role-tab-item.active .r-name {
  color: var(--primary-color);
}

.r-title {
  font-size: 11px;
  color: var(--text-secondary);
}

.role-panel-content {
  padding: 36px;
}

/* 左侧对比与文案 */
.role-header-intro {
  margin-bottom: 24px;
}

.role-h3 {
  font-size: 24px;
  font-weight: 800;
  color: var(--text-title);
  margin-bottom: 8px;
}

.role-p {
  font-size: 14px;
  color: var(--text-regular);
}

.compare-box {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 28px;
}

.compare-col {
  padding: 18px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-light);
}

.compare-col.pain {
  background: #fffafa;
  border-color: #ffd6d6;
}

.compare-col.value {
  background: #f6fffa;
  border-color: #c9f2db;
}

.col-head {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 700;
  color: var(--text-title);
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px dashed var(--border-light);
}

.icon-danger { color: var(--danger-color); }
.icon-success { color: var(--success-color); }

.compare-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.compare-list li {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  font-size: 12px;
  color: var(--text-main);
  line-height: 1.5;
}

.bullet-cross {
  color: var(--danger-color);
  font-weight: 700;
}

.bullet-check {
  color: var(--success-color);
  font-weight: 700;
}

/* 响应式断点 */
@media screen and (max-width: 1200px) {
  .role-panel-content {
    gap: 32px;
  }
}

@media screen and (max-width: 992px) {
  .synergy-nodes-wrapper {
    flex-direction: column;
  }
  .flow-connector {
    transform: rotate(90deg);
    margin: 12px 0;
  }
  .role-tabs-bar {
    grid-template-columns: 1fr;
  }
}

@media screen and (max-width: 768px) {
  .compare-box {
    grid-template-columns: 1fr;
  }
  .role-panel-content {
    padding: 20px;
  }
}
</style>
