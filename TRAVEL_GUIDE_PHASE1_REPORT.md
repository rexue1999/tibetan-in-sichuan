# Sichuan Travel Guide — Phase 1 实施报告

日期：2027-01-01 · 范围：仅英文版目的地指南，未 commit、未 push、未部署生产

---

## 1. 本次完成的内容

- 新增一级板块 **Sichuan Travel Guide**（`/en/travel-guide`），作为免费目的地知识层，与 **Private Tours**（命名为产品的私人团）、**Private Car & Driver**（车 + 司机）明确区分。三个板块在导航、页脚、正文与 CTA 中互相说明边界，攻略页不直销、不虚构产品。
- 三大区域入口：**01 Explore Chengdu**、**02 Around Chengdu**、**03 Discover Western Sichuan**，均有区域导航切换条（3 个真实链接，当前项 `aria-current="page"`）。
- **6 个指定目的地**全部完成：Chengdu、Dujiangyan & Mount Qingcheng、Leshan & Mount Emei、Mount Siguniang、Danba、Tagong & Xinduqiao。
- 为让 Western Sichuan 区域页的 6 张目的地卡全部可点（不留死链），额外补写 3 个西川目的地指南：Kangding & Gongga、Aba & Northern Sichuan、Ganzi & Tibetan Plateau。
- 每个目的地详情页由独立撰写的正文数据驱动，覆盖 14 个模块：Hero/介绍、Why Visit、Main Attractions、Best Time、How to Get There、How Many Days、Where to Stay、What to Eat、Travel Tips、Suggested Itineraries、Related Destinations、Related Private Tours、Private Car & Driver、FAQ。各目的地文案逐页撰写，不是换地名的模板。
- 严格的产品边界：
  - 攻略内链的私人团全部指向**已存在**的产品 slug（共 9 个既有产品），已用脚本核对 `routes.ts`。
  - Leshan & Mount Emei 目前没有固定私人团：页面明确写 "No fixed tour published for this destination"，只提供询价入口，并保留 "Also relevant" 的既有产品链接。
  - 西川页面对 Seda / Larung Gar、Daocheng Yading 等写明「政策可能变化、不保证可进入」；`ganzi-tibetan-plateau` 有 3 条 "Before you travel" 提示。
  - 所有页面复述既有业务事实：Standard 中文司机 / Premium 默认英文司机、每日 300 km 或 9 小时、含燃油过路费、车型与司机语言书面确认、司机不是导游、英文导游可另安排。未新增保险、机场接送、酒店餐饮门票等承诺。

---

## 2. 新增页面与 URL（均为 `/en` 英文）

| 类型 | URL |
| --- | --- |
| Travel Guide Hub | `/en/travel-guide` |
| 区域 01（同时是 Chengdu 目的地指南） | `/en/travel-guide/chengdu` |
| 区域 02 入口页 | `/en/travel-guide/around-chengdu` |
| 区域 03 入口页 | `/en/travel-guide/western-sichuan` |
| 目的地 | `/en/travel-guide/dujiangyan-qingcheng-mountain` |
| 目的地 | `/en/travel-guide/leshan-mount-emei` |
| 目的地 | `/en/travel-guide/mount-siguniang` |
| 目的地 | `/en/travel-guide/danba` |
| 目的地 | `/en/travel-guide/tagong-xinduqiao` |
| 目的地（补全西川） | `/en/travel-guide/kangding-gongga` |
| 目的地（补全西川） | `/en/travel-guide/aba-northern-sichuan` |
| 目的地（补全西川） | `/en/travel-guide/ganzi-tibetan-plateau` |

合计 **12 个新页面**，全部静态预渲染（SSG）。

说明：`/en/travel-guide/chengdu` 同时承担「01 Explore Chengdu 区域入口」与「Chengdu 目的地指南」两个角色，因为成都本身就是该区域的唯一核心目的地；页面顶部有区域切换条，正文中通过 Related destinations / Related tours 连到周边区域与既有产品。

---

## 3. 三大板块完成情况

