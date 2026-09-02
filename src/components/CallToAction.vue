<template>
  <section id="contact" class="contact-section">
    <div class="yzp-container">
      <!-- 顶部标题区 -->
      <div class="section-header">
        <div class="section-tag">
          <span class="dot"></span>
          全天候响应 · 专业服务团队
        </div>
        <h2 class="section-title">联系我们 开启智慧协同之旅</h2>
      </div>

      <!-- 主体左右两栏 -->
      <div class="ct-body">
        <!-- 左栏：3 张联系卡 -->
        <div class="ct-col-left">
          <!-- 1. 全国咨询热线 -->
          <div class="ct-card hotline-card">
            <div class="card-deco-circle"></div>
            <div class="hotline-head">
              <div class="cc-icon">
                <el-icon><Service /></el-icon>
              </div>
              <h3 class="cc-title">全国咨询热线</h3>
            </div>
            <p class="cc-desc">7×24小时为您提供产品咨询与售后服务</p>
            <a href="tel:4008209688" class="cc-phone">400-820-9688</a>
          </div>

          <!-- 2. 区域联系方式 -->
          <div class="ct-card region-card">
            <div class="cc-head">
              <div class="cc-icon small location">
                <el-icon><LocationFilled /></el-icon>
              </div>
              <h3 class="cc-title-sm">区域联系方式</h3>
            </div>
            <ul class="region-list">
              <li v-for="r in regionList" :key="r.name">
                <span class="rl-name">{{ r.name }}</span>
                <a :href="'tel:' + r.tel" class="rl-tel">{{ r.tel }}</a>
              </li>
            </ul>
          </div>

          <!-- 3. 微信客服 -->
          <div class="ct-card wechat-card">
            <div class="wc-left">
              <div class="cc-head">
                <div class="cc-icon small wechat">
                  <svg viewBox="0 0 32 32" width="18" height="18">
                    <path fill="#ffffff" d="M12 4C6.5 4 2 7.8 2 12.6c0 2.7 1.5 5.1 3.8 6.7L5 22l3-1.5c1.2.3 2.4.5 3.7.5.3 0 .6 0 .9-.1-.2-.6-.3-1.2-.3-1.9 0-4.3 4.1-7.7 9.1-7.7.3 0 .6 0 .9.1C21.6 7 17.2 4 12 4zm-3 5a1.2 1.2 0 1 1 0 2.4A1.2 1.2 0 0 1 9 9zm6 0a1.2 1.2 0 1 1 0 2.4A1.2 1.2 0 0 1 15 9z"/>
                    <path fill="#07c160" d="M30 19.8c0-3.9-3.9-7.1-8.7-7.1s-8.7 3.2-8.7 7.1c0 3.9 3.9 7.1 8.7 7.1.9 0 1.7-.1 2.5-.4l2.5 1.3-.8-2.2c2-1.3 3.3-3.4 3.3-5.8zm-11.5-2.6a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2zm5.6 0a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2z"/>
                  </svg>
                </div>
                <h3 class="cc-title-sm">微信客服</h3>
              </div>
              <p class="wc-desc">扫码添加企业微信<br/>获取一对一对专属服务</p>
            </div>
            <div class="wc-qr">
              <svg viewBox="0 0 100 100" width="100" height="100">
                <rect width="100" height="100" fill="#ffffff"/>
                <g fill="#1a1a1a">
                  <!-- 左上定位块 -->
                  <rect x="6" y="6" width="22" height="22"/>
                  <rect x="10" y="10" width="14" height="14" fill="#ffffff"/>
                  <rect x="14" y="14" width="6" height="6"/>
                  <!-- 右上定位块 -->
                  <rect x="72" y="6" width="22" height="22"/>
                  <rect x="76" y="10" width="14" height="14" fill="#ffffff"/>
                  <rect x="80" y="14" width="6" height="6"/>
                  <!-- 左下定位块 -->
                  <rect x="6" y="72" width="22" height="22"/>
                  <rect x="10" y="76" width="14" height="14" fill="#ffffff"/>
                  <rect x="14" y="80" width="6" height="6"/>
                  <!-- 随机码点 -->
                  <rect x="34" y="8" width="4" height="4"/>
                  <rect x="42" y="8" width="4" height="4"/>
                  <rect x="50" y="12" width="4" height="4"/>
                  <rect x="58" y="8" width="4" height="4"/>
                  <rect x="34" y="16" width="4" height="4"/>
                  <rect x="46" y="20" width="4" height="4"/>
                  <rect x="54" y="18" width="4" height="4"/>
                  <rect x="62" y="20" width="4" height="4"/>
                  <rect x="8" y="34" width="4" height="4"/>
                  <rect x="16" y="38" width="4" height="4"/>
                  <rect x="24" y="36" width="4" height="4"/>
                  <rect x="34" y="32" width="4" height="4"/>
                  <rect x="40" y="38" width="4" height="4"/>
                  <rect x="48" y="34" width="4" height="4"/>
                  <rect x="56" y="40" width="4" height="4"/>
                  <rect x="64" y="36" width="4" height="4"/>
                  <rect x="72" y="32" width="4" height="4"/>
                  <rect x="80" y="38" width="4" height="4"/>
                  <rect x="88" y="34" width="4" height="4"/>
                  <rect x="10" y="46" width="4" height="4"/>
                  <rect x="18" y="50" width="4" height="4"/>
                  <rect x="28" y="48" width="4" height="4"/>
                  <rect x="36" y="52" width="4" height="4"/>
                  <rect x="44" y="46" width="4" height="4"/>
                  <rect x="52" y="50" width="4" height="4"/>
                  <rect x="60" y="48" width="4" height="4"/>
                  <rect x="68" y="54" width="4" height="4"/>
                  <rect x="76" y="46" width="4" height="4"/>
                  <rect x="84" y="50" width="4" height="4"/>
                  <rect x="90" y="54" width="4" height="4"/>
                  <rect x="8" y="60" width="4" height="4"/>
                  <rect x="16" y="64" width="4" height="4"/>
                  <rect x="26" y="62" width="4" height="4"/>
                  <rect x="34" y="68" width="4" height="4"/>
                  <rect x="42" y="64" width="4" height="4"/>
                  <rect x="50" y="60" width="4" height="4"/>
                  <rect x="58" y="66" width="4" height="4"/>
                  <rect x="66" y="62" width="4" height="4"/>
                  <rect x="74" y="68" width="4" height="4"/>
                  <rect x="82" y="64" width="4" height="4"/>
                  <rect x="90" y="66" width="4" height="4"/>
                  <rect x="34" y="76" width="4" height="4"/>
                  <rect x="44" y="80" width="4" height="4"/>
                  <rect x="52" y="76" width="4" height="4"/>
                  <rect x="60" y="82" width="4" height="4"/>
                  <rect x="68" y="78" width="4" height="4"/>
                  <rect x="76" y="84" width="4" height="4"/>
                  <rect x="84" y="80" width="4" height="4"/>
                  <rect x="90" y="86" width="4" height="4"/>
                </g>
              </svg>
            </div>
          </div>
        </div>

        <!-- 右栏：在线留言表单 -->
        <div class="ct-col-right">
          <div class="ct-form-card">
            <h3 class="cf-title">在线留言</h3>
            <p class="cf-desc">请填写下方表单，我们的专属顾问将在24小时内与您取得联系。</p>

            <el-form
              ref="formRef"
              :model="form"
              :rules="rules"
              label-position="top"
              class="ct-form"
              @submit.prevent="handleSubmit"
            >
              <div class="form-row two-col">
                <el-form-item label="您的姓名" prop="name">
                  <template #label>
                    <span class="f-label">您的姓名 <span class="req">*</span></span>
                  </template>
                  <el-input v-model="form.name" placeholder="请输入姓名" size="large">
                    <template #prefix>
                      <el-icon><User /></el-icon>
                    </template>
                  </el-input>
                </el-form-item>
                <el-form-item prop="phone">
                  <template #label>
                    <span class="f-label">联系电话 <span class="req">*</span></span>
                  </template>
                  <el-input v-model="form.phone" placeholder="请输入手机号码" size="large">
                    <template #prefix>
                      <el-icon><Mobile /></el-icon>
                    </template>
                  </el-input>
                </el-form-item>
              </div>

              <el-form-item label="公司名称" prop="company">
                <template #label>
                  <span class="f-label">公司名称</span>
                </template>
                <el-input v-model="form.company" placeholder="请输入您的公司名称" size="large">
                  <template #prefix>
                    <el-icon><OfficeBuilding /></el-icon>
                  </template>
                </el-input>
              </el-form-item>

              <el-form-item prop="requirement">
                <template #label>
                  <span class="f-label">咨询需求 <span class="req">*</span></span>
                </template>
                <el-input
                  v-model="form.requirement"
                  type="textarea"
                  :rows="5"
                  placeholder="请简述您的需求，例如：产品演示、报价咨询、技术支持等..."
                  size="large"
                  resize="none"
                />
              </el-form-item>

              <button type="submit" class="cf-submit" :disabled="submitting">
                <span v-if="!submitting">提交信息</span>
                <span v-else>提交中...</span>
                <el-icon v-if="!submitting"><ArrowRight /></el-icon>
              </button>

              <p class="cf-privacy">
                提交即表示您同意我们的
                <a href="javascript:void(0)">隐私政策</a>
              </p>
            </el-form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { ElMessage, type FormInstance, type FormRules } from 'element-plus';

