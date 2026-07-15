import type { FormField } from '@/components/FormModal.vue'

export interface ModuleFormConfig {
  addTitle: string
  editTitle: string
  fields: FormField[]
  width?: number
}

export const formConfigs: Record<string, ModuleFormConfig> = {
  personnelRegister: {
    addTitle: '添加人员',
    editTitle: '编辑人员',
    fields: [
      { name: 'name', label: '姓名', required: true },
      { name: 'idCard', label: '身份证号', required: true, placeholder: '请输入18位身份证号' },
      { name: 'phone', label: '联系电话', required: true },
      { name: 'department', label: '所属部门', type: 'select', required: true, options: [
        { label: '工程部', value: '工程部' }, { label: '监理部', value: '监理部' }, { label: '安全部', value: '安全部' },
      ]},
      { name: 'team', label: '所属班组', type: 'select', required: true, options: [
        { label: 'A班组', value: 'A班组' }, { label: 'B班组', value: 'B班组' },
        { label: 'C班组', value: 'C班组' }, { label: 'D班组', value: 'D班组' },
      ]},
      { name: 'position', label: '岗位', required: true, placeholder: '如：施工员、安全员' },
      { name: 'entryDate', label: '入职日期', type: 'date', required: true },
      { name: 'status', label: '状态', type: 'select', required: true, options: [
        { label: '正常', value: '正常' }, { label: '禁用', value: '禁用' },
      ]},
      { name: 'idPhoto', label: '证件照片', type: 'upload', accept: 'image/*', span: 24 },
      { name: 'remark', label: '备注', type: 'textarea', span: 24 },
    ],
  },
  personnelTraining: {
    addTitle: '创建培训', editTitle: '编辑培训',
    fields: [
      { name: 'trainingName', label: '培训名称', required: true, span: 24 },
      { name: 'trainer', label: '培训讲师', required: true },
      { name: 'trainingDate', label: '培训日期', type: 'datetime', required: true },
      { name: 'department', label: '参训部门/班组', type: 'treeSelect', required: true },
      { name: 'location', label: '培训地点', required: true },
      { name: 'recordVideo', label: '视频录制留档', type: 'switch' },
      { name: 'content', label: '培训内容', type: 'textarea', span: 24, rows: 4 },
    ],
  },
  taskDispatch: {
    addTitle: '下发任务', editTitle: '编辑任务', width: 680,
    fields: [
      { name: 'taskName', label: '任务名称', required: true, span: 24 },
      { name: 'taskType', label: '任务类型', type: 'select', required: true, options: [
        { label: '日常任务', value: '日常任务' }, { label: '应急任务', value: '应急任务' },
      ]},
      { name: 'priority', label: '优先级', type: 'select', required: true, options: [
        { label: '普通', value: '普通' }, { label: '重要', value: '重要' }, { label: '紧急', value: '紧急' },
      ]},
      { name: 'assignee', label: '执行人员/终端', required: true, placeholder: '选择或输入终端人员' },
      { name: 'department', label: '部门/班组', type: 'treeSelect', required: true },
      { name: 'deadline', label: '截止时间', type: 'datetime', required: true },
      { name: 'content', label: '任务内容', type: 'textarea', required: true, span: 24, rows: 4 },
    ],
  },
  videoPatrol: {
    addTitle: '开始巡查', editTitle: '编辑巡查',
    fields: [
      { name: 'patrolArea', label: '巡查区域', required: true },
      { name: 'inspector', label: '巡查人', required: true },
      { name: 'patrolTime', label: '巡查时间', type: 'datetime', required: true },
      { name: 'device', label: '拍摄终端', type: 'select', required: true, options: [
        { label: '终端-001', value: '终端-001' }, { label: '终端-002', value: '终端-002' }, { label: '摄像头-001', value: '摄像头-001' },
      ]},
      { name: 'findings', label: '巡查发现', type: 'textarea', span: 24 },
      { name: 'video', label: '巡查视频', type: 'upload', accept: 'video/*', span: 24 },
    ],
  },
  safetyDuty: {
    addTitle: '上传履职记录', editTitle: '编辑履职记录',
    fields: [
      { name: 'dutyPerson', label: '履职人', required: true },
      { name: 'dutyType', label: '履职类型', type: 'select', required: true, options: [
        { label: '日常安全履职', value: '日常安全履职' }, { label: '周安全检查', value: '周安全检查' }, { label: '月度安全总结', value: '月度安全总结' },
      ]},
      { name: 'department', label: '所属部门', type: 'treeSelect', required: true },
      { name: 'submitTime', label: '履职时间', type: 'datetime', required: true },
      { name: 'content', label: '过程记录', type: 'textarea', required: true, span: 24, rows: 4 },
      { name: 'attachments', label: '过程附件', type: 'upload', accept: 'image/*,video/*', span: 24 },
    ],
  },
  morningMeeting: {
    addTitle: '创建晨会', editTitle: '编辑晨会',
    fields: [
      { name: 'meetingTitle', label: '会议主题', required: true, span: 24 },
      { name: 'host', label: '主持人', required: true },
      { name: 'department', label: '所属班组', type: 'select', required: true, options: [
        { label: 'A班组', value: 'A班组' }, { label: 'B班组', value: 'B班组' },
        { label: 'C班组', value: 'C班组' }, { label: 'D班组', value: 'D班组' },
      ]},
      { name: 'meetingDate', label: '会议时间', type: 'datetime', required: true },
      { name: 'participants', label: '参会人数', type: 'number', required: true },
      { name: 'content', label: '会议记录', type: 'textarea', required: true, span: 24, rows: 4 },
      { name: 'attachments', label: '会议附件', type: 'upload', accept: 'image/*,.pdf,.doc,.docx', span: 24 },
    ],
  },
  trainingMaterial: {
    addTitle: '上传资料', editTitle: '编辑资料',
    fields: [
      { name: 'materialName', label: '资料名称', required: true, span: 24 },
      { name: 'category', label: '分类', type: 'select', required: true, options: [
        { label: '安全培训', value: '安全培训' }, { label: '操作规范', value: '操作规范' }, { label: '应急演练', value: '应急演练' },
      ]},
      { name: 'file', label: '资料文件', type: 'upload', required: true, accept: '.ppt,.pptx,.pdf,.mp4,.doc,.docx', span: 24 },
      { name: 'remark', label: '备注', type: 'textarea', span: 24 },
    ],
  },
  deviceRegister: {
    addTitle: '添加设备', editTitle: '编辑设备',
    fields: [
      { name: 'deviceName', label: '设备名称', required: true },
      { name: 'deviceCode', label: '设备编码', required: true },
      { name: 'deviceType', label: '设备类型', type: 'select', required: true, options: [
        { label: '智能安全帽', value: '智能安全帽' }, { label: '监控摄像头', value: '监控摄像头' },
        { label: '智能终端', value: '智能终端' }, { label: '传感器', value: '传感器' },
      ]},
      { name: 'bindUser', label: '绑定用户', placeholder: '无则留空' },
      { name: 'ipAddress', label: 'IP地址', placeholder: '如 192.168.1.100' },
      { name: 'status', label: '初始状态', type: 'select', required: true, options: [
        { label: '在线', value: '在线' }, { label: '离线', value: '离线' },
      ]},
      { name: 'remark', label: '备注', type: 'textarea', span: 24 },
    ],
  },
  systemDict: {
    addTitle: '添加字典', editTitle: '编辑字典',
    fields: [
      { name: 'dictName', label: '字典名称', required: true },
      { name: 'dictCode', label: '字典编码', required: true, placeholder: '如 personnel_status' },
      { name: 'dictType', label: '字典类型', type: 'select', required: true, options: [
        { label: '系统字典', value: '系统字典' }, { label: '业务字典', value: '业务字典' },
      ]},
      { name: 'status', label: '状态', type: 'select', required: true, options: [
        { label: '正常', value: '正常' }, { label: '禁用', value: '禁用' },
      ]},
      { name: 'remark', label: '备注', type: 'textarea', span: 24 },
    ],
  },
  systemMenu: {
    addTitle: '添加菜单', editTitle: '编辑菜单',
    fields: [
      { name: 'menuName', label: '菜单名称', required: true },
      { name: 'menuCode', label: '菜单编码', required: true },
      { name: 'parentMenu', label: '上级菜单', type: 'select', options: [
        { label: '无（一级菜单）', value: '-' }, { label: '人员管理', value: '人员管理' },
        { label: '任务管理', value: '任务管理' }, { label: '安全巡检', value: '安全巡检' },
        { label: '智能交互', value: '智能交互' }, { label: '设备管理', value: '设备管理' },
        { label: '系统管理', value: '系统管理' },
      ]},
      { name: 'path', label: '路由路径', placeholder: '如 /system/role' },
      { name: 'sort', label: '排序', type: 'number', required: true },
      { name: 'status', label: '状态', type: 'select', required: true, options: [
        { label: '正常', value: '正常' }, { label: '禁用', value: '禁用' },
      ]},
    ],
  },
  systemRole: {
    addTitle: '添加角色', editTitle: '编辑角色',
    fields: [
      { name: 'roleName', label: '角色名称', required: true },
      { name: 'roleCode', label: '角色编码', required: true, placeholder: '如 ADMIN、safety_officer' },
      { name: 'sort', label: '排序', type: 'number', required: true },
      { name: 'status', label: '状态', type: 'select', required: true, options: [
        { label: '正常', value: '正常' }, { label: '禁用', value: '禁用' },
      ]},
      { name: 'remark', label: '备注', type: 'textarea', span: 24 },
      { name: 'menus', label: '菜单权限', type: 'textarea', span: 24, placeholder: '后续可改为树形勾选菜单权限' },
    ],
  },
  systemOrg: {
    addTitle: '添加组织', editTitle: '编辑组织',
    fields: [
      { name: 'orgName', label: '组织名称', required: true },
      { name: 'orgType', label: '组织类型', type: 'select', required: true, options: [
        { label: '部门', value: '部门' }, { label: '班组', value: '班组' }, { label: '项目部', value: '项目部' },
      ]},
      { name: 'parentOrg', label: '上级组织', type: 'treeSelect', required: true },
      { name: 'leader', label: '负责人', required: true },
      { name: 'sort', label: '排序', type: 'number' },
      { name: 'status', label: '状态', type: 'select', required: true, options: [
        { label: '正常', value: '正常' }, { label: '禁用', value: '禁用' },
      ]},
      { name: 'remark', label: '备注', type: 'textarea', span: 24 },
    ],
  },
}
