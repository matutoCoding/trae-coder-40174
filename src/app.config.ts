export default defineAppConfig({
  pages: [
    'pages/index/index',
    'pages/records/index',
    'pages/mine/index',
    'pages/member-detail/index',
    'pages/delivery/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#165DFF',
    navigationBarTitleText: '会员续购跟进',
    navigationBarTextStyle: 'white'
  },
  tabBar: {
    color: '#86909C',
    selectedColor: '#165DFF',
    backgroundColor: '#FFFFFF',
    borderStyle: 'white',
    list: [
      {
        pagePath: 'pages/index/index',
        text: '待办队列'
      },
      {
        pagePath: 'pages/records/index',
        text: '跟进记录'
      },
      {
        pagePath: 'pages/mine/index',
        text: '我的'
      }
    ]
  }
})
