# dsh-plugin-exa

Community repackaging of [DeepSeek’s Exa provider](https://www.npmjs.com/package/@deepseek-ai/dsh-web-search-exa/v/0.2.2-rc.1) for DSH Desktop 0.3.0-rc.2. Not an official release. Original MIT license and implementation retained.

Install `dsh-plugin-exa` in Plugin Manager. Disable any other Exa provider first. Set `EXA_API_KEY` in the launch environment, restart DSH and select `exa` as `web.searchProvider`. Queries are sent to Exa and may incur charges.

`npm pack` fetches the pinned archive with curl, checks SHA-512, extracts the original entry, types and locales with tar, and tests the entry digest and bundle registration. No local API key or DSH installation is needed. Push a matching `v` tag to publish through GitHub Actions using npm trusted publishing or the repository’s `NPM_TOKEN` secret.

## 中文

这是社区打包版，不改官方搜索代码，只调整包声明和注册配置。请勿同时启用两个 Exa 提供商。启动前设置 `EXA_API_KEY`，将搜索提供商选为 `exa`。查询会发送给 Exa，可能产生费用。
