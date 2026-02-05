/// <reference path="./models/user.d.ts" />

/**
 * 全局类型声明
 */

// API 响应结构
interface ApiResponse<T = any> {
  code: number
  msg: string
  data: T
}

// 分页参数
interface PaginationParams {
  page?: number
  pageSize?: number
}

// 分页响应
interface PaginatedResponse<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
}

// 云函数上下文
interface CloudContext {
  OPENID: string
  APPID: string
  UNIONID?: string
}

// 扩展 App 类型
interface IAppOption {
  globalData: {
    userInfo: IUser | null
    isLoggedIn: boolean
    cloudEnv: string
  }
  checkLogin: () => Promise<boolean>
}