| 区域 | 入口页 | 目的地指南 | 状态 |
| --- | --- | --- | --- |
| 01 Explore Chengdu | `/en/travel-guide/chengdu` | Chengdu | 完成（与入口页合一） |
| 02 Around Chengdu | `/en/travel-guide/around-chengdu` | Dujiangyan & Mount Qingcheng、Leshan & Mount Emei；Xiling Snow Mountain、Sanxingdui 标注 `Guide in preparation` | 完成；Xiling / Sanxingdui 明确标注暂无独立攻略 |
| 03 Discover Western Sichuan | `/en/travel-guide/western-sichuan` | Mount Siguniang、Danba、Tagong & Xinduqiao、Kangding & Gongga、Aba & Northern Sichuan、Ganzi & Tibetan Plateau | 完成（6 张卡片全部可点） |

区域页模板统一包含：Hero + 面包屑 + 数据条（4 格）+ 区域导航 + "Before you travel" 提示 + 区域介绍与特征卡 + 目的地卡片（`Travel guide` / `Guide in preparation` 状态标签，仅链接真实页面或真实产品，否则给询价入口）+ 其他可协助地点 + 相关私人团 + 建议行程 + FAQ + CTA 带。

---

## 4. 新增与修改文件

### 新增

| 文件 | 作用 |
| --- | --- |
| `src/content/travel-guide-types.ts` | 攻略数据类型（目的地、区域、产品链接、FAQ、行程建议等） |
| `src/content/travel-guide-destinations.ts` | 9 个目的地的完整英文正文（约 19 万字节） |
| `src/content/travel-guide.ts` | Hub 数据、三大区域卡、9 张目的地图、Around Chengdu 与 Western Sichuan 区域数据、导航与查询 helper |
| `src/app/travel-guide.css` | 攻略专属样式，全部作用域在 `.cj-tg` 下，复用 `tokens.css` 变量，含 1040 / 860 / 640 断点、reduced-motion 与打印样式 |
| `src/app/[locale]/travel-guide/page.tsx` | Travel Guide Hub |
| `src/app/[locale]/travel-guide/[slug]/page.tsx` | 9 个目的地动态路由（`generateStaticParams` 仅 en） |
| `src/app/[locale]/travel-guide/around-chengdu/page.tsx` | Around Chengdu 区域入口 |
| `src/app/[locale]/travel-guide/western-sichuan/page.tsx` | Western Sichuan 区域入口 |
| `src/app/[locale]/travel-guide/_components/region-nav.tsx` | 三区域切换条 |
| `src/app/[locale]/travel-guide/_components/seo.ts` | 攻略页面统一 Metadata（canonical、hreflang、OG、Twitter） |
| `src/app/[locale]/travel-guide/_components/destination-guide.tsx` | 目的地详情模板（13 个正文区块 + 侧栏 + 3 段 JSON-LD） |
| `src/app/[locale]/travel-guide/_components/region-hub.tsx` | 区域入口模板（含 3 段 JSON-LD） |
| `.workbuddy/pos/tg-content-check.cjs` | 校验攻略内链的 routeSlug / 相关目的地 / 图片文件全部存在 |
| `.workbuddy/pos/tg-verify.cjs` | 校验 12 个页面 200、非 en 与未知 slug 404、canonical / hreflang / title / description / JSON-LD / sitemap / 导航 |
| `.workbuddy/pos/tg-shot.cjs` + `.workbuddy/pos/tg-shots/` | 桌面与移动端人工视觉检查截图 |
| `.workbuddy/pos/add-tg-nav-msg.cjs` | 一次性写入四语 `nav.travelGuide` 的脚本 |

### 修改

| 文件 | 改动 |
| --- | --- |
| `src/app/[locale]/layout.tsx` | 导航在 Private Tours 与 Small Group Tours 之间新增 `Travel Guide`；Footer 同步新增链接 |
| `src/app/[locale]/nav-types.ts` | `NavItem` 新增 `absoluteHref`（用于只存在英文版的页面，避免把英文页挂到 `/es` `/th` `/zh` 下） |
| `src/app/[locale]/desktop-nav.tsx`、`mobile-menu.tsx` | 支持 `absoluteHref`，桌面端对攻略子页保持高亮 |
| `src/app/sitemap.ts` | 新增 12 条英文攻略 URL（合计 143 条），不输出非 en 攻略 URL |
| `src/content/company.ts` | `WA_INQUIRY.travelGuide(topic)` 攻略专用询价文案 |
| `messages/{en,es,th,zh}.json` | 各新增 1 个 `nav.travelGuide` 键（CRLF 与 2 空格缩进保持） |
| `.workbuddy/pos/verify.cjs` | 导航项数 5 → 6、新增 Travel Guide 导航断言、sitemap 131 → 143 及无非 en 攻略 URL 断言 |

