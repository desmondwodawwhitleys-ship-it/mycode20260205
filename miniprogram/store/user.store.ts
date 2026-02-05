/**
 * 用户状态管理
 */
import { observable, action } from 'mobx-miniprogram'
import { userService } from '../services/user.service'
import type { IUser } from '../../typings/models/user'

export const userStore = observable({
  // 状态
  userInfo: null as IUser | null,
  isLoggedIn: false,
  loading: false,

  // 计算属性
  get isAdmin() {
    return this.userInfo?.role === 'admin'
  },

  get isManager() {
    return this.userInfo?.role === 'manager' || this.userInfo?.role === 'admin'
  },

  // Actions
  setUserInfo: action(function (this: typeof userStore, user: IUser | null) {
    this.userInfo = user
    this.isLoggedIn = !!user
  }),

  login: action(async function (this: typeof userStore) {
    this.loading = true
    try {
      const user = await userService.login()
      this.setUserInfo(user)
      return user
    } finally {
      this.loading = false
    }
  }),

  loadUserInfo: action(async function (this: typeof userStore) {
    this.loading = true
    try {
      const user = await userService.getCurrentUser()
      this.setUserInfo(user)
      return user
    } finally {
      this.loading = false
    }
  }),

  logout: action(function (this: typeof userStore) {
    userService.logout()
    this.userInfo = null
    this.isLoggedIn = false
  })
})
