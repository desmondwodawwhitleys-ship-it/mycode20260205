/**
 * 用户服务
 */
import { callFunction } from '../utils/request'
import { storage } from '../utils/storage'
import { CLOUD_FUNCTIONS, STORAGE_KEYS } from '../utils/constants'
import type { IUser } from '../../typings/models/user'

class UserService {
  /**
   * 登录
   */
  async login(): Promise<IUser> {
    const { code } = await wx.login()
    const user = await callFunction<IUser>(CLOUD_FUNCTIONS.LOGIN, { code })

    storage.set(STORAGE_KEYS.TOKEN, user._openid)
    storage.set(STORAGE_KEYS.USER_INFO, user)

    return user
  }

  /**
   * 获取当前用户信息
   */
  async getCurrentUser(): Promise<IUser | null> {
    const cached = storage.get<IUser>(STORAGE_KEYS.USER_INFO)
    if (cached) return cached

    try {
      const user = await callFunction<IUser>(CLOUD_FUNCTIONS.USER, {
        action: 'current'
      })
      storage.set(STORAGE_KEYS.USER_INFO, user)
      return user
    } catch {
      return null
    }
  }

  /**
   * 更新用户信息
   */
  async updateProfile(data: Partial<IUser['profile']>): Promise<IUser> {
    const user = await callFunction<IUser>(CLOUD_FUNCTIONS.USER, {
      action: 'updateProfile',
      profile: data
    })
    storage.set(STORAGE_KEYS.USER_INFO, user)
    return user
  }

  /**
   * 退出登录
   */
  logout(): void {
    storage.remove(STORAGE_KEYS.TOKEN)
    storage.remove(STORAGE_KEYS.USER_INFO)
  }
}

export const userService = new UserService()
