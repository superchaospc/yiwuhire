/* ========== Product Data ========== */
/* ========== 全部产品数据 ==========
   字段说明：
   - isTool: true 表示免费工具（不带 affiliate），false/缺省 表示 affiliate 商品
   - color: logo 背景色（增加品牌识别度）
   - scenes: 用于筛选的分类标签
*/
const englishHome = window.englishHomeCatalog;
const PRODUCTS = [
  // ============ 机场（7 个 affiliate）============
  {
    id: 'bitznet', symbol: 'Bz', name: 'Bitz Net', slogan: '稳定抗封',
    description: '行业老牌，别家都封了它还稳稳在线',
    color: '#1d1d1f', scenes: ['airport'],
    customLogo: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5" fill="white"/><rect x="14" y="3" width="7" height="7" rx="1.5" fill="white" opacity="0.55"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="white" opacity="0.55"/><rect x="14" y="14" width="7" height="7" rx="1.5" fill="white"/></svg>',
    recommended: true, badge: 'EDITOR\'S PICK',
    affiliateUrl: 'https://red.bnaffred.com/#/register?code=lz4hDF8t'
  },
  {
    id: 'dginv', symbol: '狗', name: '狗狗加速', slogan: '新手首选',
    description: '用户量大，操作简单，新手入门最合适',
    color: '#1d1d1f', scenes: ['airport'],
    customLogo: '<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="7" cy="9" r="1.6" fill="white"/><circle cx="17" cy="9" r="1.6" fill="white"/><path d="M5 15c1.5 2.2 4 3.5 7 3.5s5.5-1.3 7-3.5"/><circle cx="12" cy="13.5" r="1.2" fill="white"/></svg>',
    recommended: false, badge: 'BEST VALUE',
    affiliateUrl: 'https://invite.dginv.click/#/register?code=hDsj8QMu'
  },
  {
    id: 'bygcloud', symbol: '白', name: '白月光', slogan: 'BGP 多线接入',
    description: '提供 BGP 多线接入和专线组网服务',
    color: '#1d1d1f', scenes: ['airport'],
    logoUrl: 'assets/logos/bygcloud.png',
    recommended: false, badge: null,
    affiliateUrl: 'https://www.sibker.com/register?invite_code=NcJjAMaC'
  },
  {
    id: 'kitty-network', symbol: 'K', name: 'Kitty Network', slogan: '万顷波中得自由',
    description: '注册 Kitty Network，查看机场套餐与线路订阅',
    color: '#6a589b', scenes: ['airport'],
    logoUrl: 'assets/logos/kitty-network.webp', logoBg: '#fdf7fe',
    recommended: false, badge: null,
    affiliateUrl: 'https://kitty.fo/register?invite=KST8PI05'
  },
  {
    id: 'pokemon', symbol: '宝', name: '宝可梦', slogan: '机场套餐与线路订阅',
    description: '机场套餐与线路订阅，节点和价格以官网为准',
    color: '#1d1d1f', scenes: ['airport'],
    logoUrl: 'assets/logos/pokemon.svg',
    logoBg: '#1d1d1f',
    recommended: false, badge: null,
    affiliateUrl: 'https://love3.p6m6.com/#/register?code=GurRQiUN'
  },
  {
    id: 'ykkcloud', symbol: 'Y', name: 'YKKCLOUD', slogan: '按流量选套餐',
    description: '提供 150 GB、300 GB 和 500 GB 流量套餐',
    color: '#1d1d1f', scenes: ['airport'],
    logoUrl: 'assets/logos/ykkcloud.png',
    logoBg: '#1d1d1f',
    recommended: false, badge: null,
    affiliateUrl: 'https://www.ykkk.best/#/register?code=xUcraJZv'
  },
  {
    id: 'tagss', symbol: 'T', name: 'TAG', slogan: '覆盖国家最全',
    description: '节点覆盖全球，你能想到的国家几乎都有',
    color: '#1d1d1f', scenes: ['airport'],
    customLogo: '<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a13 13 0 010 18M12 3a13 13 0 000 18"/></svg>',
    recommended: false, badge: null,
    affiliateUrl: 'https://tagss.pro/#/auth/ZPks0lvc'
  },

  // ============ VPS 专线（10 个 affiliate）============
  {
    id: 'dmit', symbol: 'Dm', name: 'DMIT', slogan: 'CN2 GIA 专线',
    description: '顶级电信 CN2 GIA 直连，业内口碑标杆',
    color: '#1d1d1f', scenes: ['vps'],
    logoUrl: 'assets/logos/dmit.svg',
    logoBg: '#111827',
    recommended: true, badge: 'PREMIUM',
    affiliateUrl: 'https://www.dmit.io/aff.php?aff=1023'
  },
  {
    id: 'lisahost', symbol: 'Li', name: 'LisaHost', slogan: '三网回程',
    description: '三网回程优质，原生 IP 解锁流媒体',
    color: '#1d1d1f', scenes: ['vps'],
    logoUrl: 'assets/logos/lisahost.png',
    logoBg: '#111827',
    recommended: false, badge: null,
    affiliateUrl: 'https://lisahost.com/aff.php?aff=2186'
  },
  {
    id: 'vps', symbol: 'V·', name: 'V.PS', slogan: '全球节点丰富',
    description: '全球数据中心覆盖广，按需选地区灵活',
    color: '#1d1d1f', scenes: ['vps'],
    logoUrl: 'assets/logos/vps.png',
    logoBg: '#111827',
    recommended: false, badge: null,
    affiliateUrl: 'https://vps.hosting/?affid=1776'
  },
  {
    id: 'akkocloud', symbol: 'Ak', name: 'AkkoCloud', slogan: 'VPS 直连',
    description: '多地区 VPS 直连服务，适合自建跨境专线',
    color: '#1d1d1f', scenes: ['vps'],
    logoUrl: 'assets/logos/akkocloud.png',
    logoWide: true,
    recommended: false, badge: null,
    affiliateUrl: 'https://www.akkocloud.com/aff.php?aff=2220'
  },
  {
    id: 'akile', symbol: 'Ai', name: 'AkileCloud', slogan: '大带宽 VPS',
    description: '大带宽与流媒体解锁 VPS 服务',
    color: '#1677ff', scenes: ['vps'],
    logoUrl: 'assets/logos/akile.png',
    recommended: false, badge: null,
    affiliateUrl: 'https://akile.ai/register?aff_code=0e1dc75c-54c5-4767-b3f3-c37909445b92'
  },
  {
    id: 'zlidc', symbol: 'ZL', name: 'ZLIDC', slogan: 'VPS 直连',
    description: 'VPS 直连服务，适合自建海外网络节点',
    color: '#0f766e', scenes: ['vps'],
    logoUrl: 'assets/logos/zlidc.svg',
    logoWide: true,
    recommended: false, badge: null,
    affiliateUrl: 'https://zlidc.net/aff.php?aff=2037'
  },
  {
    id: 'yunyoo', symbol: 'YY', name: '云悠 YUNYOO', slogan: '全球云服务器',
    description: '覆盖香港、日本、美国、英国等地区的云服务器',
    color: '#1677ff', scenes: ['vps'],
    logoUrl: 'assets/logos/yunyoo.png',
    logoWide: true,
    recommended: false, badge: null,
    affiliateUrl: 'https://yunyoo.cc/aff/VTRZSPMZ'
  },
  {
    id: 'bandwagonhost', symbol: 'BW', name: '搬瓦工', slogan: '老牌 VPS',
    description: '老牌 VPS 服务商，适合搭建海外网络节点',
    color: '#d71920', scenes: ['vps'],
    logoUrl: 'assets/logos/bandwagonhost.png',
    logoWide: true,
    recommended: false, badge: null,
    affiliateUrl: 'https://bandwagonhost.com/aff.php?aff=70948'
  },
  {
    id: 'misaka', symbol: 'Mi', name: 'misaka', slogan: 'Cloud Server',
    description: '云服务器与全球网络服务，适合自建海外网络节点',
    color: '#111827', scenes: ['vps'],
    logoUrl: 'assets/logos/misaka.svg',
    logoWide: true,
    recommended: false, badge: null,
    affiliateUrl: 'https://www.misaka.io/services/mc2'
  },
  {
    id: 'cloudsilk', symbol: 'CS', name: 'CloudSilk', slogan: '大陆优化 BGP',
    description: '大陆优化 BGP 云服务器，适合自建海外网络节点',
    color: '#336699', scenes: ['vps'],
    logoUrl: 'assets/logos/cloudsilk.svg',
    logoWide: true,
    recommended: false, badge: null,
    affiliateUrl: 'https://cloudsilk.io/aff.php?aff=928'
  },

  // ============ 住宅节点 ============
  {
    id: 'iproyal', symbol: 'Ip', name: 'IPRoyal', slogan: '8M+ 住宅 IP',
    description: '全球 800 万真实住宅 IP，跨境业务必备',
    color: '#1d1d1f', scenes: ['residential'],
    logoUrl: 'assets/logos/iproyal.svg',
    recommended: true, badge: 'BEST FOR BUSINESS',
    affiliateUrl: 'https://iproyal.cn/?r=zhuzhai'
  },
  {
    id: '1024proxy', symbol: '10', name: '1024Proxy', slogan: '住宅代理',
    description: '全球住宅 IP 代理服务',
    color: '#0a66ff', scenes: ['residential'],
    logoUrl: 'assets/logos/1024proxy.svg',
    recommended: false, badge: null,
    affiliateUrl: 'https://api.1024proxy.com/share/zhuzhai'
  },
  {
    id: 'proxyseller', symbol: 'Ps', name: 'ProxySeller', slogan: '住宅代理',
    description: '支持住宅、ISP、数据中心与移动代理',
    color: '#35be70', scenes: ['residential'],
    logoUrl: 'assets/logos/proxyseller.svg',
    recommended: false, badge: null,
    affiliateUrl: 'https://proxy-seller.com/zh/?partner=X6NLUAJ5DBPH35'
  },
  {
    id: 'lokiproxy', symbol: 'Lp', name: 'LokiProxy', slogan: '住宅代理',
    description: '3500 万+全球住宅 IP，支持 HTTP 与 SOCKS5',
    color: '#1ab394', scenes: ['residential'],
    logoUrl: 'assets/logos/lokiproxy.svg',
    logoWide: true,
    recommended: false, badge: null,
    affiliateUrl: 'https://www.lokiproxy.com/zh-TW/signup?invite=C48A7E'
  },

  // ============ 免费工具 · IP 伪装度 / 纯净度查询 ============
  {
    id: 'whoer', symbol: 'Wh', name: 'Whoer', slogan: 'IP 与 DNS 检测',
    description: '检测 IP、DNS、代理、系统语言和时区匹配',
    color: '#1677ff', scenes: ['ip-check'], isTool: true,
    logoUrl: 'assets/logos/whoer.png',
    affiliateUrl: 'https://whoer.net/'
  },
  {
    id: 'ipinfo', symbol: 'Ii', name: 'IPinfo', slogan: 'ASN 与归属地',
    description: '查询 IP 地理位置、ASN、运营商与连接类型',
    color: '#2563eb', scenes: ['ip-check'], isTool: true,
    logoUrl: 'assets/logos/ipinfo.png',
    affiliateUrl: 'https://ipinfo.io/'
  },
  {
    id: 'ip-api', symbol: 'ia', name: 'ip-api', slogan: 'IP 地理信息',
    description: '快速查看 IP 国家、城市、ISP、ASN 与代理字段',
    color: '#f59e0b', scenes: ['ip-check'], isTool: true,
    logoUrl: 'assets/logos/ip-api.png',
    affiliateUrl: 'https://ip-api.com/'
  },
  {
    id: 'ping0', symbol: 'P0', name: 'ping0.cc', slogan: 'IP 纯净度',
    description: '面向跨境环境的 IP 纯净度与风险检测',
    color: '#0f766e', scenes: ['ip-check'], isTool: true,
    logoUrl: 'assets/logos/ping0.ico',
    affiliateUrl: 'https://ping0.cc/'
  },
  {
    id: 'scamalytics', symbol: 'Sc', name: 'Scamalytics', slogan: 'Fraud Score',
    description: '查看 IP 欺诈分、代理、VPN 与匿名风险',
    color: '#dc2626', scenes: ['ip-check'], isTool: true,
    logoUrl: 'assets/logos/scamalytics.svg',
    affiliateUrl: 'https://scamalytics.com/'
  },
  {
    id: 'ipqualityscore', symbol: 'IQ', name: 'IPQualityScore / IPQS', slogan: 'IP 风险评分',
    description: '检测 Fraud Score、代理、VPN、Tor 与滥用风险',
    color: '#4f46e5', scenes: ['ip-check'], isTool: true,
    logoUrl: 'assets/logos/ipqualityscore.png',
    affiliateUrl: 'https://www.ipqualityscore.com/ip-reputation-check'
  },
  {
    id: 'ip2location', symbol: 'I2', name: 'IP2Location', slogan: 'IP 定位信息',
    description: '查询 IP 归属地、ISP、ASN、用途类型与代理数据',
    color: '#0891b2', scenes: ['ip-check'], isTool: true,
    logoUrl: 'assets/logos/ip2location.png',
    affiliateUrl: 'https://www.ip2location.com/what-is-my-ip'
  },
  {
    id: 'ip2proxy', symbol: 'Px', name: 'IP2Proxy', slogan: '代理识别',
    description: '检测 VPN、代理、Tor、机房与住宅代理类型',
    color: '#7c2d12', scenes: ['ip-check'], isTool: true,
    logoUrl: 'assets/logos/ip2proxy.png',
    affiliateUrl: 'https://www.ip2location.com/database/ip2proxy'
  },
  {
    id: 'ippure', symbol: 'Ip', name: 'IPPure', slogan: '一站式 IP 纯净度',
    description: '聚合 IP 定位、风险、指纹与 VPN 泄漏检测',
    color: '#16a34a', scenes: ['ip-check'], isTool: true,
    logoUrl: 'assets/logos/ippure.ico',
    affiliateUrl: 'https://ippure.com/'
  },

  // ============ 指纹浏览器 ============
  {
    id: 'adspower', symbol: 'Ad', name: 'AdsPower', slogan: '多账号管理',
    description: '业界标准的指纹浏览器，多账号防关联',
    color: '#1d1d1f', scenes: ['fingerprint'],
    logoUrl: 'assets/logos/adspower.png',
    recommended: true, badge: 'INDUSTRY STANDARD',
    affiliateUrl: 'https://www.adspower.com/share/UIhMfn'
  },
  {
    id: 'superbrowser', symbol: '紫', name: '紫鸟浏览器', slogan: 'SuperBrowser',
    description: '跨境电商账号安全管理系统',
    color: '#1596ff', scenes: ['fingerprint'], isTool: true,
    logoUrl: 'assets/logos/superbrowser.png',
    affiliateUrl: 'https://www.superbrowser.com/'
  },

  // ============ 美区 Apple ID & 其他国家 Apple ID（独立第三方网站）============
  {
    id: 'reegifts', symbol: 'Re', name: '购买网站一', slogan: '礼品卡 & Apple ID',
    description: '独立第三方礼品卡与 Apple ID 网站，购买及售后请联系该站客服',
    color: '#943e2e', scenes: ['appleid'],
    customLogo: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9h14l1 11H4L5 9Z" fill="#fff3df"/><path d="M8.5 10V7a3.5 3.5 0 0 1 7 0v3" stroke="#ffd79b"/><path d="M10 15h4" stroke="#943e2e"/></svg>',
    recommended: false, badge: null,
    affiliateUrl: 'https://www.reegifts.com/'
  },
  {
    id: 'waiquid', symbol: '外', name: '购买网站二', slogan: '美区 Apple ID',
    description: '提供美区及其他地区的 Apple ID，购买及售后请联系该站客服',
    color: '#205d65', scenes: ['appleid'],
    customLogo: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5" stroke="#effff8"/><ellipse cx="12" cy="12" rx="3.8" ry="8.5" stroke="#a3e7cf"/><path d="M4 9h16M4 15h16" stroke="#effff8"/></svg>',
    recommended: false, badge: null,
    affiliateUrl: 'https://waiquid.com/'
  },
  {
    id: 'guowaiid', symbol: '国', name: '购买网站三', slogan: '美区 Apple ID',
    description: '提供美区及其他地区的 Apple ID，购买及售后请联系该站客服',
    color: '#564480', scenes: ['appleid'],
    customLogo: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m11 13-7 7M5.5 18.5l2 2m1-5 2 2" stroke="#f5de9c" stroke-width="3"/><circle cx="15.5" cy="8.5" r="5.5" stroke="#fff3d7" stroke-width="2.8"/><circle cx="17" cy="7" r="1.1" fill="#fff3d7"/></svg>',
    recommended: false, badge: null,
    affiliateUrl: 'https://www.guowaiid.com/'
  },

  // ============ 免费工具 · vpn客户端汇总 ============
  {
    id: 'nekobox', symbol: 'Nk', name: 'NekoBox', slogan: 'Android 客户端',
    description: 'Android 代理工具，支持 sing-box 等核心',
    color: '#7c3aed', scenes: ['vpn-tools'], isTool: true,
    logoUrl: 'assets/logos/nekobox.png',
    customLogo: '<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9L7 4l4 3 4-3 2 5v6a6 6 0 01-12 0V9z" fill="white" opacity="0.95"/><path d="M9 13h.01M15 13h.01" stroke="#7c3aed"/><path d="M10 16c1.2 1 2.8 1 4 0" stroke="#7c3aed"/></svg>',
    affiliateUrl: 'https://github.com/MatsuriDayo/NekoBoxForAndroid/releases'
  },
  {
    id: 'v2rayng', symbol: 'Vg', name: 'v2rayNG', slogan: 'Android 客户端',
    description: 'Android V2Ray / Xray 客户端下载',
    color: '#2563eb', scenes: ['vpn-tools'], isTool: true,
    logoUrl: 'assets/logos/v2rayng.png',
    customLogo: '<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7l7 12 7-12"/><path d="M8 4h8"/><circle cx="8" cy="4" r="1.4" fill="white"/><circle cx="16" cy="4" r="1.4" fill="white"/></svg>',
    affiliateUrl: 'https://github.com/2dust/v2rayNG/releases'
  },
  {
    id: 'v2rayn', symbol: 'Vn', name: 'v2rayN', slogan: '桌面客户端',
    description: 'Windows / macOS / Linux 代理客户端下载',
    color: '#0f766e', scenes: ['vpn-tools'], isTool: true,
    logoUrl: 'assets/logos/v2rayn.ico',
    customLogo: '<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="13" rx="2"/><path d="M7 9l5 6 5-6"/><path d="M9 21h6"/></svg>',
    affiliateUrl: 'https://github.com/2dust/v2rayN/releases'
  },
  {
    id: 'clash-verge', symbol: 'CV', name: 'Clash Verge', slogan: '桌面 GUI',
    description: 'Clash Verge Rev 多平台客户端下载',
    color: '#111827', scenes: ['vpn-tools'], isTool: true,
    logoUrl: 'assets/logos/clash-verge.png',
    customLogo: '<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 5a7 7 0 10.5 9"/><path d="M12 7l3 5 3-5"/><path d="M7 17h10"/></svg>',
    affiliateUrl: 'https://github.com/clash-verge-rev/clash-verge-rev/releases'
  },
  {
    id: 'clash-meta', symbol: 'CM', name: 'Clash Meta', slogan: 'Mihomo 内核',
    description: 'Clash Meta / Mihomo 核心发布下载',
    color: '#1f4f9f', scenes: ['vpn-tools'], isTool: true,
    logoUrl: 'assets/logos/clash-meta.png',
    affiliateUrl: 'https://github.com/MetaCubeX/ClashMetaForAndroid/releases/tag/v2.11.27'
  },
  {
    id: 'clashmi', symbol: 'Mi', name: 'ClashMi', slogan: 'Mihomo for iOS',
    description: 'Clash Mihomo iOS / Android 客户端',
    color: '#111827', scenes: ['vpn-tools'], isTool: true,
    logoUrl: 'assets/logos/clashmi.png',
    affiliateUrl: 'https://clashmi.app/'
  },
  {
    id: 'flclash', symbol: 'Fl', name: 'FlClash', slogan: '多平台客户端',
    description: 'Flutter 版 Clash Meta 客户端下载',
    color: '#f97316', scenes: ['vpn-tools'], isTool: true,
    logoUrl: 'assets/logos/flclash.png',
    customLogo: '<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 3L6 13h5l-1 8 8-12h-5l1-6z" fill="white"/><path d="M11 13h4" stroke="#f97316"/></svg>',
    affiliateUrl: 'https://github.com/chen08209/FlClash/releases'
  },
  {
    id: 'clash-party', symbol: 'Cp', name: 'Clash Party', slogan: 'Mihomo GUI',
    description: 'Clash Party 多平台客户端下载',
    color: '#ec4899', scenes: ['vpn-tools'], isTool: true,
    logoUrl: 'assets/logos/clash-party.png',
    customLogo: '<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19l5-14 9 9-14 5z" fill="white"/><path d="M13 6l5-2M17 10l3 1M10 15l-2-2"/><path d="M9 11l4 4" stroke="#ec4899"/></svg>',
    affiliateUrl: 'https://github.com/mihomo-party-org/clash-party/releases'
  },

  // ============ 免费工具 · 搜索 & 浏览器 ============
  {
    id: 'google', symbol: 'G', name: 'Google', slogan: '搜索引擎',
    description: '全球最大搜索引擎',
    color: '#4285f4', iconSlug: 'google',
    logoUrl: 'assets/logos/google.png',
    scenes: ['search-browser'], isTool: true,
    affiliateUrl: 'https://www.google.com'
  },
  {
    id: 'chrome', symbol: 'C', name: 'Chrome谷歌浏览器', slogan: '浏览器',
    description: '主流浏览器下载入口',
    color: '#ea4335', iconSlug: 'googlechrome',
    logoUrl: 'assets/logos/chrome.png',
    scenes: ['search-browser'], isTool: true,
    affiliateUrl: 'https://www.google.com/chrome/'
  },

  // ============ 免费工具 · 跨境邮箱 ============
  {
    id: 'gmail', symbol: 'M', name: 'Gmail', slogan: '注册海外账号',
    description: '谷歌邮箱，跨境业务必备',
    color: '#ea4335', iconSlug: 'gmail',
    logoUrl: 'assets/logos/gmail.svg',
    scenes: ['mail'], isTool: true,
    affiliateUrl: 'https://mail.google.com'
  },
  {
    id: 'outlook', symbol: 'O', name: 'Outlook', slogan: '微软邮箱',
    description: '跨境注册账户必备邮箱',
    color: '#0078d4', iconSlug: 'microsoftoutlook',
    logoUrl: 'assets/logos/outlook.png',
    scenes: ['mail'], isTool: true,
    affiliateUrl: 'https://outlook.com'
  },

  // ============ 免费工具 · 跨境收款 ============
  {
    id: 'payoneer', symbol: 'Py', name: '派安盈', slogan: 'Payoneer',
    description: '跨境电商与自由职业收款',
    color: '#ff4800',
    logoUrl: 'assets/logos/payoneer.svg',
    scenes: ['payment'], isTool: true,
    affiliateUrl: 'https://www.payoneer.com/'
  },
  {
    id: 'western-union', symbol: 'WU', name: '西联支付', slogan: 'Western Union',
    description: '国际汇款与收款服务',
    color: '#111827',
    logoUrl: 'assets/logos/western-union.svg',
    scenes: ['payment'], isTool: true,
    affiliateUrl: 'https://www.westernunion.com/'
  },
  {
    id: 'paypal', symbol: 'Pp', name: 'PayPal', slogan: '在线支付',
    description: '全球在线支付与跨境收款',
    color: '#003087',
    logoUrl: 'assets/logos/paypal.svg',
    scenes: ['payment'], isTool: true,
    affiliateUrl: 'https://www.paypal.com/'
  },
  {
    id: 'stripe', symbol: 'St', name: 'Stripe', slogan: '独立站收款',
    description: '独立站信用卡与订阅收款',
    color: '#635bff',
    logoUrl: 'assets/logos/stripe.svg',
    scenes: ['payment'], isTool: true,
    affiliateUrl: 'https://stripe.com/'
  },
  {
    id: 'xtransfer', symbol: 'XT', name: 'XTransfer', slogan: '外贸收款',
    description: 'B2B 外贸跨境收付款平台',
    color: '#f56a00',
    logoUrl: 'assets/logos/xtransfer.svg',
    scenes: ['payment'], isTool: true,
    affiliateUrl: 'https://www.xtransfer.com/global'
  },
  {
    id: 'wise', symbol: 'Wi', name: 'Wise', slogan: '多币种账户',
    description: '全球转账与多币种收付款',
    color: '#00b9ff',
    logoUrl: 'assets/logos/wise.svg',
    scenes: ['payment'], isTool: true,
    affiliateUrl: 'https://wise.com/'
  },

  // ============ 免费工具 · 跨境电商平台 ============
  {
    id: 'shein', symbol: 'S', name: 'SHEIN', slogan: '快时尚平台',
    description: '全球快时尚跨境电商平台',
    color: '#000000',
    logoUrl: 'assets/logos/shein.png',
    scenes: ['ecommerce'], isTool: true,
    affiliateUrl: 'https://www.shein.com/'
  },
  {
    id: 'temu', symbol: 'T', name: 'Temu', slogan: '跨境商城',
    description: '全球低价跨境购物平台',
    color: '#fb7701',
    logoUrl: 'assets/logos/temu.png',
    scenes: ['ecommerce'], isTool: true,
    affiliateUrl: 'https://www.temu.com/'
  },
  {
    id: 'amazon', symbol: 'A', name: 'Amazon', slogan: '电商平台',
    description: '全球电商与卖家平台',
    color: '#ff9900',
    logoUrl: 'assets/logos/amazon.png',
    scenes: ['ecommerce'], isTool: true,
    affiliateUrl: 'https://www.amazon.com/'
  },
  {
    id: 'alibaba', symbol: '阿', name: '阿里国际站', slogan: 'Alibaba.com',
    description: 'B2B 跨境批发与外贸平台',
    color: '#ff6a00',
    logoUrl: 'assets/logos/alibaba.png',
    scenes: ['ecommerce'], isTool: true,
    affiliateUrl: 'https://www.alibaba.com/'
  },
  {
    id: 'ebay', symbol: 'e', name: 'eBay', slogan: '跨境电商',
    description: '全球线上拍卖与零售平台',
    color: '#e53238',
    logoUrl: 'assets/logos/ebay.svg',
    scenes: ['ecommerce'], isTool: true,
    affiliateUrl: 'https://www.ebay.com/'
  },
  {
    id: 'etsy', symbol: 'Et', name: 'Etsy', slogan: '创意电商',
    description: '手工艺品与创意商品跨境平台',
    color: '#f1641e', iconSlug: 'etsy',
    scenes: ['ecommerce'], isTool: true,
    affiliateUrl: 'https://www.etsy.com/'
  },
  {
    id: 'shopee', symbol: 'S', name: 'Shopee', slogan: '东南亚电商',
    description: '东南亚主流跨境电商平台',
    color: '#ee4d2d',
    logoUrl: 'assets/logos/shopee.svg',
    scenes: ['ecommerce'], isTool: true,
    affiliateUrl: 'https://shopee.com/'
  },
  {
    id: 'lazada', symbol: 'L', name: 'Lazada', slogan: '东南亚电商',
    description: '阿里系东南亚电商平台',
    color: '#1a1f71',
    logoUrl: 'assets/logos/lazada.png',
    scenes: ['ecommerce'], isTool: true,
    affiliateUrl: 'https://www.lazada.com.ph/'
  },
  {
    id: 'mercado-libre', symbol: 'ML', name: 'Mercado Libre', slogan: '拉美电商',
    description: '拉美领先的电商与支付平台',
    color: '#ffe600',
    logoUrl: 'assets/logos/mercado-libre.png',
    scenes: ['ecommerce'], isTool: true,
    affiliateUrl: 'https://www.mercadolibre.com/'
  },
  {
    id: 'falabella', symbol: 'F', name: 'Falabella', slogan: '拉美电商',
    description: '安第斯地区主流零售与电商平台',
    color: '#007a33',
    logoUrl: 'assets/logos/falabella.png',
    scenes: ['ecommerce'], isTool: true,
    affiliateUrl: 'https://www.falabella.com/'
  },
  {
    id: 'tiktokshop', symbol: 'Ts', name: 'TikTok Shop', slogan: '内容电商',
    description: '内容电商与直播带货平台',
    color: '#000000',
    logoUrl: 'assets/logos/tiktokshop.svg',
    scenes: ['ecommerce'], isTool: true,
    affiliateUrl: 'https://shop.tiktok.com/'
  },
  {
    id: 'aliexpress', symbol: 'Ae', name: 'AliExpress', slogan: '速卖通',
    description: '阿里旗下跨境零售平台',
    color: '#ff4747',
    logoUrl: 'assets/logos/aliexpress.svg',
    scenes: ['ecommerce'], isTool: true,
    affiliateUrl: 'https://www.aliexpress.com/'
  },

  // ============ 免费工具 · 海外社媒 ============
  {
    id: 'tiktok', symbol: 'T', name: 'TikTok', slogan: '短视频平台',
    description: '海外短视频平台，长期运营建议直接用 iPhone',
    color: '#000000', iconSlug: 'tiktok',
    logoUrl: 'assets/logos/tiktok.svg',
    scenes: ['social'], isTool: true,
    affiliateUrl: 'https://www.tiktok.com'
  },
  {
    id: 'instagram', symbol: 'Ig', name: 'Instagram', slogan: '图文社交',
    description: '图文社交主战场',
    color: '#e1306c', iconSlug: 'instagram',
    logoUrl: 'assets/logos/instagram.png',
    scenes: ['social'], isTool: true,
    affiliateUrl: 'https://www.instagram.com'
  },
  {
    id: 'facebook', symbol: 'Fb', name: 'Facebook', slogan: '广告投放',
    description: '广告投放与社交平台',
    color: '#1877f2', iconSlug: 'facebook',
    logoUrl: 'assets/logos/facebook.svg',
    scenes: ['social'], isTool: true,
    affiliateUrl: 'https://www.facebook.com'
  },
  {
    id: 'whatsapp', symbol: 'Wa', name: 'WhatsApp', slogan: '即时通讯',
    description: '海外客户沟通常用通讯工具',
    color: '#25d366', iconSlug: 'whatsapp',
    logoUrl: 'assets/logos/whatsapp.svg',
    scenes: ['social'], isTool: true,
    affiliateUrl: 'https://www.whatsapp.com/'
  },
  {
    id: 'youtube', symbol: 'Yt', name: 'YouTube', slogan: '视频平台',
    description: '视频内容平台',
    color: '#ff0000', iconSlug: 'youtube',
    logoUrl: 'assets/logos/youtube.svg',
    scenes: ['social'], isTool: true,
    affiliateUrl: 'https://www.youtube.com'
  },
  {
    id: 'linkedin', symbol: 'Li', name: 'LinkedIn', slogan: '职场社交',
    description: '职场社交与 B2B 拓展',
    color: '#0a66c2', iconSlug: 'linkedin',
    logoUrl: 'assets/logos/linkedin.png',
    scenes: ['social'], isTool: true,
    affiliateUrl: 'https://www.linkedin.com'
  },
  {
    id: 'x', symbol: 'X', name: 'X', slogan: 'Twitter',
    description: '原 Twitter，实时舆情广场',
    color: '#000000', iconSlug: 'x',
    logoUrl: 'assets/logos/x.png',
    scenes: ['social'], isTool: true,
    affiliateUrl: 'https://x.com'
  },

  // ============ 免费工具 · AI 工具 ============
  {
    id: 'chatgpt', symbol: 'C', name: 'ChatGPT', slogan: '通用对话 & 出图',
    description: 'OpenAI 对话写作助手，支持图像生成',
    color: '#10a37f', iconSlug: 'openai',
    logoUrl: 'assets/logos/chatgpt.png',
    scenes: ['ai'], isTool: true,
    affiliateUrl: 'https://chat.openai.com'
  },
  {
    id: 'elevenlabs', symbol: 'El', name: 'ElevenLabs', slogan: 'AI 语音合成',
    description: 'ai外语配音，ai声音克隆',
    color: '#1d1d1f', iconSlug: 'elevenlabs',
    logoUrl: 'assets/logos/elevenlabs.png',
    scenes: ['ai'], isTool: true,
    affiliateUrl: 'https://try.elevenlabs.io/x4mk50twfpyl'
  },
  {
    id: 'gemini', symbol: 'G', name: 'Gemini', slogan: '多模态 & 出图',
    description: 'Google AI，支持对话、图像生成与编辑',
    color: '#4285f4', iconSlug: 'googlegemini',
    logoUrl: 'assets/logos/gemini.svg',
    scenes: ['ai'], isTool: true,
    affiliateUrl: 'https://gemini.google.com'
  },
  {
    id: 'claude', symbol: 'C', name: 'Claude', slogan: '长文本与编码',
    description: 'Anthropic 出品，擅长长文本与代码',
    color: '#cc785c', iconSlug: 'anthropic',
    logoUrl: 'assets/logos/claude.png',
    scenes: ['ai'], isTool: true,
    affiliateUrl: 'https://claude.ai'
  },
  {
    id: 'suno', symbol: 'S', name: 'Suno AI 音乐', slogan: 'AI 音乐生成',
    description: '输入歌词或描述曲风，生成歌曲或纯音乐',
    color: '#1d1d1f',
    logoUrl: 'assets/logos/suno.png',
    scenes: ['ai'], isTool: true,
    affiliateUrl: 'https://suno.com/'
  },
  {
    id: 'hermes-agent', symbol: 'H', name: 'Hermes Agent', slogan: 'AI Agent',
    description: '开源自托管 AI Agent，支持持久记忆',
    color: '#111827',
    logoUrl: 'assets/logos/hermes-agent.png',
    scenes: ['ai'], isTool: true,
    affiliateUrl: 'https://hermes-agent.org/'
  },
  {
    id: 'jimeng', symbol: '即', name: '即梦', slogan: 'AI 视频生成',
    description: '字节出品，AI 图像与视频创作',
    color: '#1d1d1f',
    logoUrl: 'assets/logos/jimeng.png',
    scenes: ['ai'], isTool: true,
    affiliateUrl: 'https://jimeng.jianying.com'
  },
  {
    id: 'heygen', symbol: 'Hg', name: 'HeyGen', slogan: 'AI 数字人',
    description: 'AI 数字人视频生成与翻译',
    color: '#1d1d1f',
    logoUrl: 'assets/logos/heygen.png',
    scenes: ['ai'], isTool: true,
    affiliateUrl: 'https://www.heygen.com'
  },

  // ============ 免费工具 · 跨境视频剪辑 ============
  {
    id: 'capcut', symbol: 'Cc', name: 'CapCut', slogan: '视频剪辑',
    description: '跨境短视频剪辑与模板工具',
    color: '#000000',
    logoUrl: 'assets/logos/capcut.png',
    scenes: ['video-editing'], isTool: true,
    affiliateUrl: 'https://www.capcut.com/'
  },

  // ============ 油管调研工具 ============
  {
    id: 'vidiq', symbol: 'IQ', name: 'vidIQ',
    description: 'YouTube 频道分析工具，支持关键词调研和竞品对比',
    color: '#139dff', scenes: ['youtube-research'],
    logoUrl: 'assets/logos/vidiq.svg', logoWide: true, logoBg: '#171b24',
    affiliateUrl: 'https://vidiq.com/'
  },

  // ============ 免费工具 · 安卓手机跨境APP应用商店 ============
  {
    id: 'apkpure', symbol: 'Ap', name: 'APKPure', slogan: '安卓应用商店',
    description: '海外 Android 应用 APK / XAPK 下载入口',
    color: '#24cd77',
    logoUrl: 'assets/logos/apkpure.png',
    scenes: ['android-app-store'], isTool: true,
    affiliateUrl: 'https://apkpure.com/'
  },

  // ============ 第三方打赏页 ============
  {
    id: 'ko-fi', symbol: 'Kf', name: 'Ko-fi', slogan: '创作者打赏',
    description: '创建个人打赏页，接受粉丝打赏或会员订阅',
    color: '#326b9a', logoUrl: 'assets/logos/ko-fi.png',
    scenes: ['creator-tips'], isTool: true,
    affiliateUrl: 'https://ko-fi.com/'
  },
  {
    id: 'buy-me-a-coffee', symbol: 'Bc', name: 'Buy Me a Coffee', slogan: '咖啡打赏',
    description: '让粉丝用「请喝咖啡」的方式打赏并留言',
    color: '#594611', logoUrl: 'assets/logos/buy-me-a-coffee.png',
    scenes: ['creator-tips'], isTool: true,
    affiliateUrl: 'https://buymeacoffee.com/'
  }
].map(product => englishHome ? { ...product, ...englishHome.products[product.id] } : product);

