<script lang="ts">
export type FormFieldType =
  | 'input'
  | 'textarea'
  | 'select'
  | 'number'
  | 'date'
  | 'datetime'
  | 'upload'
  | 'treeSelect'
  | 'switch'

export interface FormField {
  name: string
  label: string
  type?: FormFieldType
  placeholder?: string
  required?: boolean
  options?: { label: string; value: string | number }[]
  span?: number
  rows?: number
  accept?: string
}

export interface FormModalProps {
  open: boolean
  title: string
  fields: FormField[]
  width?: number
  confirmLoading?: boolean
  mode?: 'add' | 'edit'
}
</script>

<script setup lang="ts">
import { computed, reactive, watch } from 'vue'
import { message } from 'ant-design-vue'
import type { Rule } from 'ant-design-vue/es/form'

const props = withDefaults(defineProps<FormModalProps>(), {
  width: 640,
  confirmLoading: false,
  mode: 'add',
})

const emit = defineEmits<{
  'update:open': [value: boolean]
  submit: [values: Record<string, unknown>]
  cancel: []
}>()

const formState = reactive<Record<string, unknown>>({})

function initForm() {
  Object.keys(formState).forEach((key) => delete formState[key])
  props.fields.forEach((field) => {
    if (field.type === 'switch') {
      formState[field.name] = false
    } else if (field.type === 'number') {
      formState[field.name] = undefined
    } else if (field.type === 'upload') {
      formState[field.name] = []
    } else {
      formState[field.name] = undefined
    }
  })
}

watch(
  () => props.open,
  (val) => {
    if (val) initForm()
  },
)

const rules = computed(() =>
  props.fields.reduce<Record<string, Rule[]>>((acc, field) => {
    if (field.required) {
      const needSelect =
        field.type === 'select' ||
        field.type === 'date' ||
        field.type === 'datetime' ||
        field.type === 'treeSelect' ||
        field.type === 'upload'
      acc[field.name] = [
        {
          required: true,
          message: `请${needSelect ? '选择' : '输入'}${field.label}`,
        },
      ]
    }
    return acc
  }, {}),
)

function handleOk() {
  const missing = props.fields.filter(
    (f) =>
      f.required &&
      (formState[f.name] === undefined ||
        formState[f.name] === null ||
        formState[f.name] === '' ||
        (Array.isArray(formState[f.name]) && (formState[f.name] as unknown[]).length === 0)),
  )
  if (missing.length) {
    message.warning(`请完善必填项：${missing.map((m) => m.label).join('、')}`)
    return
  }
  emit('submit', { ...formState })
  message.success(props.mode === 'edit' ? '保存成功（UI 演示）' : '提交成功（UI 演示）')
  emit('update:open', false)
}

function handleCancel() {
  emit('update:open', false)
  emit('cancel')
}
</script>

<template>
  <a-modal
    :open="open"
    :title="title"
    :width="width"
    :confirm-loading="confirmLoading"
    destroy-on-close
    ok-text="确定"
    cancel-text="取消"
    @ok="handleOk"
    @cancel="handleCancel"
  >
    <a-form layout="vertical" :model="formState" :rules="rules">
      <a-row :gutter="16">
        <a-col
          v-for="field in fields"
          :key="field.name"
          :span="field.span ?? (field.type === 'textarea' || field.type === 'upload' ? 24 : 12)"
        >
          <a-form-item
            :label="field.label"
            :name="field.name"
            :required="field.required"
          >
            <a-input
              v-if="!field.type || field.type === 'input'"
              v-model:value="formState[field.name]"
              :placeholder="field.placeholder || `请输入${field.label}`"
              allow-clear
            />

            <a-textarea
              v-else-if="field.type === 'textarea'"
              v-model:value="formState[field.name]"
              :placeholder="field.placeholder || `请输入${field.label}`"
              :rows="field.rows || 3"
              allow-clear
            />

            <a-select
              v-else-if="field.type === 'select'"
              v-model:value="formState[field.name]"
              :placeholder="field.placeholder || `请选择${field.label}`"
              allow-clear
              :options="field.options"
              style="width: 100%"
            />

            <a-input-number
              v-else-if="field.type === 'number'"
              v-model:value="formState[field.name]"
              :placeholder="field.placeholder || `请输入${field.label}`"
              style="width: 100%"
              :min="0"
            />

            <a-date-picker
              v-else-if="field.type === 'date'"
              v-model:value="formState[field.name]"
              style="width: 100%"
              :placeholder="field.placeholder || `请选择${field.label}`"
            />

            <a-date-picker
              v-else-if="field.type === 'datetime'"
              v-model:value="formState[field.name]"
              show-time
              style="width: 100%"
              :placeholder="field.placeholder || `请选择${field.label}`"
            />

            <a-switch
              v-else-if="field.type === 'switch'"
              v-model:checked="formState[field.name]"
            />

            <a-tree-select
              v-else-if="field.type === 'treeSelect'"
              v-model:value="formState[field.name]"
              :placeholder="field.placeholder || `请选择${field.label}`"
              style="width: 100%"
              allow-clear
              tree-default-expand-all
              :tree-data="[
                {
                  title: '智能工程项目部',
                  value: 'root',
                  children: [
                    { title: '工程部', value: '工程部', children: [{ title: 'A班组', value: 'A班组' }, { title: 'B班组', value: 'B班组' }] },
                    { title: '监理部', value: '监理部', children: [{ title: 'C班组', value: 'C班组' }] },
                    { title: '安全部', value: '安全部', children: [{ title: 'D班组', value: 'D班组' }] },
                  ],
                },
              ]"
            />

            <a-upload
              v-else-if="field.type === 'upload'"
              v-model:file-list="formState[field.name]"
              :before-upload="() => false"
              :accept="field.accept"
              :max-count="5"
            >
              <a-button>选择文件</a-button>
            </a-upload>
          </a-form-item>
        </a-col>
      </a-row>
    </a-form>
  </a-modal>
</template>
