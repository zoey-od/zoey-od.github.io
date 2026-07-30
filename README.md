# 左一 & Zoey ZHAO

> **AI × Organization Builder**

一座可以航行、奔跑与发现的 3D 职业群岛。用滚轮 / 触控板 / 方向键，沿六段职业经历航行，跟随一个正面 2.5D 动画角色，从「理解人」走到「进入业务」「看见行业」「建设组织」「把问题做成产品」。

---

- **Live Demo**：https://zoey-od.github.io
- **PDF 简历**：`assets/Zoey-Zhao-Resume.pdf`（随仓库一并提供）

---

## 关于这个项目

用 3D 的方式，重新讲述一段职业经历——它不是简历，是一段可以探索的旅程。

## 功能亮点

- **序章 → 群岛**：点击 `EXPLORE MY WORLD` 或向下滚动，从雾幕进入 3D 群岛，也可直接 `VIEW FULL PROFILE` 或 `BROWSE PROJECTS` 跳过探索
- **六站职业航线**：滚轮 / 触控板 / 左右方向键 / 底部航线坐标，任意方式切换
- **四个可探索微场景**：人才花园、业务港口、行业观测台、AI 产品工坊，对应真实履历数据点（如 1,532 名候选人资源、25 天平均交付周期）
- **正面 2.5D 引航员**：跑步、跳跃、眨眼、马尾惯性、抵达挥手，绑定当前航站
- **项目站**：BUBU 与 NEXUS 两个真实可交互产品，站内预览后再跳转在线 Demo
- **无障碍与性能**：支持 `prefers-reduced-motion`，移动端自动降低海面网格复杂度

## 我的项目

| 项目 | 说明 | 链接 |
|------|------|------|
| **BUBU** | AI Onboarding Journey，新员工 Day 1–90 入职系统原型 | [在线体验](https://zoey-od.github.io) |
| **NEXUS** | AI Organizational，AI 驱动的组织管理协作工具 | [在线体验](https://zoey-od.github.io) |

## 技术栈

- **React + Three.js**（3D 群岛、相机航线、场景切换）
- **原生 JS/CSS 增强层**（`voyage-enhancements.js` / `.css`，2.5D 角色动画、微场景交互）
- 纯前端、无后端依赖，离线单文件也可打开

## 本地运行

克隆后无需安装依赖，直接用浏览器打开即可（推荐最新版 Chrome / Edge / Safari，并开启硬件加速）：

```bash
git clone https://github.com/zoey-od/zoey-od.github.io.git
cd zoey-od.github.io
open index.html   # 或直接双击 index.html
```

3D 世界、样式、脚本、项目缩略图、个人照片与 PDF 简历均已本地打包，可离线浏览；项目在线体验与 GitHub 跳转需要联网。

## 联系方式

- **邮箱**：460829597@qq.com
- **电话**：15859330896
- **GitHub**：[@zoey-od](https://github.com/zoey-od)

---

> 本项目为个人职业作品集，页面内容、人物形象与简历信息均为原创，请勿直接复用于其他用途。
