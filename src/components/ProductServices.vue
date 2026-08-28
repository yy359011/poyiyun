<template>
  <section id="services" class="services-section">
    <div class="yzp-container">
      <!-- 统一区块标题 -->
      <div class="section-header">
        <div class="section-tag">
          <el-icon><Grid /></el-icon>
          三大核心产品服务矩阵
        </div>
        <h2 class="section-title">全方位重塑破产审理与重组协同数字化体验</h2>
        <p class="section-subtitle">
          深度贴合全国破产审判实践与破产管理人工作规程，提供从立案受理到终结清偿的全链路专业 SaaS 产品服务
        </p>
      </div>

      <!-- 服务切换大选项卡 -->
      <div class="service-nav-tabs" id="services-tabs" role="tablist">
        <div
          v-for="service in productServices"
          :key="service.id"
          role="tab"
          :aria-selected="currentServiceId === service.id"
          tabindex="0"
          :class="['service-tab-btn', { active: currentServiceId === service.id }]"
          :id="'service-tab-' + service.key"
          @click="selectService(service.id)"
          @keydown.enter="selectService(service.id)"
          @keydown.space.prevent="selectService(service.id)"
        >
          <div class="tab-icon-box">
            <el-icon v-if="service.key === 'case'"><FolderChecked /></el-icon>
            <el-icon v-else-if="service.key === 'meeting'"><VideoCamera /></el-icon>
            <el-icon v-else><Promotion /></el-icon>
          </div>
          <div class="tab-text-info">
            <span class="tab-title">{{ service.title }}</span>
            <span class="tab-badge">{{ service.badge }}</span>
          </div>
        </div>
      </div>

      <!-- 当前选中服务详情全景展区 -->
      <div class="service-showcase-panel" v-if="currentService">
        <transition name="service-tab-fade" mode="out-in">
          <div :key="currentService.id" class="showcase-grid">
          <!-- 左侧服务特性深度阐述 -->
          <div class="showcase-info-col">
            <h3 class="showcase-title">{{ currentService.title }}</h3>

            <!-- 核心功能卡片网格 -->
            <div class="features-list">
              <div
                v-for="(feat, fIdx) in currentService.features"
                :key="fIdx"
                class="feature-card-item"
              >
                <div class="feature-head">
                  <div class="feature-num-dot">{{ fIdx + 1 }}</div>
                  <h4 class="feature-item-title">{{ feat.title }}</h4>
                </div>
                <p class="feature-item-desc">{{ feat.desc }}</p>
              </div>
            </div>
          </div>

          <!-- 右侧图片展示区 -->
          <div class="showcase-interactive-col">
            <!-- 案件全流程管理 -->
            <div v-if="currentService.key === 'case'" class="demo-image-window">
              <img :src="anjianImg" alt="案件全流程管理" />
            </div>

            <!-- 智慧债权人会议 -->
            <div v-else-if="currentService.key === 'meeting'" class="demo-image-window">
              <img :src="huiyiImg" alt="智慧债权人会议" />
            </div>

            <!-- 智能电子送达 -->
            <div v-else class="demo-image-window">
              <img :src="songdaImg" alt="智能电子送达" />
            </div>
          </div>
        </div>
      </transition>
    </div>
  </div>

    <!-- 司法规范文书与报表导出提示弹窗 -->
    <el-dialog v-model="showDocPreview" title="司法规范报表生成成功" width="480px">
      <div style="text-align: center; padding: 10px 0;">
        <el-icon style="font-size: 48px; color: var(--success-color);"><CircleCheckFilled /></el-icon>
        <h4 style="margin: 12px 0 6px; font-size: 17px; color: var(--text-title);">《破产案件审理情况统计表(最高院司法规范)》已就绪</h4>
        <p style="font-size: 13px; color: var(--text-secondary); line-height: 1.5;">
          已根据 (2025)浙01破18号 案件原始区块链存证数据与债权台账，自动汇算并生成符合最高院破产审判信息规范标准报表及《债权确认台账》。
        </p>
      </div>
      <template #footer>
        <el-button @click="showDocPreview = false">关闭</el-button>
        <el-button type="primary" @click="handleDownloadSampleDoc">
          <el-icon><Download /></el-icon>
          模拟下载报表(Excel/PDF)
        </el-button>
      </template>
    </el-dialog>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { productServices } from '../data/mockData';