/* ========== 分组定义 ========== */
const GROUPS = [
  {
    id: 'ai',
    title: 'AI 工具',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a4 4 0 014 4v1.5a4 4 0 01-4 4 4 4 0 01-4-4V6a4 4 0 014-4z"/><path d="M5 12.5a4 4 0 014-4 4 4 0 014 4v1.5a4 4 0 01-4 4 4 4 0 01-4-4z"/><path d="M11 18a4 4 0 014-4 4 4 0 014 4v1.5"/><circle cx="12" cy="12" r="1"/></svg>'
  },
  {
    id: 'airport',
    title: 'VPN机场',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>'
  },
  {
    id: 'vps',
    title: 'VPN自建专线',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="6" rx="1"/><rect x="2" y="15" width="20" height="6" rx="1"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>'
  },
  {
    id: 'vpn-tools',
    title: 'vpn客户端汇总',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 13l3 3 7-8"/><path d="M8 21h8"/></svg>'
  },
  {
    id: 'appleid',
    title: '美区 Apple ID & 其他国家 Apple ID',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 5L19 19a2 2 0 01-2 2H7a2 2 0 01-2-2V5a2 2 0 012-2h10a2 2 0 012 2z"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>'
  },
  {
    id: 'android-app-store',
    title: '安卓手机跨境APP应用商店',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6"/><path d="M9 17h6"/><path d="M9 11l2 2 4-4"/></svg>'
  },
  {
    id: 'creator-tips',
    title: '第三方打赏页',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h14v5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6zM17 9h2a3 3 0 0 1 0 6h-2M2 22h18M6 3v2m4-2v2m4-2v2"/></svg>'
  },
  {
    id: 'residential',
    title: '住宅 IP 节点',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>'
  },
  {
    id: 'social',
    title: '跨境社媒',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>'
  },
  {
    id: 'mail',
    title: '跨境邮箱',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>'
  },
  {
    id: 'search-browser',
    title: '搜索引擎&浏览器',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16" y2="16"/><path d="M3 11h16"/><path d="M11 4a12 12 0 010 14"/></svg>'
  },
  {
    id: 'ip-check',
    title: 'IP 伪装度 / 纯净度查询',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a13 13 0 010 18"/><path d="M12 3a13 13 0 000 18"/><path d="M8.5 12l2 2 5-5"/></svg>'
  },
  {
    id: 'fingerprint',
    title: '指纹浏览器',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 11c0 3.5-1 6.5-3 9"/><path d="M14 13.5c-.5 4-2 6-3 7.5"/><path d="M9.5 14c0 2-1 3.5-1.5 4"/><path d="M17 8a5 5 0 00-10 0v6"/><path d="M19 11.5c0-2-.5-4-1.5-5.5"/><path d="M5 11c0-1 0-2 .5-3"/></svg>'
  },
  {
    id: 'video-editing',
    title: '跨境视频剪辑',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9l5 3-5 3V9z"/><path d="M7 3v4"/><path d="M17 3v4"/><path d="M7 17v4"/><path d="M17 17v4"/></svg>'
  },
  {
    id: 'youtube-research',
    title: '油管调研工具',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18M7 16l5-6 4 3 5-7"/></svg>'
  },
  {
    id: 'ecommerce',
    title: '跨境电商平台',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2l1.5 4h9L18 2"/><path d="M3 6h18l-2 14H5L3 6z"/><path d="M9 10a3 3 0 006 0"/></svg>'
  },
  {
    id: 'payment',
    title: '跨境收款',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/><path d="M7 15h4"/><path d="M17 15h1"/></svg>'
  }
];

