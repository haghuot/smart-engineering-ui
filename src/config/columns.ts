export const statusColumn = { title: '状态', dataIndex: 'status', key: 'status', width: 80 }
export const idColumn = { title: 'ID', dataIndex: 'id', key: 'id', width: 60 }
export const createTimeColumn = { title: '创建时间', dataIndex: 'createTime', key: 'createTime', width: 170 }
export const remarkColumn = { title: '备注', dataIndex: 'remark', key: 'remark', ellipsis: true }

export const statusFilter = {
  name: 'status',
  label: '状态',
  type: 'select' as const,
  placeholder: '请选择',
  options: [
    { label: '正常', value: '正常' },
    { label: '禁用', value: '禁用' },
  ],
}
