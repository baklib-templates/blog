# 字段

以设置项的 `id` 为准。下面每个 id 都可写。

## 全站

| id | 类型 | 作用 |
| --- | --- | --- |
| `logo_url` | 图片 | Logo |
| `is_allow_feedback` | 开关 | 是否展示用户反馈 |
| `is_show_visit_count` | 开关 | 是否展示访问量 |
| `is_allow_header` | 开关 | 是否展示页头 |
| `is_allow_footer` | 开关 | 是否展示页脚 |
| `head_html` | HTML | 自定义 head |
| `header_menu_html` | HTML | 顶部导航 |
| `footer_menu_html` | HTML | 底部区域 |
| `enable_ai_chat_search` | 开关 | 搜索页是否显示 AI 回答。站点未开通 AI 搜索时不出现 |
| `ai_search_completed_text` | 文本 | AI 回答结束语 |
| `weixin_app_id` / `weixin_app_secret` / `weixin_enabled` / `weixin_debug` | 文本或开关 | 微信分享 |

## 首页

`index`（首页（卡片））和 `index.list`（首页（列表））字段相同，子页面都是 `page`。

| id | 类型 | 作用 |
| --- | --- | --- |
| `title` | 文本 | 站点口号 |
| `description` | 多行文本 | 站点描述 |
| `hero_image_url` | 图片 | 头图背景 |

## 文章 `page`

子页面仍是 `page`。导入正文用这一页。

| id | 类型 | 作用 |
| --- | --- | --- |
| `title` | 文本 | 标题 |
| `description` | 多行文本 | 摘要 |
| `tags` | 标签 | 标签 |
| `thumb_image_url` | 图片 | 封面 |
| `content` | 富文本 | 正文 |

`search`、`tag` 和反馈流没有设置项，不是内容模板。
