export default {
  pages: [
    'pages/mine/index',
    'pages/code/index',
    'pages/records/index',
    'pages/safe/index',
    'pages/web/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#fff',
    navigationBarTitleText: 'WeChat',
    navigationBarTextStyle: 'black'
  },
  tabBar: {
    custom: true,
    color: '#000000',
    selectedColor: '#DC143C',
    backgroundColor: '#ffffff',
    list: [
      {
        pagePath: 'pages/records/index',
        selectedIconPath: './images/tabbar_cate_on.png',
        iconPath: './images/tabbar_cate.png',
        text: '健康记录'
      },
      {
        pagePath: 'pages/mine/index',
        selectedIconPath: './images/tabbar_my_on.png',
        iconPath: './images/tabbar_my.png',
        text: '我的'
      }
    ]
  }
}