---

## 5. SEO / GEO

- 每一页独立 `title`（60–70 字符）、`description`（148–168 字符）、`h1`、`meta keywords`。
- canonical 自指到 `https://www.chengdujourneys.com/en/travel-guide/...`；hreflang 仅输出 `en` 与 `x-default`，使用既有 `buildSingleLocaleAlternates`，不虚报 es/th/zh 版本。
- 结构化数据：
  - Hub：`BreadcrumbList` + `CollectionPage`（含 `ItemList`）+ `FAQPage`（4 问，与页面可见 FAQ 一致）。
  - 区域页：`BreadcrumbList` + `CollectionPage` + `FAQPage`（6 问，与可见 FAQ 一致）。
  - 目的地页：`BreadcrumbList` + `Article`（`about: TouristDestination`、`inLanguage: en`）+ `FAQPage`（6–7 问，与可见 FAQ 一致）。
- 内链：Hub ↔ 三大区域 ↔ 9 个目的地 ↔ 真实产品页面；攻略内所有 `routeSlug` 均由脚本核对存在于 `src/content/routes.ts`。
- 图片：内容图片均带描述性 `alt`；Wikimedia 图片均带署名——Dujiangyan（CC BY 2.0，`xiquinhosilva / Wikimedia Commons, CC BY 2.0 (cropped)`）与 Leshan Giant Buddha（CC BY-SA 2.5，`Ariel Steiner / Wikimedia Commons, CC BY-SA 2.5`，已在 Hub 目的地卡、Around Chengdu 区域卡、目的地 Hero 三处显示）；OG 固定使用尺寸已验证的 `og-image.png`（1200×630），避免拿比例不同的 Hero 图虚报 OG 尺寸。
- 未改 `robots.ts`；`sitemap.xml` 已含 12 条新 URL。
- `public/llms.txt` 已新增 **Sichuan Travel Guide** 分组（12 个攻略 URL：Hub、Chengdu / Around Chengdu / Western Sichuan 入口及 8 个其余目的地）；全文件 32 条链接均通过 `llms-txt-check.cjs` 对线上校验（200 + 自指 canonical + sitemap 收录）。

---

## 6. 多语言策略

- 第一阶段攻略仅英文：`generateStaticParams` 只为 `en` 生成，页面入口另有 `locale !== 'en' → notFound()` 双重保护。
- 实测 `/es/travel-guide`、`/th/travel-guide`、`/zh/travel-guide` 及 `/es/travel-guide/chengdu`、`/zh/travel-guide/dujiangyan-qingcheng-mountain` 均为 **404**，英文内容不会出现在其他语言 URL 下。
- 导航与页脚在各语言都显示翻译后的入口名称（en: Travel Guide / es: Guía de viaje / th: คู่มือท่องเที่ยว / zh: 旅行指南），链接统一指向 `/en/travel-guide`。
- 语言切换器未把 `travel-guide` 加入 `KNOWN_ROOTS`，因此从攻略页切换语言会回退到目标语言首页，不会跳到 404。
- 现有 Home / Private Tours / Private Car & Driver / Guides 等页面均未改动文案与业务事实。

---

## 7. 构建与验证结果

- `npx tsc --noEmit`：通过。
- `npm run lint`：`✔ No ESLint warnings or errors`。
- `npm run build`：`✓ Compiled successfully`；新路由全部为 SSG：
  - `/[locale]/travel-guide` → `/en/travel-guide`
  - `/[locale]/travel-guide/[slug]` → 9 个目的地
  - `/[locale]/travel-guide/around-chengdu`、`/[locale]/travel-guide/western-sichuan`