/* ========== Render Card ========== */
function renderCard(p) {
  const cls = ['card'];
  if (p.isTool) cls.push('tool');
  const fallbackAttrs = `data-fallback-symbol="${p.symbol}" data-fallback-color="${p.color || '#1d1d1f'}"`;

  let symbolHtml;
  if (p.logoUrl) {
    const logoStyle = p.logoBg ? ` style="background:${p.logoBg};border-color:${p.logoBg}"` : '';
    const logoClass = p.logoWide ? 'card-symbol official-logo wide-logo' : 'card-symbol official-logo';
    symbolHtml = `
      <div class="${logoClass}"${logoStyle}>
        <img src="${englishHome ? '/' : ''}${p.logoUrl}"
             alt="${p.name}"
             ${fallbackAttrs}
             referrerpolicy="no-referrer" />
      </div>
    `;
  } else if (p.customLogo) {
    // 自定义 SVG logo（在品牌色背景上显示白色图形）
    symbolHtml = `<div class="card-symbol custom-logo" style="background:${p.color};border-color:${p.color}">${p.customLogo}</div>`;
  } else if (p.iconSlug) {
    const colorParam = (p.color || '#1d1d1f').replace('#', '');
    symbolHtml = `
      <div class="card-symbol has-img">
        <img src="https://cdn.simpleicons.org/${p.iconSlug}/${colorParam}"
             alt="${p.name}"
             ${fallbackAttrs} />
      </div>
    `;
  } else {
    const style = p.color
      ? `style="background:${p.color};border-color:${p.color};color:white"`
      : '';
    symbolHtml = `<div class="card-symbol" data-len="${p.symbol.length}" ${style}>${p.symbol}</div>`;
  }

  return `
    <a class="${cls.join(' ')}" href="${p.affiliateUrl}" target="_blank" rel="noopener noreferrer" data-id="${p.id}" data-url="${p.affiliateUrl}" data-tool="${!!p.isTool}">
      ${symbolHtml}
      <div class="card-text">
        <h3 class="card-name">${p.name}</h3>
        <p class="card-slogan">${p.description || p.slogan}</p>
      </div>
    </a>
  `;
}