import { ElMessage } from 'element-plus';
import anjianImg from '../images/anjian.png';
import huiyiImg from '../images/huiyi.png';
import songdaImg from '../images/songda.png';

defineEmits<{
  (e: 'open-demo-dialog'): void;
}>();

const currentServiceId = ref('case_management');
const currentService = computed(() => {
  return productServices.find(s => s.id === currentServiceId.value) || productServices[0];
});

const selectService = (id: string) => {
  currentServiceId.value = id;
};

const auditMsg = ref('');
const showDocPreview = ref(false);
const myVote = ref<'agree' | 'oppose' | 'waive'>('agree');
const activeRbacRole = ref<'admin' | 'judge' | 'creditor' | 'debtor'>('admin');

const switchRbacRole = (role: 'admin' | 'judge' | 'creditor' | 'debtor') => {
  activeRbacRole.value = role;
  const roleMap: Record<string, string> = {
    admin: '【管理人团队权限】：已切换至破产案件全流程主导办案模式（支持债权批量导入、财产变价处置与文书草拟）。',
    judge: '【法官合议庭权限】：已切换至司法监督审判模式（享有裁定核发、程序监督、债权表终审裁定权限）。',
    creditor: '【债权人/代理人权限】：已切换至申报与维权模式（支持债权填报、证据上传、受让变更与在线表决）。',
    debtor: '【债务人高管权限】：已切换至清算配合模式（享有财产账册移交、情况陈述与职工清册核对权限）。'
  };
  ElMessage.info(roleMap[role]);
};

const simulateBatchImport = () => {
  ElMessage.success('成功完成 Excel 债权数据批量导入：已校验 142 笔普通债权，OCR凭证比对 100% 通过，数据已即时上链存证！');
};

const handleGenerateJudicialReport = () => {
  showDocPreview.value = true;
  ElMessage.success('已自动提取案件全量数据，秒级生成《破产案件审理情况统计表(最高院标准)》与《债权确认台账》！');
};

const handleVerifyBlockchainHash = () => {
  ElMessage.success('区块链原始存证校验成功：区块高度 #289410，存证哈希 0x8f3c4e91a 完整无篡改，具备法定司法存证效力！');
};

const simulateAuditAction = () => {
  auditMsg.value = '智能审核完成：100%账目平衡';
  ElMessage.success('智能审核复核完毕，利息核算无误，利息停止日符合法律规定！');
  setTimeout(() => {
    auditMsg.value = '';
  }, 3500);
};

const simulateFinanceExport = () => {
  ElMessage.success('已自动生成《资金流水穿透审计专项报告(含异常抽逃追收线索清单).pdf》！');
};

const handleBatchExportNotice = () => {
  ElMessage.success('已打包批量导出 (2025)破字第09号 3,842份《电子保全证书(司法上链版).zip》！');
};

const handleVote = (type: 'agree' | 'oppose' | 'waive') => {
  myVote.value = type;
  const map = { agree: '赞成', oppose: '反对', waive: '弃权' };
  ElMessage.success(`您已成功行使表决权：【${map[type]}】，表决结果已实时加权计入大屏并区块链存证！`);
};

const handleDownloadSampleDoc = () => {
  showDocPreview.value = false;
  ElMessage.success('《破产案件审理情况统计表(最高院标准).xlsx》已成功导出！');
};
</script>

<style scoped>
.services-section {
  padding: 80px 0;
  background-color: var(--bg-page);
  border-bottom: 1px solid var(--border-light);
}

/* 顶部三大选项卡 */
.service-nav-tabs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 40px;
}

.service-tab-btn {
  display: flex;
  align-items: center;
  gap: 16px;
  background: #ffffff;
  border: 1px solid var(--border-light);
  padding: 20px 24px;
  border-radius: var(--radius-lg);
  cursor: pointer;
  user-select: none;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  text-align: left;
  box-shadow: var(--shadow-sm);
  outline: none;
}

.service-tab-btn:focus-visible {
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px rgba(13, 83, 214, 0.15);
}

.service-tab-fade-enter-active,
.service-tab-fade-leave-active {
  transition: opacity 0.22s ease, transform 0.22s ease;
}

.service-tab-fade-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.service-tab-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

.service-tab-btn:hover {
  transform: translateY(-2px);
  border-color: rgba(13, 83, 214, 0.3);
  box-shadow: 0 8px 24px rgba(13, 83, 214, 0.08);
}

