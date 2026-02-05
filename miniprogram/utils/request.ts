/**
 * 云函数请求封装
 */

export interface ApiResponse<T = any> {
  code: number
  msg: string
  data: T
}

export interface RequestOptions {
  showLoading?: boolean
  loadingText?: string
  showError?: boolean
}

const defaultOptions: RequestOptions = {
  showLoading: true,
  loadingText: '加载中...',
  showError: true
}

/**
 * 调用云函数
 */
export async function callFunction<T = any>(
  name: string,
  data: Record<string, any> = {},
  options: RequestOptions = {}
): Promise<T> {
  const opts = { ...defaultOptions, ...options }

  if (opts.showLoading) {
    wx.showLoading({ title: opts.loadingText!, mask: true })
  }

  try {
    const res = await wx.cloud.callFunction({ name, data })
    const result = res.result as ApiResponse<T>

    if (result.code !== 0) {
      throw new Error(result.msg || '请求失败')
    }

    return result.data
  } catch (error: any) {
    if (opts.showError) {
      wx.showToast({
        title: error.message || '网络错误',
        icon: 'none',
        duration: 2000
      })
    }
    throw error
  } finally {
    if (opts.showLoading) {
      wx.hideLoading()
    }
  }
}
