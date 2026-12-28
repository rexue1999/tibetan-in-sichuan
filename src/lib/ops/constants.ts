/**
 * Internal Operations Desk (/ops) — shared constants, labels and permissions.
 * This module is safe to import from both server and client components.
 * UI is Chinese-first; enum values remain English for data compatibility.
 */

export const TZ = 'Asia/Shanghai';

export type Role = 'owner' | 'manager' | 'staff';

export const ROLES: { value: Role; label: string; labelZh: string; labelEn: string }[] = [
  { value: 'owner', label: '负责人', labelZh: '负责人', labelEn: 'Owner' },
  { value: 'manager', label: '经理', labelZh: '经理', labelEn: 'Manager' },
  { value: 'staff', label: '员工', labelZh: '员工', labelEn: 'Staff' },
];

export type Perm =
  | 'clients.view_all'
  | 'clients.create'
  | 'clients.edit'
  | 'clients.assign'
  | 'clients.status'
  | 'interactions.log'
  | 'quotations.manage'
  | 'orders.manage'
  | 'tasks.manage'
  | 'tasks.assign'
  | 'reviews.manage'
  | 'templates.manage'
  | 'team.manage'
  | 'settings.manage'
  | 'export'
  | 'audit.view';

const PERMS: Record<Role, Perm[]> = {
  owner: [
    'clients.view_all',
    'clients.create',
    'clients.edit',
    'clients.assign',
    'clients.status',
    'interactions.log',
    'quotations.manage',
    'orders.manage',
    'tasks.manage',
    'tasks.assign',
    'reviews.manage',
    'templates.manage',
    'team.manage',
    'settings.manage',
    'export',
    'audit.view',
  ],
  manager: [
    'clients.view_all',
    'clients.create',
    'clients.edit',
    'clients.assign',
    'clients.status',
    'interactions.log',
    'quotations.manage',
    'orders.manage',
    'tasks.manage',
    'tasks.assign',
    'reviews.manage',
    'templates.manage',
  ],
  staff: ['clients.status', 'interactions.log', 'tasks.manage'],
};

export function can(role: Role | undefined | null, perm: Perm): boolean {
  if (!role) return false;
  return PERMS[role]?.includes(perm) ?? false;
}

export type ClientStatus =
  | 'new_inquiry'
  | 'awaiting_information'
  | 'qualified'
  | 'planning'
  | 'quotation_sent'
  | 'follow_up'
  | 'confirmed'
  | 'lost'
  | 'completed';

export const CLIENT_STATUSES: { value: ClientStatus; label: string; labelZh: string; labelEn: string; tone: string }[] = [
  { value: 'new_inquiry', label: '新询盘', labelZh: '新询盘', labelEn: 'New Inquiry', tone: 'blue' },
  { value: 'awaiting_information', label: '待补充信息', labelZh: '待补充信息', labelEn: 'Awaiting Information', tone: 'amber' },
  { value: 'qualified', label: '需求确认', labelZh: '需求确认', labelEn: 'Qualified', tone: 'teal' },
  { value: 'planning', label: '行程规划中', labelZh: '行程规划中', labelEn: 'Planning', tone: 'teal' },
  { value: 'quotation_sent', label: '已发报价', labelZh: '已发报价', labelEn: 'Quotation Sent', tone: 'indigo' },
  { value: 'follow_up', label: '跟进中', labelZh: '跟进中', labelEn: 'Follow-up', tone: 'indigo' },
  { value: 'confirmed', label: '已确认', labelZh: '已确认', labelEn: 'Confirmed', tone: 'green' },
  { value: 'lost', label: '已流失', labelZh: '已流失', labelEn: 'Lost', tone: 'gray' },
  { value: 'completed', label: '已完成', labelZh: '已完成', labelEn: 'Completed', tone: 'green' },
];

export const clientStatusMeta = (s: string) =>
  CLIENT_STATUSES.find((x) => x.value === s) ?? { value: s, label: s, labelZh: s, labelEn: s, tone: 'gray' };

