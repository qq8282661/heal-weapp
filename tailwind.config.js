// TailwindCSS v4 配置方式
module.exports = {
  content: [
    './src/**/*.{html,js,ts,jsx,tsx,vue}',
    './public/index.html'
  ],
  // TailwindCSS v4 不需要传统的 theme 配置
  // 使用现代化的配置方式
  layers: ['base', 'components', 'utilities'],
  future: {
    hoverOnlyWhenSupported: true,
  },
  experimental: {
    optimizeUniversalDefaults: true,
  },
  corePlugins: {
    preflight: process.env.TARO_ENV === 'h5',
  },
}
