import Taro from '@tarojs/taro'

const baseUrl = 'https://api.jinshuju.com/v1/'
const interceptor = function (chain) {
  const { method, url, data } = chain.requestParams
  const header = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    Authorization: Taro.getStorageSync('accessToken').accessToken
  }

  return chain
    .proceed({
      url: url.replace('/api', baseUrl),
      data,
      method,
      header
    })
    .then(res => {
      console.log('接口----->' + url, '数据-------->', data, '小程序响应数据------->', res.data)
      if (url.endsWith('call')) {
        return res.data
      }
      if (res.statusCode === 401) {
        Taro.clearStorageSync()
        setTimeout(() => {
          Taro.reLaunch({
            url: '/pages/login/index'
          })
        }, 2000)
        return Promise.reject(res.data)
      } else if (res.statusCode === 403) {
        return Promise.reject(res.data)
      } else if (res.data.code !== 200) {
        return Promise.reject(res.data)
      }
      return res.data
    })
    .catch(error => {
      console.log(error)
      if (error.code === '401') {
        error.message = '正在跳转登录界面...'
      }
      if (error.code === '403') {
        error.message = '权限不足'
      }
      if (error.errno === 5) {
        error.errMsg = '您的网络出小差了...'
      }
      if (error.errno?.toString().startsWith('60')) {
        error.errMsg = '请求失败'
      }
      Taro.showToast({
        title: error.errMsg || error.message || '请求失败',
        icon: 'none',
        duration: 2000
      })
      return Promise.reject(error)
    })
}

Taro.addInterceptor(interceptor)

export default {
  request: Taro.request,
  get(url, params) {
    return this.request({ url, data: params })
  },
  post(url, data) {
    return this.request({ method: 'POST', url, data })
  }
}
