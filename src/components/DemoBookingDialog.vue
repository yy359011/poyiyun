<template>
  <el-dialog
    v-model="visible"
    title="预约「云智破」专家演示与免费试用"
    width="640px"
    destroy-on-close
    class="demo-booking-modal"
    align-center
  >
    <div class="modal-intro-bar">
      <div class="modal-tag">官方一对一定制演示</div>
      <p class="modal-sub">
        请填写您的联系方式与办案机构信息，资深破产重整信息化专家将在 30 分钟内与您联系，提供案件全流程演示与试用账号。
      </p>
    </div>

    <el-form
      ref="formRef"
      :model="formData"
      :rules="formRules"
      label-position="top"
      class="booking-form"
    >
      <el-row :gutter="16">
        <el-col :span="12">
          <el-form-item label="您的姓名" prop="name">
            <el-input v-model="formData.name" placeholder="请输入您的姓名" prefix-icon="User" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="联系电话" prop="phone">
            <el-input v-model="formData.phone" placeholder="请输入11位手机号码" prefix-icon="Phone" />
          </el-form-item>
        </el-col>
      </el-row>

      <el-form-item label="单位名称" prop="orgName">
        <el-input v-model="formData.orgName" placeholder="请输入您所在单位名称" prefix-icon="OfficeBuilding" />
      </el-form-item>
    </el-form>

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="visible = false">取消</el-button>
        <el-button type="primary" :loading="isSubmitting" @click="handleSubmit">
          <el-icon><CircleCheckFilled /></el-icon>
          立即提交预约演示申请
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue';
import type { FormInstance, FormRules } from 'element-plus';
import { ElMessage } from 'element-plus';

const props = defineProps<{
  modelValue: boolean;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', val: boolean): void;
}>();

const visible = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
});

const formRef = ref<FormInstance>();
const isSubmitting = ref(false);

const formData = reactive({
  name: '',
  phone: '',
  orgName: ''
});

const formRules = reactive<FormRules>({
  name: [{ required: true, message: '请输入您的姓名', trigger: 'blur' }],
  phone: [
    { required: true, message: '请输入手机号码', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的11位手机号', trigger: 'blur' }
  ],
  orgName: [{ required: true, message: '请输入单位名称', trigger: 'blur' }],
});

const handleSubmit = async () => {
  if (!formRef.value) return;
  await formRef.value.validate((valid) => {
    if (valid) {
      isSubmitting.value = true;
      setTimeout(() => {
        isSubmitting.value = false;
        visible.value = false;
        ElMessage.success('预约申请已成功提交！我们的司法信息化专属顾问将在30分钟内联系您并开通试用。');
        formRef.value?.resetFields();
      }, 900);
    }
  });
};
</script>

<style scoped>
.modal-intro-bar {
  background: var(--bg-subtle);
  border-radius: var(--radius-md);
  padding: 14px 18px;
  margin-bottom: 20px;
  border: 1px solid var(--border-light);
}

.modal-tag {
  font-size: 12px;
  color: var(--primary-color);
  font-weight: 700;
  margin-bottom: 4px;
}

.modal-sub {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.5;
}

.booking-form :deep(.el-form-item__label) {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-title);
  padding-bottom: 4px;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}
</style>
