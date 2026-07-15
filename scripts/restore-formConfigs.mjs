import fs from 'fs'

const w = (rel, c) => { fs.writeFileSync(rel, c, 'utf8'); console.log(c.includes('????') ? 'BAD' : 'OK', rel) }

const S = {
  addPerson: '\u6dfb\u52a0\u4eba\u5458', editPerson: '\u7f16\u8f91\u4eba\u5458',
  name: '\u59d3\u540d', idCard: '\u8eab\u4efd\u8bc1\u53f7', idCardPh: '\u8bf7\u8f93\u516518\u4f4d\u8eab\u4efd\u8bc1\u53f7',
  phone: '\u8054\u7cfb\u7535\u8bdd', dept: '\u6240\u5c5e\u90e8\u95e8',
  eng: '\u5de5\u7a0b\u90e8', superD: '\u76d1\u7406\u90e8', safe: '\u5b89\u5168\u90e8',
  team: '\u6240\u5c5e\u73ed\u7ec4', teamA: 'A\u73ed\u7ec4', teamB: 'B\u73ed\u7ec4', teamC: 'C\u73ed\u7ec4', teamD: 'D\u73ed\u7ec4',
  position: '\u5c97\u4f4d', posPh: '\u5982\uff1a\u65bd\u5de5\u5458\u3001\u5b89\u5168\u5458',
  entryDate: '\u5165\u804c\u65e5\u671f', status: '\u72b6\u6001', normal: '\u6b63\u5e38', disabled: '\u7981\u7528',
  idPhoto: '\u8bc1\u4ef6\u7167\u7247', remark: '\u5907\u6ce8',
  createTrain: '\u521b\u5efa\u57f9\u8bad', editTrain: '\u7f16\u8f91\u57f9\u8bad',
  trainName: '\u57f9\u8bad\u540d\u79f0', trainer: '\u57f9\u8bad\u8bb2\u5e08', trainDate: '\u57f9\u8bad\u65e5\u671f',
  trainDept: '\u53c2\u8bad\u90e8\u95e8/\u73ed\u7ec4', location: '\u57f9\u8bad\u5730\u70b9',
  recordVideo: '\u89c6\u9891\u5f55\u5236\u7559\u6863', trainContent: '\u57f9\u8bad\u5185\u5bb9',
  sendTask: '\u4e0b\u53d1\u4efb\u52a1', editTask: '\u7f16\u8f91\u4efb\u52a1',
  taskName: '\u4efb\u52a1\u540d\u79f0', taskType: '\u4efb\u52a1\u7c7b\u578b', dailyTask: '\u65e5\u5e38\u4efb\u52a1', emergTask: '\u5e94\u6025\u4efb\u52a1',
  priority: '\u4f18\u5148\u7ea7', normalP: '\u666e\u901a', important: '\u91cd\u8981', urgent: '\u7d27\u6025',
  assignee: '\u6267\u884c\u4eba\u5458/\u7ec8\u7aef', assigneePh: '\u9009\u62e9\u6216\u8f93\u5165\u7ec8\u7aef\u4eba\u5458',
  deptTeam: '\u90e8\u95e8/\u73ed\u7ec4', deadline: '\u622a\u6b62\u65f6\u95f4', taskContent: '\u4efb\u52a1\u5185\u5bb9',
  startPatrol: '\u5f00\u59cb\u5de1\u67e5', editPatrol: '\u7f16\u8f91\u5de1\u67e5',
  patrolArea: '\u5de1\u67e5\u533a\u57df', inspector: '\u5de1\u67e5\u4eba', patrolTime: '\u5de1\u67e5\u65f6\u95f4',
  device: '\u62cd\u6444\u7ec8\u7aef', findings: '\u5de1\u67e5\u53d1\u73b0', patrolVideo: '\u5de1\u67e5\u89c6\u9891',
  uploadDuty: '\u4e0a\u4f20\u5c65\u804c\u8bb0\u5f55', editDuty: '\u7f16\u8f91\u5c65\u804c\u8bb0\u5f55',
  dutyPerson: '\u5c65\u804c\u4eba', dutyType: '\u5c65\u804c\u7c7b\u578b',
  dailyDuty: '\u65e5\u5e38\u5b89\u5168\u5c65\u804c', weekCheck: '\u5468\u5b89\u5168\u68c0\u67e5', monthSum: '\u6708\u5ea6\u5b89\u5168\u603b\u7ed3',
  dutyTime: '\u5c65\u804c\u65f6\u95f4', processRec: '\u8fc7\u7a0b\u8bb0\u5f55', processAtt: '\u8fc7\u7a0b\u9644\u4ef6',
  createMeet: '\u521b\u5efa\u6668\u4f1a', editMeet: '\u7f16\u8f91\u6668\u4f1a',
  meetTitle: '\u4f1a\u8bae\u4e3b\u9898', host: '\u4e3b\u6301\u4eba', belongTeam: '\u6240\u5c5e\u73ed\u7ec4',
  meetTime: '\u4f1a\u8bae\u65f6\u95f4', participants: '\u53c2\u4f1a\u4eba\u6570', meetRec: '\u4f1a\u8bae\u8bb0\u5f55', meetAtt: '\u4f1a\u8bae\u9644\u4ef6',
  uploadMat: '\u4e0a\u4f20\u8d44\u6599', editMat: '\u7f16\u8f91\u8d44\u6599',
  matName: '\u8d44\u6599\u540d\u79f0', category: '\u5206\u7c7b',
  safeTrain: '\u5b89\u5168\u57f9\u8bad', opSpec: '\u64cd\u4f5c\u89c4\u8303', emergDrill: '\u5e94\u6025\u6f14\u7ec3',
  matFile: '\u8d44\u6599\u6587\u4ef6',
  addDevice: '\u6dfb\u52a0\u8bbe\u5907', editDevice: '\u7f16\u8f91\u8bbe\u5907',
  deviceName: '\u8bbe\u5907\u540d\u79f0', deviceCode: '\u8bbe\u5907\u7f16\u7801', deviceType: '\u8bbe\u5907\u7c7b\u578b',
  helmet: '\u667a\u80fd\u5b89\u5168\u5e3d', cam: '\u76d1\u63a7\u6444\u50cf\u5934', terminal: '\u667a\u80fd\u7ec8\u7aef', sensor: '\u4f20\u611f\u5668',
  bindUser: '\u7ed1\u5b9a\u7528\u6237', emptyPh: '\u65e0\u5219\u7559\u7a7a', ip: 'IP\u5730\u5740', ipPh: '\u5982 192.168.1.100',
  initStatus: '\u521d\u59cb\u72b6\u6001', online: '\u5728\u7ebf', offline: '\u79bb\u7ebf',
  addDict: '\u6dfb\u52a0\u5b57\u5178', editDict: '\u7f16\u8f91\u5b57\u5178',
  dictName: '\u5b57\u5178\u540d\u79f0', dictCode: '\u5b57\u5178\u7f16\u7801', dictCodePh: '\u5982 personnel_status',
  dictType: '\u5b57\u5178\u7c7b\u578b', sysDict: '\u7cfb\u7edf\u5b57\u5178', bizDict: '\u4e1a\u52a1\u5b57\u5178',
  addMenu: '\u6dfb\u52a0\u83dc\u5355', editMenu: '\u7f16\u8f91\u83dc\u5355',
  menuName: '\u83dc\u5355\u540d\u79f0', menuCode: '\u83dc\u5355\u7f16\u7801', parentMenu: '\u4e0a\u7ea7\u83dc\u5355',
  noParent: '\u65e0\uff08\u4e00\u7ea7\u83dc\u5355\uff09',
  personnel: '\u4eba\u5458\u7ba1\u7406', task: '\u4efb\u52a1\u7ba1\u7406', safety: '\u5b89\u5168\u5de1\u68c0',
  interaction: '\u667a\u80fd\u4ea4\u4e92', deviceMgmt: '\u8bbe\u5907\u7ba1\u7406', system: '\u7cfb\u7edf\u7ba1\u7406',
  path: '\u8def\u7531\u8def\u5f84', pathPh: '\u5982 /system/role', sort: '\u6392\u5e8f',
  addRole: '\u6dfb\u52a0\u89d2\u8272', editRole: '\u7f16\u8f91\u89d2\u8272',
  roleName: '\u89d2\u8272\u540d\u79f0', roleCode: '\u89d2\u8272\u7f16\u7801', roleCodePh: '\u5982 ADMIN\u3001safety_officer',
  menuPerm: '\u83dc\u5355\u6743\u9650', menuPermPh: '\u540e\u7eed\u53ef\u6539\u4e3a\u6811\u5f62\u52fe\u9009\u83dc\u5355\u6743\u9650',
  addOrg: '\u6dfb\u52a0\u7ec4\u7ec7', editOrg: '\u7f16\u8f91\u7ec4\u7ec7',
  orgName: '\u7ec4\u7ec7\u540d\u79f0', orgType: '\u7ec4\u7ec7\u7c7b\u578b',
  deptType: '\u90e8\u95e8', teamType: '\u73ed\u7ec4', projectType: '\u9879\u76ee\u90e8',
  parentOrg: '\u4e0a\u7ea7\u7ec4\u7ec7', leader: '\u8d1f\u8d23\u4eba',
}

