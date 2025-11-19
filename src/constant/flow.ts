/**
 * 流程类型
 */
export const FLOW_KEY = {
  projectfund: {
    label: '項目經費申請',
    value: 'projectfund',
  },
  field: {
    label: '外勤申請',
    value: 'field',
  },
  vacation: {
    label: '休假申請',
    value: 'vacation',
  },
  site: {
    label: '內部場地使用申請',
    value: 'site',
  },
  send: {
    label: '內部寄件申請',
    value: 'send',
  },
}

/**
 * 流程状态
 */
export const FLOW_STATUS = {
  0: {
    label: '进行中',
    value: 0,
    type: '',
  },
  10: {
    label: '审批通过',
    value: 10,
    type: 'success',
  },
  20: {
    label: '审批拒绝',
    value: 20,
    type: 'danger',
  },
  30: {
    label: '已终止',
    value: 30,
    type: 'info',
  },
}

/**
 * 流程記錄状态
 */
export const FLOW_RECORD_STATUS = {

  10: {
    label: '發起流程',
    value: 10,
    type: '',
  },
  20: {
    label: '待審覈',
    value: 20,
    type: 'warning',
  },
  30: {
    label: '審批通過',
    value: 30,
    type: 'success',
  },
  40: {
    label: '審批拒絕',
    value: 40,
    type: 'danger',
  },
  50: {
    label: '終止',
    value: 50,
    type: 'info',
  },
  60: {
    label: '改簽',
    value: 60,
    type: 'warning',
  },
  70: {
    label: '駁回',
    value: 70,
    type: 'danger',
  },

}

/**
 * 流程审批类型
 */
export const FLOW_APPROVE_TYPE = {
  10: {
    label: '待審批',
    value: 10,
  },
  20: {
    label: '已審批',
    value: 20,
  },
  30: {
    label: '我提交',
    value: 30,
  },
  40: {
    label: '抄送我',
    value: 40,
  },
}

/**
 * 休假类型
 */
export const FLOW_VACATION_TYPE = {
  10: {
    label: '年假',
    value: 10,
  },

  20: {
    label: '婚假',
    value: 20,
  },

  30: {
    label: '病假',
    value: 30,
  },

  40: {
    label: '產假',
    value: 40,
  },

  50: {
    label: '事假',
    value: 50,
  },
  60: {
    label: '待產假',
    value: 60,
  },
}
