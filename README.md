# 学习日志

> 每日学习总结记录工具，记录成长的每一天

## 简介

学习日志是一个简单而优雅的每日学习总结记录应用，帮助你追踪每日课外学习时间、记录学习内容、进行自我反思与总结。
![alt text](image.png)
## 功能特性

- 📝 **每日记录** - 记录学习时间、学习内容
- 📊 **自我评价** - 记录今日不足与收获
- 📈 **数据统计** - 累计学习时长统计
- ✏️ **完整 CRUD** - 支持添加、查看、编辑、删除记录
- 📱 **响应式设计** - 支持桌面端和移动端

## 技术栈

- **前端**: 原生 HTML + CSS + JavaScript
- **后端**: Node.js + Express
- **数据库**: MySQL

## 项目结构

```
StudySummary/
├── public/
│   ├── index.html    # 前端页面
│   ├── style.css     # 样式文件
│   └── app.js        # 前端逻辑
├── server.js         # 后端服务
├── config.js         # 配置文件
├── package.json      # 项目依赖
└── README.md         # 项目文档
```

## 快速开始

### 1. 克隆项目

```bash
git clone https://github.com/JasonBuildAI/StudySummary.git
cd StudySummary
```

### 2. 安装依赖

```bash
npm install
```

### 3. 配置数据库

编辑 `config.js` 文件，配置你的 MySQL 连接信息：

```javascript
module.exports = {
  db: {
    host: 'localhost',
    port: 3306,
    user: 'root',
    password: 'your_password',
    database: 'study_summary'
  },
  server: {
    port: 4000
  }
};
```

### 4. 启动服务

```bash
npm start
```

服务启动后，访问 http://localhost:4000 即可使用。

## 使用说明

1. **添加记录**: 在左侧表单填写日期、学习时长、学习内容、不足与收获，点击「保存记录」
2. **查看历史**: 右侧显示所有历史记录，按日期倒序排列
3. **编辑记录**: 点击记录卡片上的「编辑」按钮修改内容
4. **删除记录**: 点击记录卡片上的「删除」按钮移除记录

## 数据库表结构

```sql
CREATE TABLE study_records (
    id INT AUTO_INCREMENT PRIMARY KEY,
    date DATE NOT NULL UNIQUE,
    study_time DECIMAL(4, 2) NOT NULL,
    content TEXT NOT NULL,
    self_criticism TEXT,
    personal_progress TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## 许可证

MIT License
