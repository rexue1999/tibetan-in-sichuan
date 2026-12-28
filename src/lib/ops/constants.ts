/**
 * Internal Operations Desk (/ops) — shared constants, labels and permissions.
 * This module is safe to import from both server and client components.
 */

export const TZ = 'Asia/Shanghai';

export type Role = 'owner' | 'manager' | 'staff';

export const ROLES: { value: Role; label: string; labelZh: string }[] = [
  { value: 'owner', label: 'Owner', labelZh: '负责人' },
  { value: 'manager', label: 'Manager', labelZh: '经理' },
  { value: 'staff', label: 'Staff', labelZh: '员工' },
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

export const CLIENT_STATUSES: { value: ClientStatus; label: string; labelZh: string; tone: string }[] = [
  { value: 'new_inquiry', label: 'New Inquiry', labelZh: '新询盘', tone: 'blue' },
  { value: 'awaiting_information', label: 'Awaiting Information', labelZh: '待补充信息', tone: 'amber' },
  { value: 'qualified', label: 'Qualified', labelZh: '需求确认', tone: 'teal' },
  { value: 'planning', label: 'Planning', labelZh: '行程规划中', tone: 'teal' },
  { value: 'quotation_sent', label: 'Quotation Sent', labelZh: '已发报价', tone: 'indigo' },
  { value: 'follow_up', label: 'Follow-up', labelZh: '跟进中', tone: 'indigo' },
  { value: 'confirmed', label: 'Confirmed', labelZh: '已确认', tone: 'green' },
  { value: 'lost', label: 'Lost', labelZh: '已流失', tone: 'gray' },
  { value: 'completed', label: 'Completed', labelZh: '已完成', tone: 'green' },
];

export const clientStatusMeta = (s: string) =>
  CLIENT_STATUSES.find((x) => x.value === s) ?? { value: s, label: s, labelZh: s, tone: 'gray' };

export const INTERACTION_TYPES: { value: string; label: string; labelZh: string }[] = [
  { value: 'inquiry_received', label: 'Inquiry received', labelZh: '收到询问' },
  { value: 'reply_sent', label: 'Reply sent', labelZh: '已回复' },
  { value: 'requirements_added', label: 'Requirements updated', labelZh: '补充需求' },
  { value: 'proposal_sent', label: 'Proposal sent', labelZh: '已发方案' },
  { value: 'quotation_sent', label: 'Quotation sent', labelZh: '已发报价' },
  { value: 'customer_feedback', label: 'Customer feedback', labelZh: '客户反馈' },
  { value: 'follow_up_result', label: 'Follow-up result', labelZh: '跟进结果' },
  { value: 'booking_confirmed', label: 'Booking confirmed', labelZh: '预订确认' },
  { value: 'complaint', label: 'Complaint', labelZh: '投诉' },
  { value: 'review_invitation', label: 'Review invitation', labelZh: '评价邀请' },
  { value: 'review_received', label: 'Review received', labelZh: '收到评价' },
  { value: 'note', label: 'Internal note', labelZh: '内部备注' },
  { value: 'other', label: 'Other', labelZh: '其他' },
];

export const QUOTATION_STATUSES: { value: string; label: string; tone: string }[] = [
  { value: 'draft', label: 'Draft', tone: 'gray' },
  { value: 'sent', label: 'Sent', tone: 'indigo' },
  { value: 'accepted', label: 'Accepted', tone: 'green' },
  { value: 'declined', label: 'Declined', tone: 'red' },
  { value: 'expired', label: 'Expired', tone: 'gray' },
];

export const ORDER_STATUSES: { value: string; label: string; tone: string }[] = [
  { value: 'confirmed', label: 'Confirmed', tone: 'green' },
  { value: 'in_progress', label: 'In Progress', tone: 'indigo' },
  { value: 'completed', label: 'Completed', tone: 'green' },
  { value: 'cancelled', label: 'Cancelled', tone: 'gray' },
];

export const PAYMENT_STATUSES: { value: string; label: string }[] = [
  { value: 'unpaid', label: 'Unpaid' },
  { value: 'deposit_paid', label: 'Deposit paid' },
  { value: 'paid_in_full', label: 'Paid in full' },
];

export const TASK_TYPES: { value: string; label: string; labelZh: string }[] = [
  { value: 'inquiry_reply', label: 'Reply to new inquiry', labelZh: '新询盘待回复' },
  { value: 'info_needed', label: 'Collect missing information', labelZh: '信息待补充' },
  { value: 'quote_prepare', label: 'Prepare quotation', labelZh: '报价待发送' },
  { value: 'quote_followup', label: 'Follow up on quotation', labelZh: '报价待跟进' },
  { value: 'order_confirm', label: 'Confirm order details', labelZh: '订单资料待确认' },
  { value: 'pretrip_reminder', label: 'Pre-trip reminder', labelZh: '出行前提醒' },
  { value: 'posttrip_followup', label: 'Post-trip check-in', labelZh: '行程结束回访' },
  { value: 'review_invite', label: 'Send review invitation', labelZh: '评价邀请' },
  { value: 'review_reminder', label: 'Send one-time review reminder', labelZh: '评价提醒' },
  { value: 'custom', label: 'Task', labelZh: '自定义任务' },
];

export const taskTypeMeta = (t: string) => TASK_TYPES.find((x) => x.value === t) ?? { value: t, label: t, labelZh: t };

export const TASK_PRIORITIES: { value: string; label: string; tone: string }[] = [
  { value: 'high', label: 'High', tone: 'red' },
  { value: 'normal', label: 'Normal', tone: 'blue' },
  { value: 'low', label: 'Low', tone: 'gray' },
];

export const REVIEW_STATUSES: { value: string; label: string; tone: string }[] = [
  { value: 'not_eligible', label: 'Not Eligible', tone: 'gray' },
  { value: 'scheduled', label: 'Scheduled', tone: 'blue' },
  { value: 'invitation_sent', label: 'Invitation Sent', tone: 'indigo' },
  { value: 'reminder_due', label: 'Reminder Due', tone: 'amber' },
  { value: 'review_received', label: 'Review Received', tone: 'green' },
  { value: 'declined', label: 'Declined', tone: 'red' },
  { value: 'closed', label: 'Closed', tone: 'gray' },
];

export const REVIEW_CHANNELS: { value: string; label: string }[] = [
  { value: 'email', label: 'Email' },
  { value: 'whatsapp', label: 'WhatsApp' },
  { value: 'ota', label: 'OTA (platform message)' },
  { value: 'other', label: 'Other' },
];

export const REVIEW_PLATFORMS: { value: string; label: string }[] = [
  { value: 'google', label: 'Google' },
  { value: 'tripadvisor', label: 'Tripadvisor' },
  { value: 'getyourguide', label: 'GetYourGuide' },
  { value: 'viator', label: 'Viator' },
  { value: 'website', label: 'Direct (website / email)' },
  { value: 'other', label: 'Other' },
];

export const REPLY_STATUSES: { value: string; label: string }[] = [
  { value: 'none', label: 'Not started' },
  { value: 'draft', label: 'Draft' },
  { value: 'approved', label: 'Approved' },
  { value: 'published', label: 'Published (manual)' },
];

export const WEBSITE_SYNC_STATUSES: { value: string; label: string }[] = [
  { value: 'not_applicable', label: 'Not applicable' },
  { value: 'pending', label: 'Pending verification' },
  { value: 'synced', label: 'Synced (manual code update)' },
  { value: 'skipped', label: 'Not for website' },
];

export const TEMPLATE_CATEGORIES: { value: string; label: string; labelZh: string }[] = [
  { value: 'A', label: 'A · First inquiry', labelZh: 'A · 初次询盘' },
  { value: 'B', label: 'B · Quotation', labelZh: 'B · 报价' },
  { value: 'C', label: 'C · Follow-up', labelZh: 'C · 跟进' },
  { value: 'D', label: 'D · Booking', labelZh: 'D · 预订' },
  { value: 'E', label: 'E · After the trip', labelZh: 'E · 行程结束' },
  { value: 'F', label: 'F · Complaints', labelZh: 'F · 投诉' },
];

export const TEMPLATE_LANGUAGES: { value: string; label: string }[] = [
  { value: 'en', label: 'English' },
  { value: 'zh', label: '中文' },
  { value: 'es', label: 'Español (coming soon)' },
  { value: 'th', label: 'ไทย (coming soon)' },
];

export const CONTACT_CHANNELS: { value: string; label: string }[] = [
  { value: 'whatsapp', label: 'WhatsApp' },
  { value: 'email', label: 'Email' },
  { value: 'website', label: 'Website form' },
  { value: 'ota', label: 'OTA platform' },
  { value: 'social', label: 'Social media' },
  { value: 'referral', label: 'Referral' },
  { value: 'other', label: 'Other' },
];

export const PREFERRED_LANGUAGES: { value: string; label: string }[] = [
  { value: 'en', label: 'English' },
  { value: 'zh', label: '中文' },
  { value: 'es', label: 'Español' },
  { value: 'th', label: 'ไทย' },
  { value: 'other', label: 'Other' },
];

export const VEHICLE_OPTIONS: { value: string; label: string; refKey?: string }[] = [
  { value: '5-seat SUV', label: '5-seat SUV (2–4 guests)', refKey: 'ref_rate_suv' },
  { value: '7-seat van', label: '7-seat van (5–6 guests)', refKey: 'ref_rate_van' },
  { value: 'other', label: 'Other / to be confirmed', refKey: undefined },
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
