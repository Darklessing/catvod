/* 本文件由 build.js 自动生成（src/index.config.js），请勿直接修改。
 * 改配置后运行 node build.js 重新生成，并把 index.js、index.js.md5、
 * index.config.js、index.config.js.md5 四个文件一起提交。 */
"use strict";
/**
 * 播放器配置占位文件（源文件，仓库根目录的 index.config.js 由
 * build.js 从本文件生成，并同时生成 index.config.js.md5）。
 *
 * 播放器加载 nodejs 包时固定拉取四个文件：
 *   index.js、index.js.md5、index.config.js、index.config.js.md5
 * 四个必须一起提交到仓库同一目录，缺任何一个都会加载失败。
 *
 * 本服务目前不依赖这份配置，所以先给最小可用版（空配置）。
 * 以后加需要 cookie / 自定义 url 等配置的站点时，往下面对象里填，
 * 格式与原包一致：module.exports = { default: { ...配置对象 } }，
 * 例如：
 *   default: {
 *     // 某站的 cookie / url 配置示例（按站点需要增删）：
 *     // mysite: { cookie: "...", url: "https://example.com" },
 *     sites: { list: [] },  // 站点相关配置列表
 *     color: [],            // 主题色列表
 *   }
 *
 * 改完本文件后运行 node build.js 重新生成根目录的
 * index.config.js 与 index.config.js.md5，并与 index.js、
 * index.js.md5 一起提交。
 */
module.exports = {
  default: {
    sites: { list: [] },
    color: [],
  },
};
