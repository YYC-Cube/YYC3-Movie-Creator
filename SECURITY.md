# Security Policy / 安全政策

## Supported Versions / 支持版本

| Version | Supported / 是否支持 |
| --- | --- |
| 1.0.x | ✅ |

## Reporting a Vulnerability / 报告漏洞

**Do not open a public GitHub issue for security vulnerabilities.** / **请勿针对安全漏洞公开提交 GitHub issue。**

Instead, report privately:

- Email: [admin@0379.email](mailto:admin@0379.email)
- Subject prefix: `[SECURITY] YYC3-YYC3-Movie-Creator`
- 请在邮件主题中包含 `[SECURITY] YYC3-YYC3-Movie-Creator` 前缀。

Please include / 请包含：

1. A description of the vulnerability and its impact / 漏洞描述与影响
2. Reproduction steps or a proof of concept / 复现步骤或概念验证
3. Affected version(s) and environment(s) / 受影响版本与环境
4. Suggested fix, if any / 建议修复方案（如有）

## Response Timeline / 响应时限

- Acknowledgement within 3 business days / 3 个工作日内确认收到
- Initial assessment within 7 days / 7 天内给出初步评估
- Fix and coordinated disclosure as soon as reasonably possible / 尽快修复并协调披露

## Security Design of This Project / 本项目的安全设计

YYC3-Movie-Creator is local-first by design; these invariants should be preserved in every change / YYC3-Movie-Creator 以本地优先为核心设计，任何变更都必须保持以下不变量：

- No accounts, backend or tracking; watchlists and studio drafts stay in component state only / 无账号、后端或追踪；片单与工作室草稿仅存组件状态
- Video uploads use local blob URLs (`URL.createObjectURL`) and are revoked on unmount / 视频上传使用本地 blob URL，卸载时统一回收
- Bundled demo media is static (`public/media/`); the only external link is the credited Sintel (CC BY 3.0) video / 内置演示媒体为静态资源，唯一外链为署名 Sintel（CC BY 3.0）
- Keep dependencies minimal; do not add persistence or telemetry / 保持依赖最小，禁止新增持久化或遥测

## Scope / 范围

In scope: this repository's application code, build output and bundled media assets. Out of scope: browser/OS platform bugs, user-supplied content, and social engineering. / 范围内：本仓库应用代码、构建产物与 PWA 资产；范围外：浏览器/OS 平台缺陷、用户自供内容与社会工程。

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来 · <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