export const INTERACTION_TYPES: { value: string; label: string; labelZh: string; labelEn: string }[] = [
  { value: 'inquiry_received', label: '收到询问', labelZh: '收到询问', labelEn: 'Inquiry received' },
  { value: 'reply_sent', label: '已回复', labelZh: '已回复', labelEn: 'Reply sent' },
  { value: 'requirements_added', label: '补充需求', labelZh: '补充需求', labelEn: 'Requirements updated' },
  { value: 'proposal_sent', label: '已发方案', labelZh: '已发方案', labelEn: 'Proposal sent' },
  { value: 'quotation_sent', label: '已发报价', labelZh: '已发报价', labelEn: 'Quotation sent' },
  { value: 'customer_feedback', label: '客户反馈', labelZh: '客户反馈', labelEn: 'Customer feedback' },
  { value: 'follow_up_result', label: '跟进结果', labelZh: '跟进结果', labelEn: 'Follow-up result' },
  { value: 'booking_confirmed', label: '预订确认', labelZh: '预订确认', labelEn: 'Booking confirmed' },
  { value: 'complaint', label: '投诉', labelZh: '投诉', labelEn: 'Complaint' },
  { value: 'review_invitation', label: '评价邀请', labelZh: '评价邀请', labelEn: 'Review invitation' },
  { value: 'review_received', label: '收到评价', labelZh: '收到评价', labelEn: 'Review received' },
  { value: 'note', label: '内部备注', labelZh: '内部备注', labelEn: 'Internal note' },
  { value: 'other', label: '其他', labelZh: '其他', labelEn: 'Other' },
];

export const QUOTATION_STATUSES: { value: string; label: string; labelEn: string; tone: string }[] = [
  { value: 'draft', label: '草稿', labelEn: 'Draft', tone: 'gray' },
  { value: 'sent', label: '已发送', labelEn: 'Sent', tone: 'indigo' },
  { value: 'accepted', label: '已接受', labelEn: 'Accepted', tone: 'green' },
  { value: 'declined', label: '已拒绝', labelEn: 'Declined', tone: 'red' },
  { value: 'expired', label: '已过期', labelEn: 'Expired', tone: 'gray' },
];

export const ORDER_STATUSES: { value: string; label: string; labelEn: string; tone: string }[] = [
  { value: 'confirmed', label: '已确认', labelEn: 'Confirmed', tone: 'green' },
  { value: 'in_progress', label: '执行中', labelEn: 'In Progress', tone: 'indigo' },
  { value: 'completed', label: '已完成', labelEn: 'Completed', tone: 'green' },
  { value: 'cancelled', label: '已取消', labelEn: 'Cancelled', tone: 'gray' },
];

export const PAYMENT_STATUSES: { value: string; label: string; labelEn: string }[] = [
  { value: 'unpaid', label: '未付款', labelEn: 'Unpaid' },
  { value: 'deposit_paid', label: '已付定金', labelEn: 'Deposit paid' },
  { value: 'paid_in_full', label: '已付全款', labelEn: 'Paid in full' },
];

export const TASK_TYPES: { value: string; label: string; labelZh: string; labelEn: string }[] = [
  { value: 'inquiry_reply', label: '新询盘待回复', labelZh: '新询盘待回复', labelEn: 'Reply to new inquiry' },
  { value: 'info_needed', label: '信息待补充', labelZh: '信息待补充', labelEn: 'Collect missing information' },
  { value: 'quote_prepare', label: '报价待发送', labelZh: '报价待发送', labelEn: 'Prepare quotation' },
  { value: 'quote_followup', label: '报价待跟进', labelZh: '报价待跟进', labelEn: 'Follow up on quotation' },
  { value: 'order_confirm', label: '订单资料待确认', labelZh: '订单资料待确认', labelEn: 'Confirm order details' },
  { value: 'pretrip_reminder', label: '出行前提醒', labelZh: '出行前提醒', labelEn: 'Pre-trip reminder' },
  { value: 'posttrip_followup', label: '行程结束回访', labelZh: '行程结束回访', labelEn: 'Post-trip check-in' },
  { value: 'review_invite', label: '评价邀请', labelZh: '评价邀请', labelEn: 'Send review invitation' },
  { value: 'review_reminder', label: '评价提醒', labelZh: '评价提醒', labelEn: 'Send one-time review reminder' },
  { value: 'custom', label: '自定义任务', labelZh: '自定义任务', labelEn: 'Task' },
];

export const taskTypeMeta = (t: string) =>
  TASK_TYPES.find((x) => x.value === t) ?? { value: t, label: t, labelZh: t, labelEn: t };

export const TASK_PRIORITIES: { value: string; label: string; labelEn: string; tone: string }[] = [
  { value: 'high', label: '高', labelEn: 'High', tone: 'red' },
  { value: 'normal', label: '普通', labelEn: 'Normal', tone: 'blue' },
  { value: 'low', label: '低', labelEn: 'Low', tone: 'gray' },
];