.service-tab-btn.active {
  background: #ffffff;
  border-color: var(--primary-color);
  box-shadow: 0 8px 28px rgba(13, 83, 214, 0.14);
  position: relative;
}

.service-tab-btn.active::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 20%;
  right: 20%;
  height: 3px;
  background: var(--primary-gradient);
  border-radius: 3px 3px 0 0;
}

.tab-icon-box {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: var(--bg-subtle);
  color: var(--text-regular);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  flex-shrink: 0;
  transition: all 0.25s ease;
}

.service-tab-btn.active .tab-icon-box {
  background: var(--primary-light);
  color: var(--primary-color);
}

.tab-text-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.tab-title {
  font-size: 17px;
  font-weight: 700;
  color: var(--text-title);
}

.service-tab-btn.active .tab-title {
  color: var(--primary-color);
}

.tab-badge {
  font-size: 12px;
  color: var(--text-muted);
}

.service-tab-btn.active .tab-badge {
  color: var(--text-secondary);
  font-weight: 500;
}

/* 详情展区大白卡 */
.service-showcase-panel {
  background: #ffffff;
  border-radius: var(--radius-xl);
  border: 1px solid var(--border-light);
  box-shadow: 0 16px 40px rgba(16, 28, 61, 0.06);
  padding: 44px;
}

.showcase-grid {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 48px;
  align-items: start;
}

/* 左侧内容 */
.service-meta-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--gold-bg);
  color: var(--gold-color);
  padding: 4px 12px;
  border-radius: var(--radius-pill);
  font-size: 12px;
  font-weight: 700;
  border: 1px solid rgba(212, 136, 6, 0.2);
  margin-bottom: 12px;
}

.showcase-title {
  font-size: 28px;
  font-weight: 800;
  color: var(--text-title);
  margin-bottom: 24px;
}

.showcase-desc {
  font-size: 15px;
  color: var(--text-regular);
  line-height: 1.7;
  margin-bottom: 28px;
}

/* 功能卡片列表 */
.features-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 28px;
}

.feature-card-item {
  background: var(--bg-page);
  padding: 16px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-light);
  display: flex;
  flex-direction: column;
}

.feature-head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.feature-num-dot {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--primary-light);
  color: var(--primary-color);
  font-size: 11px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.feature-item-title {
  font-size: 14px;
  font-weight: 700;
  color: var(--text-title);
}

.feature-item-desc {
  font-size: 12px;
  color: var(--text-secondary);
  line-height: 1.5;
  margin-bottom: 10px;
  flex-grow: 1;
}

/* 效能小条 */
.metrics-strip {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  background: var(--primary-lighter);
  border: 1px solid rgba(13, 83, 214, 0.15);
  padding: 16px;
  border-radius: var(--radius-md);
  margin-bottom: 24px;
}

.metric-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.metric-val {
  font-size: 18px;
  font-weight: 800;
  color: var(--primary-color);
  font-family: 'Plus Jakarta Sans', sans-serif;
}

.metric-lbl {
  font-size: 11px;
  color: var(--text-secondary);
  font-weight: 500;
}

/* 右侧图片展示区 */
.showcase-interactive-col {
  display: flex;
  align-items: flex-start;
}

.demo-image-window {
  width: 100%;
  line-height: 0;
}

.demo-image-window img {
  width: 100%;
  height: auto;
  display: block;
  object-fit: cover;
}

/* 右侧交互窗口 */
.demo-interactive-window {
  background: #ffffff;
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-light);
  box-shadow: var(--shadow-md);
  overflow: hidden;
}

.demo-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: #f8fafc;
  border-bottom: 1px solid var(--border-light);
  gap: 12px;
  flex-wrap: wrap;
}

.demo-title {
  font-size: 13px;
  font-weight: 700;
  color: var(--text-title);
  display: flex;
  align-items: center;
  gap: 6px;
}

