<template>
  <section id="contact" class="cta-section">
    <div class="yzp-container">
      <div class="cta-card">
        <!-- 装饰背景光效 -->
        <div class="cta-glow-circle"></div>

        <div class="cta-content-grid">
          <!-- 左侧号召文案 -->
          <div class="cta-text-side">
            <div class="cta-tag">
              <el-icon><Lightning /></el-icon>
              限时申请 · 免费定制办案方案
            </div>
            <h2 class="cta-title">准备好让您的破产案件办理<br />更智慧、更合规、更高效了吗？</h2>
            <p class="cta-desc">
              立即预约 1 对 1 专家演示，获取针对您所在法院、破产管理人律所或金融机构的定制化破产重整数字化部署方案与专属试用账号。
            </p>

            <div class="cta-highlights">
              <div class="hl-item">
                <el-icon><CircleCheckFilled /></el-icon>
                <span>30 分钟极速响应，专属资深司法顾问一对一深度演示</span>
              </div>
              <div class="hl-item">
                <el-icon><CircleCheckFilled /></el-icon>
                <span>免费提供全套标准化破产文书模板及清偿试算模型</span>
              </div>
              <div class="hl-item">
                <el-icon><CircleCheckFilled /></el-icon>
                <span>支持私有化部署、政务云部署与安全 SaaS 订阅模式</span>
              </div>
            </div>

            <div class="cta-hotline-box">
              <div class="hl-icon">
                <el-icon><Phone /></el-icon>
              </div>
              <div class="hl-text">
                <div class="hl-label">全国统一咨询与紧急办案热线</div>
                <div class="hl-val">400-820-9688 <span class="hl-note">(7×24 小时服务支持)</span></div>
              </div>
            </div>
          </div>

          <!-- 右侧极简表单直达 -->
          <div class="cta-form-side">
            <div class="fast-booking-card">
              <div class="card-head">
                <h3 class="form-title">预约 1 对 1 专属演示</h3>
                <p class="form-sub">填写以下信息，司法科技专家将在 30 分钟内与您联系</p>
              </div>

              <el-form
                ref="fastFormRef"
                :model="formData"
                :rules="rules"
                label-position="top"
                class="fast-form"
              >
                <el-form-item label="您的姓名" prop="name">
                  <el-input
                    v-model="formData.name"
                    placeholder="例如：张律师 / 李法官"
                    prefix-icon="User"
                  />
                </el-form-item>

                <el-form-item label="联系电话 (手机)" prop="phone">
                  <el-input
                    v-model="formData.phone"
                    placeholder="请输入11位手机号码"
                    prefix-icon="Phone"
                  />
                </el-form-item>

                <el-form-item label="单位名称" prop="orgName">
                  <el-input
                    v-model="formData.orgName"
                    placeholder="请输入您所在单位名称"
                    prefix-icon="OfficeBuilding"
                  />
                </el-form-item>

                <el-button
                  type="primary"
                  size="large"
                  class="btn-submit-fast"
                  :loading="submitting"
                  @click="handleFastSubmit"
                >
                  <el-icon><Check /></el-icon>
                  立即提交预约演示申请
                </el-button>

                <div class="form-privacy-tip">
                  <el-icon><Lock /></el-icon>
                  严格遵守信息安全保密协议，您的个人与案情信息将得到银行级加密保护
                </div>
              </el-form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import type { FormInstance, FormRules } from 'element-plus';
import { ElMessage } from 'element-plus';

const fastFormRef = ref<FormInstance>();
const submitting = ref(false);

const formData = reactive({
  name: '',
  phone: '',
  orgName: '',
});

