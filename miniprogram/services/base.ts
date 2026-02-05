/**
 * 基础服务类
 */
import { callFunction, RequestOptions } from '../utils/request'

export class BaseService {
  protected functionName: string

  constructor(functionName: string) {
    this.functionName = functionName
  }

  /**
   * 调用云函数
   */
  protected async call<T = any>(
    action: string,
    data: Record<string, any> = {},
    options?: RequestOptions
  ): Promise<T> {
    return callFunction<T>(this.functionName, { action, ...data }, options)
  }

  /**
   * 获取列表
   */
  async getList<T = any>(params: Record<string, any> = {}): Promise<T[]> {
    return this.call<T[]>('list', params)
  }

  /**
   * 获取详情
   */
  async getDetail<T = any>(id: string): Promise<T> {
    return this.call<T>('detail', { id })
  }

  /**
   * 创建
   */
  async create<T = any>(data: Record<string, any>): Promise<T> {
    return this.call<T>('create', data)
  }

  /**
   * 更新
   */
  async update<T = any>(id: string, data: Record<string, any>): Promise<T> {
    return this.call<T>('update', { id, ...data })
  }

  /**
   * 删除
   */
  async remove(id: string): Promise<void> {
    return this.call('remove', { id })
  }
}