/* 案件全流程智能管理 · 业务数据底座工作台专属样式 */
.case-header-badges {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.tenant-pill {
  font-size: 11px;
  background: #f0f5ff;
  color: #1d39c4;
  border: 1px solid #adc6ff;
  padding: 2px 8px;
  border-radius: var(--radius-sm);
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-weight: 600;
}

.chain-pill {
  font-size: 11px;
  background: #f6ffed;
  color: #389e0d;
  border: 1px solid #b7eb8f;
  padding: 2px 8px;
  border-radius: var(--radius-sm);
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-weight: 600;
}

/* 案件全景基础信息 & RBAC 多角色分级管控体系 */
.case-meta-panel {
  background: #f8fafc;
  border: 1px solid var(--border-light);
  border-radius: var(--radius-md);
  padding: 12px;
  margin-bottom: 10px;
}

.case-meta-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.case-base-info {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.case-badge-no {
  background: var(--primary-color);
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 3px;
  font-family: monospace;
}

.case-name-text {
  font-size: 13px;
  font-weight: 700;
  color: var(--text-title);
}

.rbac-role-strip {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 10px;
  padding-top: 8px;
  border-top: 1px dashed var(--border-light);
  flex-wrap: wrap;
}

.rbac-lbl {
  font-size: 11px;
  font-weight: 600;
  color: var(--text-secondary);
  display: flex;
  align-items: center;
  gap: 4px;
}

.rbac-chips-row {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.rbac-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  padding: 3px 8px;
  border-radius: var(--radius-sm);
  background: #ffffff;
  border: 1px solid var(--border-light);
  color: var(--text-main);
  cursor: pointer;
  transition: all 0.2s ease;
}

.rbac-chip:hover {
  border-color: var(--primary-color);
  color: var(--primary-color);
}

.rbac-chip.active {
  background: #e6f0ff;
  border-color: var(--primary-color);
  color: var(--primary-color);
  font-weight: 700;
}

.r-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #52c41a;
}

/* 债权录入与批量导入台账卡片 */
.case-claim-import-card {
  background: #ffffff;
  border: 1px solid var(--border-light);
  border-radius: var(--radius-md);
  padding: 12px;
  margin-bottom: 10px;
}

.import-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
  flex-wrap: wrap;
  gap: 8px;
}

.import-stat-summary {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.imp-title {
  font-size: 12px;
  font-weight: 700;
  color: var(--text-title);
}

.imp-count {
  font-size: 11px;
  color: var(--text-secondary);
}

.imp-count strong {
  color: var(--primary-color);
  font-weight: 700;
}

.import-details-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.agent-identity-box {
  background: #f4f8ff;
  border: 1px solid #d0e2ff;
  border-radius: var(--radius-sm);
  padding: 8px 10px;
}

.agent-tag-title {
  font-size: 11px;
  font-weight: 700;
  color: #0d53d6;
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 4px;
}

.agent-desc {
  font-size: 11px;
  color: var(--text-secondary);
  line-height: 1.45;
}

.claim-groups-box {
  background: #fafafa;
  border: 1px solid var(--border-light);
  border-radius: var(--radius-sm);
  padding: 8px 10px;
}

.groups-title {
  font-size: 11px;
  font-weight: 700;
  color: var(--text-title);
  margin-bottom: 6px;
}

.groups-pills-list {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.grp-pill {
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 3px;
  background: #ffffff;
  border: 1px solid #d9d9d9;
  color: var(--text-main);
  white-space: nowrap;
}

.grp-pill.priority {
  border-color: #ffd591;
  background: #fffbe6;
  color: #d46b08;
  font-weight: 600;
}

.grp-pill.labor {
  border-color: #b7eb8f;
  background: #f6ffed;
  color: #389e0d;
}

.grp-pill.tax {
  border-color: #adc6ff;
  background: #f0f5ff;
  color: #1d39c4;
}

.grp-pill.common {
  border-color: #d9d9d9;
  background: #ffffff;
  color: var(--text-secondary);
}

/* 司法规范报表生成面板 */
.judicial-report-panel {
  background: #f6ffed;
  border: 1px solid #b7eb8f;
  border-radius: var(--radius-md);
  padding: 10px 12px;
  margin-bottom: 10px;
}

.report-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
  flex-wrap: wrap;
  gap: 8px;
}

.rep-title {
  font-size: 12px;
  font-weight: 700;
  color: #237804;
  display: flex;
  align-items: center;
  gap: 6px;
}

.rep-actions {
  display: flex;
  gap: 6px;
}

.report-templates-row {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.rep-tag {
  font-size: 10px;
  background: #ffffff;
  border: 1px solid #b7eb8f;
  color: #237804;
  padding: 2px 6px;
  border-radius: 3px;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  white-space: nowrap;
}

/* 全量操作审计日志与容灾备份 */
.audit-backup-card {
  background: #fafbfc;
  border: 1px solid var(--border-light);
  border-radius: var(--radius-md);
  padding: 10px 12px;
}

.audit-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
  flex-wrap: wrap;
  gap: 6px;
}

.audit-title {
  font-size: 12px;
  font-weight: 700;
  color: var(--text-title);
  display: flex;
  align-items: center;
  gap: 4px;
}

.audit-status-tag {
  font-size: 10px;
  color: #007a4d;
  font-weight: 600;
  background: #e6f7ef;
  padding: 2px 6px;
  border-radius: 3px;
}

.audit-logs-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.audit-log-row {
  font-size: 10px;
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--text-main);
  background: #ffffff;
  padding: 4px 8px;
  border-radius: 3px;
  border: 1px solid #f0f0f0;
}

