// postcss 插件以 object 方式注册的话，是按照由上到下的顺序执行的
module.exports = {
  plugins: {
    '@tailwindcss/postcss': {
      // TailwindCSS v4 需要指定配置文件路径
      config: './tailwind.config.js'
    },
    autoprefixer: {}
  }
}
