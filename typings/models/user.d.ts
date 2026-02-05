/**
 * 用户模型类型定义
 */

interface IUserProfile {
  nickname: string
  avatarUrl: string
  phone?: string
  employeeId?: string
  department?: string
  position?: string
}

interface IUser {
  _id: string
  _openid: string
  profile: IUserProfile
  role: 'admin' | 'manager' | 'staff'
  created_at: Date | string
  updated_at: Date | string
}

export { IUser, IUserProfile }