.audit-log-row.backup {
  background: #f0f7ff;
  border-color: #d6e4ff;
}

.log-time {
  font-family: monospace;
  color: var(--text-secondary);
  flex-shrink: 0;
}

.log-actor {
  font-weight: 700;
  color: var(--primary-color);
  flex-shrink: 0;
}

.log-action {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.log-hash {
  font-family: monospace;
  color: #8c8c8c;
  flex-shrink: 0;
}

.log-ok {
  color: #52c41a;
  font-weight: 700;
  flex-shrink: 0;
}

/* 会议三阶段全流程指示器 */
.meeting-process-stepper {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #ffffff;
  border: 1px solid var(--border-light);
  border-radius: var(--radius-md);
  padding: 8px 16px;
}

.step-node {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  color: var(--text-muted);
}

.step-node.done {
  color: var(--success-color);
  font-weight: 600;
}

.step-node.active {
  color: var(--primary-color);
  font-weight: 700;
}

.step-dot {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #e4e7ed;
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: 700;
}

.step-node.done .step-dot {
  background: var(--success-color);
}

.step-node.active .step-dot {
  background: var(--primary-color);
}

.step-line {
  flex: 1;
  height: 2px;
  background: #e4e7ed;
  margin: 0 10px;
}

.step-line.active {
  background: var(--primary-color);
}

/* 智能送达模式切换与场景指示 */
.notice-mode-toggle {
  display: flex;
  align-items: center;
  gap: 6px;
}

.mode-badge {
  font-size: 11px;
  padding: 3px 8px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--border-light);
  color: var(--text-secondary);
  background: #ffffff;
  font-weight: 500;
}

.mode-badge.active {
  background: var(--primary-light);
  color: var(--primary-color);
  border-color: rgba(13, 83, 214, 0.3);
  font-weight: 700;
}

.cert-action-right {
  margin-left: auto;
  flex-shrink: 0;
}

.live-status {
  font-size: 11px;
  color: var(--danger-color);
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 4px;
}

.live-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--danger-color);
  animation: pulse-dot 1.5s infinite;
}

.demo-body {
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* 债权审核卡片 */
.claim-audit-card {
  background: #f8fafc;
  padding: 16px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-light);
}

.claim-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--border-light);
}

.claim-org {
  font-size: 13px;
  font-weight: 700;
  color: var(--text-title);
}

.claim-type {
  font-size: 11px;
  background: #e6f7ff;
  color: #1890ff;
  padding: 2px 8px;
  border-radius: var(--radius-sm);
  font-weight: 600;
}

