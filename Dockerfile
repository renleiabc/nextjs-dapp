# 使用与宿主机一致的 Node 版本
FROM node:22.14.0

# 工作目录
WORKDIR /app

# 1. 拷贝 Next.js standalone 输出（包含 server.js、package.json、node_modules）
COPY .next/standalone ./

# 2. 拷贝静态文件
COPY .next/static ./.next/static
COPY public ./public

# 3. 设置环境变量（可选）
ENV NODE_ENV=production

# 4. 暴露端口并启动
EXPOSE 3000
CMD ["node", "server.js"]
