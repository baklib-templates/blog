# 结构

范围是 cms。快速开始放入网址或文件时，只建这个模板的站点，确认栏目后再写成站点页面，不建知识库。

`seeds/` 里有一套示例站。选「先用示例体验」时用这套种子，种子自己已有栏目，会跳过编排。

## 首页和文章

两套首页，子页面都是 `page`：

| 文件 | 名字 | 子页面 |
| --- | --- | --- |
| `templates/index.liquid` | 首页（卡片） | `page` |
| `templates/index.list.liquid` | 首页（列表） | `page` |

正文是 `templates/page.liquid`，名字是文章页面，子页面仍是 `page`。字段里有可写的 `title` 和 `content`。

导入正文用 `page`。

`search`、`tag` 和反馈流没有设置项，不是内容模板。提问入口是 `-/search`。首页和文章上没有作答侧栏。