.claim-calc-grid {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.calc-row {
  display: flex;
  align-items: center;
  font-size: 12px;
}

.c-label {
  width: 140px;
  color: var(--text-secondary);
}

.c-val {
  font-weight: 700;
  color: var(--text-main);
  width: 130px;
  font-family: monospace;
}

.c-val.text-strike {
  text-decoration: line-through;
  color: var(--text-muted);
}

.c-val.primary-big {
  color: var(--primary-color);
  font-size: 14px;
}

.c-status {
  font-size: 11px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.c-status.verified { color: var(--success-color); }
.c-status.stop { color: var(--danger-color); }
.c-status.ok { color: var(--primary-color); font-weight: 600; }

.calc-row.total {
  margin-top: 4px;
  padding-top: 8px;
  border-top: 1px dashed var(--border-light);
}

.demo-interactive-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.doc-matrix-box {
  background: #f8fafc;
  padding: 12px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-light);
}

.doc-matrix-title {
  font-size: 11px;
  font-weight: 600;
  color: var(--text-secondary);
  margin-bottom: 8px;
}

.doc-tags-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.doc-pill {
  font-size: 11px;
  background: #ffffff;
  padding: 3px 8px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-light);
  color: var(--text-main);
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

/* 会议表决演示 */
.meeting-proposal-card {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.proposal-badge {
  display: inline-block;
  align-self: flex-start;
  font-size: 11px;
  background: var(--primary-light);
  color: var(--primary-color);
  padding: 2px 8px;
  border-radius: var(--radius-sm);
  font-weight: 600;
}

.proposal-title {
  font-size: 15px;
  font-weight: 700;
  color: var(--text-title);
}

.proposal-law-tip {
  font-size: 11px;
  color: var(--text-secondary);
  background: #f4f6fb;
  padding: 8px 12px;
  border-radius: var(--radius-sm);
  display: flex;
  align-items: flex-start;
  gap: 6px;
  line-height: 1.5;
}

.live-vote-controls {
  background: #f8fafc;
  padding: 12px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-light);
}

.vote-action-text {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-main);
  margin-bottom: 8px;
}

.vote-buttons-row {
  display: flex;
  gap: 10px;
}

.vote-stat-bars {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.stat-bar-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.stat-bar-header {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: var(--text-secondary);
  font-weight: 600;
}

.stat-num-pass {
  color: var(--success-color);
  font-weight: 700;
}

.legal-conclusion-tag {
  background: var(--success-light);
  border: 1px solid rgba(0, 181, 120, 0.25);
  color: #007a4d;
  font-size: 11px;
  padding: 8px 12px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: flex-start;
  gap: 6px;
  line-height: 1.5;
  font-weight: 500;
}

/* 送达演示 */
.notice-task-header {
  background: #f8fafc;
  padding: 12px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-light);
}

.task-info-top {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  font-weight: 700;
  color: var(--text-title);
  margin-bottom: 4px;
}

.task-progress-mini {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: var(--text-secondary);
}

.rate-high {
  color: var(--success-color);
  font-weight: 700;
}

.notice-timeline-feed {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.timeline-log-item {
  display: grid;
  grid-template-columns: 60px 65px 1fr auto;
  gap: 8px;
  align-items: center;
  font-size: 11px;
  padding: 8px 10px;
  background: #ffffff;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-light);
}

.log-time {
  color: var(--text-muted);
  font-family: monospace;
}

.log-channel {
  font-size: 10px;
  padding: 1px 6px;
  border-radius: var(--radius-pill);
  text-align: center;
  font-weight: 600;
}

.log-channel.sms { background: #e6f7ff; color: #1890ff; }
.log-channel.wx { background: #f6ffed; color: #52c41a; }
.log-channel.auto { background: #fff7e6; color: #fa8c16; }

.log-target {
  font-weight: 600;
  color: var(--text-title);
  margin-bottom: 2px;
}

.log-status-text {
  font-size: 10px;
  color: var(--text-secondary);
}

.log-cert-tag {
  font-size: 10px;
  color: var(--primary-color);
  background: var(--primary-light);
  padding: 2px 6px;
  border-radius: var(--radius-sm);
  font-weight: 600;
}

.log-cert-tag.orange {
  color: var(--warning-color);
  background: var(--warning-light);
}

.cert-preview-card {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #f4f8ff;
  border: 1px solid rgba(13, 83, 214, 0.2);
  padding: 10px 14px;
  border-radius: var(--radius-md);
}

.cert-icon-left {
  font-size: 24px;
  color: var(--primary-color);
}

.cert-h {
  font-size: 12px;
  font-weight: 700;
  color: var(--text-title);
}

.cert-p {
  font-size: 11px;
  color: var(--text-secondary);
  line-height: 1.4;
}

/* 响应式断点 */
@media screen and (max-width: 1200px) {
  .showcase-grid {
    grid-template-columns: 1fr;
  }
}

@media screen and (max-width: 992px) {
  .service-nav-tabs {
    grid-template-columns: 1fr;
  }
  .service-showcase-panel {
    padding: 24px;
  }
}

@media screen and (max-width: 768px) {
  .features-list {
    grid-template-columns: 1fr;
  }
  .metrics-strip {
    grid-template-columns: 1fr;
    gap: 8px;
  }
  .timeline-log-item {
    grid-template-columns: 1fr;
    gap: 4px;
  }
}
</style>