const regionList = [
  { name: '华东区域（总部）', tel: '021-88889999' },
  { name: '华北区域（北京）', tel: '010-66667777' },
  { name: '华南区域（深圳）', tel: '0755-88886666' },
];

const formRef = ref<FormInstance>();
const submitting = ref(false);
const form = reactive({
  name: '',
  phone: '',
  company: '',
  requirement: '',
});
const rules: FormRules = {
  name: [{ required: true, message: '请输入您的姓名', trigger: 'blur' }],
  phone: [
    { required: true, message: '请输入联系电话', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入有效的手机号码', trigger: 'blur' },
  ],
  requirement: [{ required: true, message: '请简述您的咨询需求', trigger: 'blur' }],
};

const handleSubmit = async () => {
  if (!formRef.value) return;
  await formRef.value.validate(async (valid) => {
    if (!valid) return;
    submitting.value = true;
    await new Promise((r) => setTimeout(r, 900));
    submitting.value = false;
    ElMessage.success('提交成功，专属顾问将在24小时内与您联系！');
    formRef.value?.resetFields();
  });
};
</script>

<style scoped>
.contact-section {
  padding: 80px 0;
  background: #f5f7fb;
}

/* section-tag 内的圆点装饰 */
.section-tag .dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--primary-color);
}