function replaceLogoWithFallback(img) {
  if (!img || img.dataset.fallbackApplied === 'true') return;
  img.dataset.fallbackApplied = 'true';

  const symbol = img.dataset.fallbackSymbol || '?';
  const color = img.dataset.fallbackColor || '#1d1d1f';
  const fallback = document.createElement('span');
  fallback.className = 'logo-fallback';
  fallback.dataset.len = String(symbol.length);
  fallback.textContent = symbol;
  fallback.style.color = color;
  img.replaceWith(fallback);
}

function ensureLogoFallbacks() {
  document.querySelectorAll('.card-symbol img').forEach(img => {
    if (!img.complete || img.naturalWidth === 0) {
      replaceLogoWithFallback(img);
    }
  });
}

/* ========== Render Groups ========== */
const groupsEl = document.getElementById('productGroups');
groupsEl.addEventListener('error', event => {
  if (event.target instanceof HTMLImageElement && event.target.matches('.card-symbol img')) {
    replaceLogoWithFallback(event.target);
  }
}, true);

function renderGroups() {
  groupsEl.innerHTML = GROUPS.map(g => {
    const items = PRODUCTS.filter(p => p.scenes.includes(g.id));
    if (items.length === 0) return '';

    return `
      <div class="product-group reveal" id="${g.id}">
        <div class="group-header">
          <span class="group-icon">${g.icon}</span>
          <span class="group-title">${englishHome ? englishHome.groups[g.id] : g.title}</span>
        </div>
        ${g.notice || ''}
        <div class="products">
          ${items.map(renderCard).join('')}
        </div>
      </div>
    `;
  }).join('');

  // 绑定卡片点击
  groupsEl.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', (event) => {
      event.preventDefault();
      const isTool = card.dataset.tool === 'true';
      handleClick(card.dataset.id, card.dataset.url, isTool);
    });
  });

  // 重新触发 reveal 动画观察
  groupsEl.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

