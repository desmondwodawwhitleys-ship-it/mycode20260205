const cloud = require('wx-server-sdk')

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

const db = cloud.database()

/**
 * 登录云函数
 * 获取用户 openid，查询或创建用户记录
 */
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()
  const openid = wxContext.OPENID

  if (!openid) {
    return {
      code: -1,
      msg: '获取用户身份失败',
      data: null
    }
  }

  try {
    // 查询用户是否存在
    const userRes = await db.collection('users')
      .where({ _openid: openid })
      .get()

    let user = userRes.data[0]

    if (!user) {
      // 创建新用户
      const now = db.serverDate()
      const newUser = {
        _openid: openid,
        profile: {
          nickname: '新用户',
          avatarUrl: ''
        },
        role: 'staff',
        created_at: now,
        updated_at: now
      }

      const createRes = await db.collection('users').add({ data: newUser })
      user = { _id: createRes._id, ...newUser }
    }

    return {
      code: 0,
      msg: 'success',
      data: user
    }
  } catch (error) {
    console.error('登录失败:', error)
    return {
      code: -1,
      msg: error.message || '登录失败',
      data: null
    }
  }
}
