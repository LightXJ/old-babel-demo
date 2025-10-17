# 老版本Babel不支持Promise.try的演示

这个项目演示了老版本Babel（6.x）不支持`Promise.try`的情况。

## 背景

`Promise.try` 是ES2018（ES9）中引入的一个静态方法，用于将同步代码包装成Promise。但是老版本的Babel（6.x系列）并不支持这个特性，因为它是在Babel 7中才添加的。

## 项目结构

```
old-babel-demo/
├── package.json          # 使用Babel 6.x版本
├── .babelrc             # Babel配置文件
├── src/
│   └── index.js         # 示例代码
└── README.md            # 说明文档
```

## 安装依赖

```bash
npm install
```

## 运行示例

```bash
# 编译代码
npm run build

# 运行编译后的代码
npm start

# 或者监听文件变化并自动编译
npm run dev
```

## 演示内容

### 1. Promise.try 不被支持
老版本Babel不会转换`Promise.try`，导致在运行时出现错误。

### 2. 替代方案
- 使用`Promise.resolve().then()`
- 使用`async/await`
- 使用polyfill实现

### 3. 检查支持情况
代码会检查`Promise.try`是否在当前环境中可用。

## 预期结果

运行后你会看到：
- `Promise.try` 不存在或抛出错误
- 其他替代方案正常工作
- 编译后的代码中`Promise.try`保持原样（未被转换）

## 技术细节

- **Babel版本**: 6.26.0
- **预设**: es2015, stage-0
- **目标**: 演示老版本Babel的局限性

## 升级建议

要支持`Promise.try`，需要：
1. 升级到Babel 7+
2. 使用`@babel/preset-env`
3. 或者使用polyfill实现
