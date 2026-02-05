/**
 * 常量定义
 */

// 用户角色
export const USER_ROLES = {
  ADMIN: 'admin',
  MANAGER: 'manager',
  STAFF: 'staff'
} as const

// 任务状态
export const TASK_STATUS = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled'
} as const

export const TASK_STATUS_TEXT: Record<string, string> = {
  pending: '待处理',
  in_progress: '进行中',
  completed: '已完成',
  cancelled: '已取消'
}

// 班次类型
export const SHIFT_TYPES = {
  MORNING: 'morning',
  AFTERNOON: 'afternoon',
  FULL_DAY: 'full_day',
  REST: 'rest'
} as const

export const SHIFT_TYPE_TEXT: Record<string, string> = {
  morning: '早班',
  afternoon: '晚班',
  full_day: '全天',
  rest: '休息'
}

// 通知类型
export const NOTICE_TYPES = {
  ANNOUNCEMENT: 'announcement',
  POLICY: 'policy',
  TRAINING: 'training',
  OTHER: 'other'
} as const

// 存储键名
export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER_INFO: 'userInfo',
  SETTINGS: 'settings'
} as const

// 云函数名称
export const CLOUD_FUNCTIONS = {
  LOGIN: 'login',
  USER: 'user',
  INDICATOR: 'indicator',
  SCHEDULE: 'schedule',
  TASK: 'task',
  LOG: 'log',
  NOTICE: 'notice'
} as const
