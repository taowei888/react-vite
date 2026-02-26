import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from 'path'
import mockjs from 'mockjs'
import url from 'node:url'

// 1. 编写自定义 Vite 插件
const viteMockServer = () => {
  return {
    name: 'vite-mock-server',
    // 使用 configureServer 钩子拦截请求
    configureServer(server: any) {
      server.middlewares.use('/api/list', (req: any, res: any) => {
        // 解析 URL 参数
        const { query } = url.parse(req.url, true)
        const keyword = query.keyWord || ''

        res.setHeader('Content-Type', 'application/json')
        // 模拟 1000 条数据
        const data = mockjs.mock({
          'list|1000': [
            {
              'id|+1': 1,
              'name': `${keyword}-@cname`, // 拼接搜索词和随机姓名
              'address': '@county(true)'
            }
          ]
        })
        res.end(JSON.stringify(data))
      })
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), viteMockServer()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  }
})