/* ========== 跳转处理 ========== */
function handleClick(id, url, isTool) {
  const item = PRODUCTS.find(p => p.id === id);
  const message = englishHome ? `Opening ${item?.name}…` : (isTool ? `跳转至 ${item?.name}...` : `即将跳转至 ${item?.name}...`);
  showToast(message);

  if (window.gtag) {
    gtag('event', isTool ? 'tool_click' : 'affiliate_click', { id });
  }
  console.log('[Click]', { id, url, isTool, time: new Date().toISOString() });

  setTimeout(() => {
    const w = window.open(url, '_blank', 'noopener,noreferrer');
    if (w) w.opener = null;
  }, 400);
}

/* ========== Toast ========== */
const toast = document.getElementById('toast');
const toastText = document.getElementById('toastText');
let toastTimer;

function showToast(msg) {
  toastText.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
}

/* ========== Site Search ========== */
const searchInput = document.getElementById('searchInput');
const searchKbd = document.getElementById('searchKbd');

// 平台适配 ⌘K / Ctrl+K
const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
if (!isMac && searchKbd) searchKbd.textContent = 'Ctrl K';

function applySearch(q) {
  const query = q.trim().toLowerCase();
  const groups = document.querySelectorAll('.product-group');

  groups.forEach(group => {
    const cards = group.querySelectorAll('.card');
    let visibleInGroup = 0;

    cards.forEach(card => {
      if (!query) {
        card.style.display = '';
        visibleInGroup++;
        return;
      }
      const name = card.querySelector('.card-name')?.textContent.toLowerCase() || '';
      const slogan = card.querySelector('.card-slogan')?.textContent.toLowerCase() || '';
      const match = name.includes(query) || slogan.includes(query);
      card.style.display = match ? '' : 'none';
      if (match) visibleInGroup++;
    });

    // 整组无匹配时隐藏整组（含标题）
    group.style.display = visibleInGroup === 0 ? 'none' : '';
  });
}

