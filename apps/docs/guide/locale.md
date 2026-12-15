# Locale 国际化

`yp-shared` 导出 `zhCN`、`enUS` 语言包，并在 `ConfigProvider` 的 `locale` 上通过 `mergeLocale` / `resolveLocale` 合并。

```ts
import { zhCN, enUS, mergeLocale } from 'yp-shared'
```

在 `YpConfigProvider` 上传入 `locale="en-US"` 或自定义 `YpLocale` 对象即可覆盖 Modal、Pagination、Empty 等文案。