- 本地 `next start`（127.0.0.1:4199）验证：
  - `tg-verify.cjs`：12/12 页面 200，6/6 应 404 路径确实 404，canonical / hreflang / title 长度 / description 长度 / H1 / 3 类 JSON-LD / FAQ 数量 / sitemap 12 条 / 导航 6 项全部通过。
  - 既有回归脚本：`verify.cjs` 895 PASS / 0 FAIL；`seo-improvements-check` 63 PASS；`two-tier-check` 380 PASS；`price-boundary-check` 284 PASS；`premium-value-check` 324 PASS；`private-tours-v2-check` 1240 PASS。
  - 视觉检查：截图确认 Hub、Chengdu（含移动端）、Around Chengdu、Western Sichuan、Leshan（含桌面 Hero、390px 移动端 Hero、Hub 卡片与区域卡）版式正常，导航在桌面与 390px 移动端均正常。
  - 内容校验：`tg-content-check.cjs` 全部通过（46 处 routeSlug 引用、27 处相关目的地引用、10 张图片引用都能对上）。
- 未 commit、未 push、未触发 Vercel 部署。

---

## 8. 未完成事项 / 后续建议

1. **`llms.txt` 已补 Travel Guide 分组**：后续如新增目的地指南页，需同步在 `public/llms.txt` 该分组下加一条，并跑一遍 `llms-txt-check.cjs`。
2. **Xiling Snow Mountain 与 Sanxingdui 尚无独立攻略页**：目前在 Around Chengdu 页标记 `Guide in preparation`；Xiling 有既有产品可点，Sanxingdui 只有询价入口。可按同一模板补两篇。
3. **多语言内容**：Phase 1 明确仅英文；后续若要 es/th/zh 版本，需要为每篇正文做翻译并改为 `Record<locale, ...>` 数据，同时去掉 `absoluteHref` 指向 `/en` 的写法。
4. **Leshan & Mount Emei 产品**：目前无固定私人团，页面如实说明；如未来发布该产品，只需在目的地数据 `relatedTours` 中补一条并在 `routes.ts` 建档。

---

## 9. 需要你提供真实图片 / 本地经验核实的地方

### 图片

| 位置 | 现状 | 建议 |
| --- | --- | --- |
| Leshan & Mount Emei | 已补 `/images/leshan-giant-buddha.jpg`（1600×1200，CC BY-SA 2.5，Ariel Steiner / Wikimedia Commons，三处带署名）；Hero 用 `object-position: 50% 0%` 保住大佛头部 | 可接受；原片拍摄于 2005 年、画质一般，如有自有乐山大佛或峨眉山金顶横图可替换 |
| Mount Siguniang | `/images/siguniang-mountain.jpg` 仅 667×500，在 Hero 和 16:10 卡片上偏糊 | 换一张 1600px+ 横图 |
| Explore Chengdu 区域卡 | `/images/wuhouhengjie.jpg` 为 1000×1362 竖图，卡片裁切后只剩局部 | 可接受；更好的是横构图成都街景 / 茶馆图 |
| Dujiangyan & Around Chengdu | `/images/dujiangyan-qingcheng.jpg` 为 CC BY 2.0，需继续保留署名（已在 3 处显示） | 如有自有横图可替换并删除署名 |
| 其余目的地 | 使用现有图库（chengdu-tea-house、danba、tagong、gongga、bipenggou-valley、serta-larung-gar） | 如需统一杂志感，可补更高分辨率与更多角度 |

### 需要本地经验与最新政策核实的正文细节（当前按稳妥措辞撰写，未写死数字）

- 都江堰 / 青城山 / 乐山 / 峨眉山 / 四姑娘山 / 丹巴 / 塔公 / 新都桥的门票价格、观光车票、索道价格与开放时间。
- 高铁与班车时刻、票价（正文只给了大致车程/小时数，没有写具体班次）。
- 色达 / 喇荣沟、稻城亚丁等地的**最新准入政策**（正文已统一写「可能变化、不保证可进入」，请确认当前口径）。
- 各目的地具体住宿推荐与价位区间（正文只按区域描述，未点名具体酒店）。
- 饮食推荐中的具体店名（正文只写菜品与街区，未点名店铺）。
- 旺季 / 假日拥挤程度与 318 沿线临时交通管制情况。