export const REVIEW_STATUSES: { value: string; label: string; labelEn: string; tone: string }[] = [
  { value: 'not_eligible', label: '不符合邀请条件', labelEn: 'Not Eligible', tone: 'gray' },
  { value: 'scheduled', label: '待邀请', labelEn: 'Scheduled', tone: 'blue' },
  { value: 'invitation_sent', label: '已发邀请', labelEn: 'Invitation Sent', tone: 'indigo' },
  { value: 'reminder_due', label: '待发提醒', labelEn: 'Reminder Due', tone: 'amber' },
  { value: 'review_received', label: '已收到评价', labelEn: 'Review Received', tone: 'green' },
  { value: 'declined', label: '客户拒绝', labelEn: 'Declined', tone: 'red' },
  { value: 'closed', label: '已结束', labelEn: 'Closed', tone: 'gray' },
];

export const REVIEW_CHANNELS: { value: string; label: string }[] = [
  { value: 'email', label: '邮件' },
  { value: 'whatsapp', label: 'WhatsApp' },
  { value: 'ota', label: 'OTA 平台消息' },
  { value: 'other', label: '其他' },
];

export const REVIEW_PLATFORMS: { value: string; label: string }[] = [
  { value: 'google', label: 'Google' },
  { value: 'tripadvisor', label: 'Tripadvisor' },
  { value: 'getyourguide', label: 'GetYourGuide' },
  { value: 'viator', label: 'Viator' },
  { value: 'website', label: '官网 / 邮件直发' },
  { value: 'other', label: '其他' },
];

export const REPLY_STATUSES: { value: string; label: string }[] = [
  { value: 'none', label: '未开始' },
  { value: 'draft', label: '草稿' },
  { value: 'approved', label: '已审定' },
  { value: 'published', label: '已手动发布' },
];

export const WEBSITE_SYNC_STATUSES: { value: string; label: string }[] = [
  { value: 'not_applicable', label: '不适用' },
  { value: 'pending', label: '待核实' },
  { value: 'synced', label: '已手动同步官网' },
  { value: 'skipped', label: '不在官网展示' },
];

export const TEMPLATE_CATEGORIES: { value: string; label: string; labelZh: string; labelEn: string }[] = [
  { value: 'A', label: 'A · 初次询盘', labelZh: 'A · 初次询盘', labelEn: 'A · First inquiry' },
  { value: 'B', label: 'B · 报价', labelZh: 'B · 报价', labelEn: 'B · Quotation' },
  { value: 'C', label: 'C · 跟进', labelZh: 'C · 跟进', labelEn: 'C · Follow-up' },
  { value: 'D', label: 'D · 预订', labelZh: 'D · 预订', labelEn: 'D · Booking' },
  { value: 'E', label: 'E · 行程结束', labelZh: 'E · 行程结束', labelEn: 'E · After the trip' },
  { value: 'F', label: 'F · 投诉', labelZh: 'F · 投诉', labelEn: 'F · Complaints' },
];

export const TEMPLATE_LANGUAGES: { value: string; label: string }[] = [
  { value: 'en', label: '英文' },
  { value: 'zh', label: '中文' },
  { value: 'es', label: '西班牙语（即将上线）' },
  { value: 'th', label: '泰语（即将上线）' },
];

export const CONTACT_CHANNELS: { value: string; label: string }[] = [
  { value: 'whatsapp', label: 'WhatsApp' },
  { value: 'email', label: '邮件' },
  { value: 'website', label: '官网表单' },
  { value: 'ota', label: 'OTA 平台' },
  { value: 'social', label: '社交媒体' },
  { value: 'referral', label: '客户转介绍' },
  { value: 'other', label: '其他' },
];

export const PREFERRED_LANGUAGES: { value: string; label: string }[] = [
  { value: 'en', label: '英文' },
  { value: 'zh', label: '中文' },
  { value: 'es', label: '西班牙语' },
  { value: 'th', label: '泰语' },
  { value: 'other', label: '其他' },
];

export const VEHICLE_OPTIONS: { value: string; label: string; refKey?: string }[] = [
  { value: '5-seat SUV', label: '5 座 SUV（2–4 人）', refKey: 'ref_rate_suv' },
  { value: '7-seat van', label: '7 座商务车（5–6 人）', refKey: 'ref_rate_van' },
  { value: 'other', label: '其他 / 待确认', refKey: undefined },
];

/** Default reference settings. Owner can edit in /ops/settings. Never auto-applied to all products. */
export const DEFAULT_SETTINGS: Record<string, string> = {
  ref_rate_suv: '1200',
  ref_rate_van: '1500',
  ref_currency: 'CNY',
  ref_allowance: 'Up to 300 km or 9 hours per day, whichever comes first',
  ref_included: 'Fuel, tolls and bridge fees',
  company_name: 'Chengdu Journeys',
  company_whatsapp: '+86 136 2569 8844',
  company_email: 'info@chengdujourneys.com',
  company_website: 'https://www.chengdujourneys.com',
};

export function uid(): string {
  return crypto.randomUUID();
}