/* 主体两栏 */
.ct-body {
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  gap: 28px;
  align-items: start;
}

.ct-col-left {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.ct-col-right {
  display: flex;
}

/* 卡片通用 */
.ct-card {
  position: relative;
  background: #ffffff;
  border-radius: 16px;
  padding: 28px 30px;
  box-shadow: 0 4px 24px rgba(16, 24, 40, 0.06);
  border: 1px solid rgba(16, 24, 40, 0.04);
}

/* 1. 全国咨询热线 */
.hotline-card {
  overflow: hidden;
}

.card-deco-circle {
  position: absolute;
  top: -40px;
  right: -40px;
  width: 160px;
  height: 160px;
  border-radius: 50%;
  background: #eef3ff;
  z-index: 0;
}

.hotline-head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 6px;
  position: relative;
  z-index: 1;
}

.hotline-card .cc-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: #e8f0ff;
  color: #0d53d6;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  flex-shrink: 0;
}

.hotline-card .cc-title {
  font-size: 22px;
  font-weight: 800;
  color: #1a1a1a;
}

.hotline-card .cc-desc {
  font-size: 14px;
  color: #888;
  margin-bottom: 20px;
  position: relative;
  z-index: 1;
}

.hotline-card .cc-phone {
  font-size: 34px;
  font-weight: 900;
  color: #0d53d6;
  text-decoration: none;
  letter-spacing: 1px;
  font-family: 'Plus Jakarta Sans', 'Helvetica Neue', sans-serif;
  position: relative;
  z-index: 1;
  transition: opacity 0.2s;
}

.hotline-card .cc-phone:hover {
  opacity: 0.7;
}

/* 2. 区域联系方式 */
.cc-head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 18px;
}

.cc-icon.small {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex-shrink: 0;
}

.cc-icon.location {
  background: #e8f0ff;
  color: #0d53d6;
}

.cc-icon.wechat {
  background: #07c160;
  color: #ffffff;
}

.cc-title-sm {
  font-size: 17px;
  font-weight: 800;
  color: #1a1a1a;
}

.region-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.region-list li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 0;
  border-bottom: 1px solid #eef0f4;
}

.region-list li:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.region-list li:first-of-type {
  padding-top: 0;
}

.rl-name {
  font-size: 15px;
  color: #444;
  font-weight: 500;
}

.rl-tel {
  font-size: 15px;
  font-weight: 700;
  color: #0d53d6;
  text-decoration: none;
  font-family: 'Plus Jakarta Sans', 'Helvetica Neue', sans-serif;
  letter-spacing: 0.5px;
}

