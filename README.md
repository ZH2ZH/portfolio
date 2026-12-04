# 张涵 — 视觉设计师作品集

野蛮主义（Brutalist）风格的单页设计师作品集。纯 HTML / CSS / JavaScript，无构建步骤、无外部依赖。

## 预览

双击 `index.html` 即可在浏览器中打开；也可以在当前目录启动任意静态服务器。

## 文件结构

```
index.html          页面内容与作品数据
styles.css          全部样式、配色与响应式规则
script.js           交互逻辑
assets/             6 张 SVG 作品海报 + favicon
```

## 作品项目

| # | 项目 | 类别 | 年份 |
|---|------|------|------|
| 01 | 粤流 CANTON FLOW — 广州城市文化节 | 品牌识别 | 2026 |
| 02 | 茶记 1987 — 西关茶楼品牌与包装 | 品牌识别 | 2025 |
| 03 | 城中村档案 — 摄影书与展览图形 | 编辑设计 | 2025 |
| 04 | 醒狮 AWAKEN — 非遗数字体验 | 数字体验 | 2024 |
| 05 | 骑楼漫游 — 西关数字导览 | 数字体验 | 2024 |
| 06 | 岭南黑 LINGNAN HEI — 展示字体 | 字体设计 | 2023 |

六个项目均为围绕广州主题创作的演示案例。海报是手写 SVG，可直接替换成真实作品图。

## 修改指南

- **姓名 / 城市 / 联系方式**：全局搜索 `张涵`、`GUANGZHOU`、`1550973504@qq.com`、`zh1550973504`。
- **作品**：替换 `assets/poster-01.svg` 至 `poster-06.svg`；文案在每张 `.work-card` 的 `<p class="card-desc">` 中，客户 / 角色 / 年份在 `data-client`、`data-role`、`data-year` 属性里。
- **分类筛选**：修改卡片的 `data-category`（`identity` / `digital` / `editorial` / `type`），并同步 `.filters` 中的数量。
- **服务与奖项**：对应 `#services` 和 `#recognition` 区块。
- **配色**：`styles.css` 顶部的 `:root` 变量（`--paper`、`--ink`、`--acid`、`--orange`）。
- **社交链接**：`#contact` 中的 Instagram / Behance / Are.na 目前是平台首页占位链接，请换成自己的账号。

## 交互

- 作品分类筛选、项目弹窗、上一项 / 下一项切换
- 反色模式（INVERT）、复制邮箱、实时广州时间
- 滚动进度、滚动入场、自定义光标
- 移动端菜单与完整响应式布局
- 支持 `prefers-reduced-motion`

## 说明

作品案例与奖项目前为演示内容；邮箱和微信已替换为真实联系方式，Instagram / Behance / Are.na 仍为占位链接。