const rules = reactive<FormRules>({
  name: [{ required: true, message: '请输入您的姓名', trigger: 'blur' }],
  phone: [
    { required: true, message: '请输入联系电话', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的11位手机号', trigger: 'blur' }
  ],
  orgName: [{ required: true, message: '请输入单位名称', trigger: 'blur' }],
});

const handleFastSubmit = async () => {
  if (!fastFormRef.value) return;
  await fastFormRef.value.validate((valid) => {
    if (valid) {
      submitting.value = true;
      setTimeout(() => {
        submitting.value = false;
        ElMessage.success('预约演示申请提交成功！专属司法信息化顾问将在30分钟内与您联系。');
        formData.name = '';
        formData.phone = '';
        formData.orgName = '';
      }, 1000);
    }
  });
};
</script>

<style scoped>
.cta-section {
  padding: 80px 0;
  background-color: #ffffff;
}

.cta-card {
  background: linear-gradient(135deg, #0a2540 0%, #0d53d6 60%, #1a73e8 100%);
  border-radius: var(--radius-xl);
  padding: 56px 48px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 24px 60px rgba(13, 83, 214, 0.25);
  color: #ffffff;
}

.cta-glow-circle {
  position: absolute;
  top: -100px;
  right: -100px;
  width: 500px;
  height: 500px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0) 70%);
  pointer-events: none;
}

.cta-content-grid {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 48px;
  align-items: center;
  position: relative;
  z-index: 2;
}

/* 左侧内容 */
.cta-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(255, 255, 255, 0.18);
  color: #ffd666;
  font-size: 13px;
  font-weight: 700;
  padding: 4px 14px;
  border-radius: var(--radius-pill);
  margin-bottom: 20px;
  border: 1px solid rgba(255, 255, 255, 0.25);
}

.cta-title {
  font-size: 36px;
  font-weight: 850;
  line-height: 1.25;
  margin-bottom: 16px;
  letter-spacing: -0.5px;
}

.cta-desc {
  font-size: 15px;
  color: rgba(255, 255, 255, 0.85);
  line-height: 1.7;
  margin-bottom: 28px;
}

.cta-highlights {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 32px;
}

.hl-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.95);
}

.hl-item .el-icon {
  color: #52c41a;
  font-size: 16px;
  flex-shrink: 0;
}

.cta-hotline-box {
  display: flex;
  align-items: center;
  gap: 14px;
  background: rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 14px 20px;
  border-radius: var(--radius-lg);
}

.hl-icon {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--primary-color);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  color: #ffffff;
}

.hl-text {
  display: flex;
  flex-direction: column;
}

.hl-label {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.75);
}

.hl-val {
  font-size: 20px;
  font-weight: 800;
  font-family: 'Plus Jakarta Sans', sans-serif;
  letter-spacing: 0.5px;
}

.hl-note {
  font-size: 12px;
  font-weight: normal;
  color: rgba(255, 255, 255, 0.8);
}

/* 右侧快速表单卡 */
.fast-booking-card {
  background: #ffffff;
  border-radius: var(--radius-lg);
  padding: 32px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.2);
  color: var(--text-main);
}

.card-head {
  margin-bottom: 20px;
  text-align: center;
}

.form-title {
  font-size: 20px;
  font-weight: 800;
  color: var(--text-title);
  margin-bottom: 4px;
}

.form-sub {
  font-size: 12px;
  color: var(--text-secondary);
}

.fast-form :deep(.el-form-item__label) {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-title);
  padding-bottom: 4px;
}

.btn-submit-fast {
  width: 100%;
  margin-top: 12px;
  font-weight: 700;
  font-size: 15px;
  border-radius: var(--radius-md);
  background: var(--primary-gradient);
  border: none;
  box-shadow: 0 6px 18px rgba(13, 83, 214, 0.3);
}

.form-privacy-tip {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 11px;
  color: var(--text-muted);
  margin-top: 14px;
  text-align: center;
}

/* 响应式适配 */
@media screen and (max-width: 1200px) {
  .cta-content-grid {
    grid-template-columns: 1fr;
  }
}

@media screen and (max-width: 768px) {
  .cta-card {
    padding: 32px 20px;
  }
  .cta-title {
    font-size: 26px;
  }
  .fast-booking-card {
    padding: 20px;
  }
}
</style>
