// ============================================================
//  icons.js —— 单色线性 SVG 图标集（替代全部 emoji）
//
//  设计原则（去"嘉豪"、去 AI 味）：
//    · 纯 stroke，不填充，线宽统一 1.5
//    · currentColor 取色，不写死颜色 → 跟着 CSS 变量走
//    · 24×24 网格，视觉重量一致
//    · 没有任何彩色、阴影、渐变
// ============================================================

const svg = (body, extra = '') =>
  `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${body}</svg>`;

export const ICONS = {
  // 00 档案首页 —— 文件夹
  folder: svg('<path d="M3 7.5A1.5 1.5 0 0 1 4.5 6h4l2 2.5h7A1.5 1.5 0 0 1 19 10v7.5A1.5 1.5 0 0 1 17.5 19h-13A1.5 1.5 0 0 1 3 17.5z"/>'),

  // 01 登记 —— 日历
  calendar: svg('<rect x="3.5" y="5.5" width="17" height="14.5" rx="1.5"/><path d="M3.5 10h17M8 3.5v4M16 3.5v4"/>'),

  // 02 信号 —— 信号塔
  signal: svg('<path d="M12 20v-6"/><path d="M9 20h6"/><path d="M12 14a3 3 0 0 0 0-6"/><path d="M12 5.5a8.5 8.5 0 0 0 0 17" opacity="0"/><path d="M6.8 7.8a7.3 7.3 0 0 0 0 10.4M17.2 7.8a7.3 7.3 0 0 1 0 10.4"/><path d="M9.2 10.2a3.8 3.8 0 0 0 0 5.6M14.8 10.2a3.8 3.8 0 0 1 0 5.6"/><circle cx="12" cy="13" r="1.2"/>'),

  // 03 内部邮箱 —— 信封
  mail: svg('<rect x="3" y="6" width="18" height="12.5" rx="1.5"/><path d="m3.5 7 8.5 6 8.5-6"/>'),

  // 04 终端管道 —— 终端提示符
  terminal: svg('<rect x="3" y="4.5" width="18" height="15" rx="1.5"/><path d="m7 10 2.5 2.5L7 15M12.5 15.5h4.5"/>'),

  // 05 密钥本 —— 钥匙
  key: svg('<circle cx="8" cy="8" r="3.5"/><path d="m10.6 10.6 8.4 8.4M16.5 16.5l-2 2M19 14l-2 2"/>'),

  // 06 笑魇档案 —— 人脸（简洁，不是表情包）
  face: svg('<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14.5c1 1.2 2.2 1.8 3.5 1.8s2.5-.6 3.5-1.8"/><path d="M9 9.5h.01M15 9.5h.01" stroke-width="2"/>'),

  // 07 机密档案 —— 档案柜
  archive: svg('<rect x="4" y="4" width="16" height="16" rx="1.5"/><path d="M4 10h16M4 15h16M10 7h4M10 12.5h4M10 17.5h4"/>'),

  // 工具台 —— 扳手
  toolbox: svg('<path d="M14.5 5.5a4 4 0 0 1-5 5L5 15v3.5h3.5l4.5-4.5a4 4 0 0 0 5-5z"/><path d="m13 9 2-2"/>'),

  // 08 LEVEL A —— 门
  door: svg('<path d="M6 20V4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V20"/><path d="M3.5 20h17"/><circle cx="14.8" cy="12" r="1"/>'),

  // 状态用：锁
  lock: svg('<rect x="4.5" y="10" width="15" height="10" rx="1.5"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10"/>'),

  // 状态用：勾（线性描边，不用字符符号）
  check: svg('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),

  // 状态用：叉
  cross: svg('<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>'),

  // 状态用：警告三角
  warn: svg('<path d="M12 4.5 21 19.5H3z"/><path d="M12 10v4M12 16.5h.01" stroke-width="1.8"/>'),

  // 状态用：信息
  info: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01" stroke-width="1.8"/>'),

  // 状态用：信号中断
  offline: svg('<path d="M3 3l18 18"/><path d="M6.8 7.8a7.3 7.3 0 0 0 0 10.4M17.2 7.8a7.3 7.3 0 0 1 0 10.4"/><circle cx="12" cy="13" r="1.2"/>'),
};

// 便捷函数：拿到就返回字符串，拿不到返回空串（绝不回退到 emoji）
export function icon(name) {
  return ICONS[name] || '';
}