if (searchInput) {
  searchInput.addEventListener('input', e => applySearch(e.target.value));

  // Esc 清空
  searchInput.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      searchInput.value = '';
      applySearch('');
      searchInput.blur();
    }
  });

  // ⌘K / Ctrl+K 聚焦
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      searchInput.focus();
      searchInput.select();
    }
  });
}

/* ========== Nav Scroll ========== */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 8);
});

/* ========== Reveal on Scroll ========== */
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

/* ========== Console Easter Egg ========== */
console.log(
  englishHome ? '%cCross-Border Resource Hub' : '%c跨境资源站',
  'font: 800 38px -apple-system, PingFang SC, sans-serif; color:#0071e3; letter-spacing:-2px;'
);
console.log(englishHome ? '%c// yiwuhire.com · Tools for cross-border work' : '%c// yiwuhire.com · 跨境工作一站备齐', 'font:14px JetBrains Mono, monospace; color:#6e6e73;');

/* ========== Init ========== */
renderGroups();
const initialSearchQuery = new URLSearchParams(window.location.search).get('q');
if (searchInput && initialSearchQuery) {
  searchInput.value = initialSearchQuery;
  applySearch(initialSearchQuery);
}
window.addEventListener('load', () => setTimeout(ensureLogoFallbacks, 800));
setTimeout(ensureLogoFallbacks, 3000);
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