w('src/config/formConfigs.ts', `import type { FormField } from '@/components/FormModal.vue'

export interface ModuleFormConfig {
  addTitle: string
  editTitle: string
  fields: FormField[]
  width?: number
}

export const formConfigs: Record<string, ModuleFormConfig> = {
  personnelRegister: {
    addTitle: '${S.addPerson}',
    editTitle: '${S.editPerson}',
    fields: [
      { name: 'name', label: '${S.name}', required: true },
      { name: 'idCard', label: '${S.idCard}', required: true, placeholder: '${S.idCardPh}' },
      { name: 'phone', label: '${S.phone}', required: true },
      { name: 'department', label: '${S.dept}', type: 'select', required: true, options: [
        { label: '${S.eng}', value: '${S.eng}' }, { label: '${S.superD}', value: '${S.superD}' }, { label: '${S.safe}', value: '${S.safe}' },
      ]},
      { name: 'team', label: '${S.team}', type: 'select', required: true, options: [
        { label: '${S.teamA}', value: '${S.teamA}' }, { label: '${S.teamB}', value: '${S.teamB}' },
        { label: '${S.teamC}', value: '${S.teamC}' }, { label: '${S.teamD}', value: '${S.teamD}' },
      ]},
      { name: 'position', label: '${S.position}', required: true, placeholder: '${S.posPh}' },
      { name: 'entryDate', label: '${S.entryDate}', type: 'date', required: true },
      { name: 'status', label: '${S.status}', type: 'select', required: true, options: [
        { label: '${S.normal}', value: '${S.normal}' }, { label: '${S.disabled}', value: '${S.disabled}' },
      ]},
      { name: 'idPhoto', label: '${S.idPhoto}', type: 'upload', accept: 'image/*', span: 24 },
      { name: 'remark', label: '${S.remark}', type: 'textarea', span: 24 },
    ],
  },
  personnelTraining: {
    addTitle: '${S.createTrain}', editTitle: '${S.editTrain}',
    fields: [
      { name: 'trainingName', label: '${S.trainName}', required: true, span: 24 },
      { name: 'trainer', label: '${S.trainer}', required: true },
      { name: 'trainingDate', label: '${S.trainDate}', type: 'datetime', required: true },
      { name: 'department', label: '${S.trainDept}', type: 'treeSelect', required: true },
      { name: 'location', label: '${S.location}', required: true },
      { name: 'recordVideo', label: '${S.recordVideo}', type: 'switch' },
      { name: 'content', label: '${S.trainContent}', type: 'textarea', span: 24, rows: 4 },
    ],
  },
  taskDispatch: {
    addTitle: '${S.sendTask}', editTitle: '${S.editTask}', width: 680,
    fields: [
      { name: 'taskName', label: '${S.taskName}', required: true, span: 24 },
      { name: 'taskType', label: '${S.taskType}', type: 'select', required: true, options: [
        { label: '${S.dailyTask}', value: '${S.dailyTask}' }, { label: '${S.emergTask}', value: '${S.emergTask}' },
      ]},
      { name: 'priority', label: '${S.priority}', type: 'select', required: true, options: [
        { label: '${S.normalP}', value: '${S.normalP}' }, { label: '${S.important}', value: '${S.important}' }, { label: '${S.urgent}', value: '${S.urgent}' },
      ]},
      { name: 'assignee', label: '${S.assignee}', required: true, placeholder: '${S.assigneePh}' },
      { name: 'department', label: '${S.deptTeam}', type: 'treeSelect', required: true },
      { name: 'deadline', label: '${S.deadline}', type: 'datetime', required: true },
      { name: 'content', label: '${S.taskContent}', type: 'textarea', required: true, span: 24, rows: 4 },
    ],
  },
  videoPatrol: {
    addTitle: '${S.startPatrol}', editTitle: '${S.editPatrol}',
    fields: [
      { name: 'patrolArea', label: '${S.patrolArea}', required: true },
      { name: 'inspector', label: '${S.inspector}', required: true },
      { name: 'patrolTime', label: '${S.patrolTime}', type: 'datetime', required: true },
      { name: 'device', label: '${S.device}', type: 'select', required: true, options: [
        { label: '\u7ec8\u7aef-001', value: '\u7ec8\u7aef-001' }, { label: '\u7ec8\u7aef-002', value: '\u7ec8\u7aef-002' }, { label: '\u6444\u50cf\u5934-001', value: '\u6444\u50cf\u5934-001' },
      ]},
      { name: 'findings', label: '${S.findings}', type: 'textarea', span: 24 },
      { name: 'video', label: '${S.patrolVideo}', type: 'upload', accept: 'video/*', span: 24 },
    ],
  },
  safetyDuty: {
    addTitle: '${S.uploadDuty}', editTitle: '${S.editDuty}',
    fields: [
      { name: 'dutyPerson', label: '${S.dutyPerson}', required: true },
      { name: 'dutyType', label: '${S.dutyType}', type: 'select', required: true, options: [
        { label: '${S.dailyDuty}', value: '${S.dailyDuty}' }, { label: '${S.weekCheck}', value: '${S.weekCheck}' }, { label: '${S.monthSum}', value: '${S.monthSum}' },
      ]},
      { name: 'department', label: '${S.dept}', type: 'treeSelect', required: true },
      { name: 'submitTime', label: '${S.dutyTime}', type: 'datetime', required: true },
      { name: 'content', label: '${S.processRec}', type: 'textarea', required: true, span: 24, rows: 4 },
      { name: 'attachments', label: '${S.processAtt}', type: 'upload', accept: 'image/*,video/*', span: 24 },
    ],
  },
  morningMeeting: {
    addTitle: '${S.createMeet}', editTitle: '${S.editMeet}',
    fields: [
      { name: 'meetingTitle', label: '${S.meetTitle}', required: true, span: 24 },
      { name: 'host', label: '${S.host}', required: true },
      { name: 'department', label: '${S.belongTeam}', type: 'select', required: true, options: [
        { label: '${S.teamA}', value: '${S.teamA}' }, { label: '${S.teamB}', value: '${S.teamB}' },
        { label: '${S.teamC}', value: '${S.teamC}' }, { label: '${S.teamD}', value: '${S.teamD}' },
      ]},
      { name: 'meetingDate', label: '${S.meetTime}', type: 'datetime', required: true },
      { name: 'participants', label: '${S.participants}', type: 'number', required: true },
      { name: 'content', label: '${S.meetRec}', type: 'textarea', required: true, span: 24, rows: 4 },
      { name: 'attachments', label: '${S.meetAtt}', type: 'upload', accept: 'image/*,.pdf,.doc,.docx', span: 24 },
    ],
  },
  trainingMaterial: {
    addTitle: '${S.uploadMat}', editTitle: '${S.editMat}',
    fields: [
      { name: 'materialName', label: '${S.matName}', required: true, span: 24 },
      { name: 'category', label: '${S.category}', type: 'select', required: true, options: [
        { label: '${S.safeTrain}', value: '${S.safeTrain}' }, { label: '${S.opSpec}', value: '${S.opSpec}' }, { label: '${S.emergDrill}', value: '${S.emergDrill}' },
      ]},
      { name: 'file', label: '${S.matFile}', type: 'upload', required: true, accept: '.ppt,.pptx,.pdf,.mp4,.doc,.docx', span: 24 },
      { name: 'remark', label: '${S.remark}', type: 'textarea', span: 24 },
    ],
  },
  deviceRegister: {
    addTitle: '${S.addDevice}', editTitle: '${S.editDevice}',
    fields: [
      { name: 'deviceName', label: '${S.deviceName}', required: true },
      { name: 'deviceCode', label: '${S.deviceCode}', required: true },
      { name: 'deviceType', label: '${S.deviceType}', type: 'select', required: true, options: [
        { label: '${S.helmet}', value: '${S.helmet}' }, { label: '${S.cam}', value: '${S.cam}' },
        { label: '${S.terminal}', value: '${S.terminal}' }, { label: '${S.sensor}', value: '${S.sensor}' },
      ]},
      { name: 'bindUser', label: '${S.bindUser}', placeholder: '${S.emptyPh}' },
      { name: 'ipAddress', label: '${S.ip}', placeholder: '${S.ipPh}' },
      { name: 'status', label: '${S.initStatus}', type: 'select', required: true, options: [
        { label: '${S.online}', value: '${S.online}' }, { label: '${S.offline}', value: '${S.offline}' },
      ]},
      { name: 'remark', label: '${S.remark}', type: 'textarea', span: 24 },
    ],
  },
  systemDict: {
    addTitle: '${S.addDict}', editTitle: '${S.editDict}',
    fields: [
      { name: 'dictName', label: '${S.dictName}', required: true },
      { name: 'dictCode', label: '${S.dictCode}', required: true, placeholder: '${S.dictCodePh}' },
      { name: 'dictType', label: '${S.dictType}', type: 'select', required: true, options: [
        { label: '${S.sysDict}', value: '${S.sysDict}' }, { label: '${S.bizDict}', value: '${S.bizDict}' },
      ]},
      { name: 'status', label: '${S.status}', type: 'select', required: true, options: [
        { label: '${S.normal}', value: '${S.normal}' }, { label: '${S.disabled}', value: '${S.disabled}' },
      ]},
      { name: 'remark', label: '${S.remark}', type: 'textarea', span: 24 },
    ],
  },
  systemMenu: {
    addTitle: '${S.addMenu}', editTitle: '${S.editMenu}',
    fields: [
      { name: 'menuName', label: '${S.menuName}', required: true },
      { name: 'menuCode', label: '${S.menuCode}', required: true },
      { name: 'parentMenu', label: '${S.parentMenu}', type: 'select', options: [
        { label: '${S.noParent}', value: '-' }, { label: '${S.personnel}', value: '${S.personnel}' },
        { label: '${S.task}', value: '${S.task}' }, { label: '${S.safety}', value: '${S.safety}' },
        { label: '${S.interaction}', value: '${S.interaction}' }, { label: '${S.deviceMgmt}', value: '${S.deviceMgmt}' },
        { label: '${S.system}', value: '${S.system}' },
      ]},
      { name: 'path', label: '${S.path}', placeholder: '${S.pathPh}' },
      { name: 'sort', label: '${S.sort}', type: 'number', required: true },
      { name: 'status', label: '${S.status}', type: 'select', required: true, options: [
        { label: '${S.normal}', value: '${S.normal}' }, { label: '${S.disabled}', value: '${S.disabled}' },
      ]},
    ],
  },
  systemRole: {
    addTitle: '${S.addRole}', editTitle: '${S.editRole}',
    fields: [
      { name: 'roleName', label: '${S.roleName}', required: true },
      { name: 'roleCode', label: '${S.roleCode}', required: true, placeholder: '${S.roleCodePh}' },
      { name: 'sort', label: '${S.sort}', type: 'number', required: true },
      { name: 'status', label: '${S.status}', type: 'select', required: true, options: [
        { label: '${S.normal}', value: '${S.normal}' }, { label: '${S.disabled}', value: '${S.disabled}' },
      ]},
      { name: 'remark', label: '${S.remark}', type: 'textarea', span: 24 },
      { name: 'menus', label: '${S.menuPerm}', type: 'textarea', span: 24, placeholder: '${S.menuPermPh}' },
    ],
  },
  systemOrg: {
    addTitle: '${S.addOrg}', editTitle: '${S.editOrg}',
    fields: [
      { name: 'orgName', label: '${S.orgName}', required: true },
      { name: 'orgType', label: '${S.orgType}', type: 'select', required: true, options: [
        { label: '${S.deptType}', value: '${S.deptType}' }, { label: '${S.teamType}', value: '${S.teamType}' }, { label: '${S.projectType}', value: '${S.projectType}' },
      ]},
      { name: 'parentOrg', label: '${S.parentOrg}', type: 'treeSelect', required: true },
      { name: 'leader', label: '${S.leader}', required: true },
      { name: 'sort', label: '${S.sort}', type: 'number' },
      { name: 'status', label: '${S.status}', type: 'select', required: true, options: [
        { label: '${S.normal}', value: '${S.normal}' }, { label: '${S.disabled}', value: '${S.disabled}' },
      ]},
      { name: 'remark', label: '${S.remark}', type: 'textarea', span: 24 },
    ],
  },
}
`)