.rl-tel:hover {
  opacity: 0.7;
}

/* 3. 微信客服 */
.wechat-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.wc-left {
  display: flex;
  flex-direction: column;
  flex: 1;
}

.wc-desc {
  font-size: 13px;
  color: #888;
  line-height: 1.7;
  margin-bottom: 14px;
}

.wc-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  font-weight: 700;
  color: #0d53d6;
  text-decoration: none;
  transition: gap 0.2s;
  width: fit-content;
}

.wc-link:hover {
  gap: 8px;
}

.wc-qr {
  width: 110px;
  height: 110px;
  padding: 5px;
  background: #f5f7fb;
  border-radius: 10px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.wc-qr svg {
  border-radius: 4px;
}

/* 右栏：表单卡 */
.ct-form-card {
  width: 100%;
  background: #ffffff;
  border-radius: 16px;
  padding: 36px 36px 32px;
  box-shadow: 0 4px 24px rgba(16, 24, 40, 0.06);
  border: 1px solid rgba(16, 24, 40, 0.04);
}

.cf-title {
  font-size: 26px;
  font-weight: 850;
  color: #1a1a1a;
  margin-bottom: 8px;
}

.cf-desc {
  font-size: 14px;
  color: #888;
  margin-bottom: 24px;
  line-height: 1.6;
}

/* Element Plus 表单覆盖 */
.ct-form :deep(.el-form-item) {
  margin-bottom: 18px;
}

.ct-form :deep(.el-form-item__label) {
  display: none;
}

.f-label {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: #444;
  margin-bottom: 8px;
}

.f-label .req {
  color: #f5222d;
  margin-left: 2px;
}

.ct-form :deep(.el-input__wrapper) {
  border-radius: 10px;
  padding: 4px 12px;
  box-shadow: 0 0 0 1px #e2e6ef inset;
  transition: all 0.2s;
}

.ct-form :deep(.el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 1px #0d53d6 inset, 0 0 0 3px rgba(13, 83, 214, 0.1);
}

.ct-form :deep(.el-input__inner) {
  font-size: 14px;
  height: 38px;
  line-height: 38px;
}

.ct-form :deep(.el-textarea__inner) {
  border-radius: 10px;
  padding: 12px 14px;
  font-size: 14px;
  box-shadow: 0 0 0 1px #e2e6ef inset;
  transition: all 0.2s;
  font-family: inherit;
}

.ct-form :deep(.el-textarea__inner:focus) {
  box-shadow: 0 0 0 1px #0d53d6 inset, 0 0 0 3px rgba(13, 83, 214, 0.1);
}

.ct-form :deep(.el-input__prefix-inner) {
  color: #b0b7c3;
}

/* 两列并排行 */
.form-row.two-col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.form-row.two-col :deep(.el-form-item) {
  margin-bottom: 18px;
}

/* 提交按钮 */
.cf-submit {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: #0d53d6;
  color: #ffffff;
  font-size: 16px;
  font-weight: 700;
  border: none;
  border-radius: 12px;
  padding: 15px 0;
  cursor: pointer;
  transition: all 0.25s;
  margin-top: 6px;
  font-family: inherit;
}

.cf-submit:hover:not(:disabled) {
  background: #0a44b0;
  box-shadow: 0 8px 24px rgba(13, 83, 214, 0.35);
  transform: translateY(-1px);
  gap: 12px;
}

.cf-submit:disabled {
  background: #94a8cf;
  cursor: not-allowed;
}

.cf-submit .el-icon {
  font-size: 18px;
}

.cf-privacy {
  text-align: center;
  font-size: 12px;
  color: #999;
  margin-top: 16px;
}

.cf-privacy a {
  color: #0d53d6;
  text-decoration: none;
  font-weight: 500;
}

.cf-privacy a:hover {
  text-decoration: underline;
}

/* 响应式 */
@media screen and (max-width: 1024px) {
  .ct-body {
    grid-template-columns: 1fr;
  }
}

@media screen and (max-width: 640px) {
  .contact-section {
    padding: 48px 0;
  }
  .form-row.two-col {
    grid-template-columns: 1fr;
    gap: 0;
  }
  .ct-card,
  .ct-form-card {
    padding: 22px 20px;
  }
  .hotline-card .cc-phone {
    font-size: 26px;
  }
  .wechat-card {
    flex-direction: column;
    align-items: flex-start;
  }
  .wc-qr {
    align-self: center;
  }
}
</style>
