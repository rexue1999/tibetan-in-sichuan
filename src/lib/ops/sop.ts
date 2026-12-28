/**
 * SOP manual content for /ops/help — English and Chinese.
 */
export type SopSection = {
  id: string;
  title: string;
  titleZh: string;
  purpose: string;
  checklist: string[];
  scripts: string[];
  done: string[];
  escalate: string[];
};

export const SOP_SECTIONS: SopSection[] = [
  {
    id: 'new-customer',
    title: '1. Receiving a new customer',
    titleZh: '1. 如何接待新客户',
    purpose: 'Make sure every new inquiry is answered quickly, logged in the system, and owned by one person.',
    checklist: [
      'Create the client record immediately (New Inquiry) with name, channel, contact details and what they asked for.',
      'Check for possible duplicates before saving — search by email, phone and name.',
      'Assign an owner (yourself or a colleague) so nothing sits unowned.',
      'Send the first reply within 4 hours during working hours.',
      'Log the inquiry on the timeline and complete the "Reply to new inquiry" task.',
    ],
    scripts: [
      'Thanks for your inquiry — I will be looking after your trip. Could you share your travel dates, number of travellers and the places you would like to see?',
      '中文：感谢咨询，接下来由我负责您的行程。方便告诉我出行日期、人数和想去的地方吗？',
    ],
    done: ['Client record exists with an owner.', 'First reply sent and logged.', 'Status is New Inquiry or Awaiting Information.'],
    escalate: ['Media, influencer or partnership requests.', 'Requests for services we do not offer.', 'Anyone asking for discounts or terms outside our written quotation.'],
  },
  {
    id: 'requirements',
    title: '2. Collecting requirements',
    titleZh: '2. 如何收集客户需求',
    purpose: 'Understand what the guest actually wants before any route or price is discussed.',
    checklist: [
      'Confirm travel dates (or month), nights and flexibility.',
      'Confirm party size, ages of children, luggage.',
      'Confirm destinations and must-see places; note altitude concerns.',
      'Ask about travel style (private car, small group, mix), hotel preference and budget range.',
      'Record dietary, mobility and other special needs.',
      'Update the client profile and add a "Requirements updated" entry on the timeline.',
    ],
    scripts: [
      'To plan properly, could you share: dates, number of travellers, destinations, travel style, hotel preference and budget range per person?',
      '中文：为了把行程规划得更合适，方便告诉我日期、人数、想去的地方、出行方式、住宿偏好和人均预算吗？',
    ],
    done: ['Dates, party size, destinations and days are in the profile.', 'Budget range and preferences are recorded.', 'Status moved to Qualified.'],
    escalate: ['Requests involving Tibet permits or restricted areas — check current rules with the owner first.', 'Medical or accessibility requirements you are unsure about.'],
  },
  {
    id: 'requirements-complete',
    title: '3. Judging whether requirements are complete',
    titleZh: '3. 如何判断需求是否完整',
    purpose: 'Decide whether we can quote, or whether we need more information first.',
    checklist: [
      'Minimum to quote: travel dates (or month), party size, destinations, number of days.',
      'Preferred: vehicle preference, hotel standard, budget range, special needs.',
      'If anything essential is missing, move to Awaiting Information and use the "Ask for missing information" template.',
      'Never guess dates, group size or budget — write "to be confirmed" instead.',
      'When complete, move to Planning and start the quotation.',
    ],
    scripts: [
      'Before I can confirm availability and pricing, I still need: [list]. Could you reply with that when you have a moment?',
      '中文：在确认车辆和报价之前，还需要您补充：[列出]。方便时回复即可。',
    ],
    done: ['Every essential field is filled or explicitly marked "to be confirmed".', 'Client status reflects the real stage.'],
    escalate: ['Client insists on a price before sharing dates or party size.'],
  },
  {
    id: 'quotation',
    title: '4. Preparing and sending a quotation',
    titleZh: '4. 如何制作和发送报价',
    purpose: 'Send a clear written quotation that both sides can rely on.',
    checklist: [
      'Open the client and create a quotation: product, destination, travel date, party size, vehicle, days, daily rate, extras.',
      'Reference rates (5-seat SUV ¥1,200/day, 7-seat van ¥1,500/day, 300 km or 9 hours, fuel and tolls included) are suggestions only — confirm and edit every number.',
      'State clearly what is included and what is not (hotels, meals, tickets, guide, driver meals/accommodation, airport/railway transfers unless quoted).',
      'Set the validity date; never promise availability until it is checked.',
      'Save as Draft, review with a manager if the total is unusual, then mark as Sent and log it on the timeline.',
      'Follow-up task is created automatically 3 days after sending.',
    ],
    scripts: [
      'Please find your quotation below. The written quotation lists exactly what is included and what is not — tell me if you would like to adjust the route, vehicle or dates.',
      '中文：以下是您的报价，书面报价中会逐项列明包含与不包含的内容；如需调整路线、车辆或日期，告诉我即可。',
    ],
    done: ['Quotation status is Sent with sent date and validity.', 'Client status is Quotation Sent.', 'Timeline has a "Quotation sent" entry.'],
    escalate: ['Discount requests, custom vehicles or multi-day routes not in our standard list.', 'Any quotation above the owner-set threshold or involving partners.'],
  },
  {
    id: 'follow-up',
    title: '5. Following up with clients who have not replied',
    titleZh: '5. 如何跟进未回复客户',
    purpose: 'Follow up politely and stop when the client is no longer interested.',
    checklist: [
      'Follow up 3 days after sending a quotation, then at sensible intervals — do not message daily.',
      'Use the Follow-up templates: first follow-up, client unsure, no reply, not booking now.',
      'Log every follow-up result on the timeline and update Next follow-up date.',
      'If the client says no, mark Lost with the reason and close open tasks.',
      'If the client is waiting on flights or dates, note when to contact them again.',
    ],
    scripts: [
      'Just checking in on your Sichuan trip plan — if your plans have changed, let me know and I will close the file.',
      '中文：简单跟进一下您的四川行程计划——如果计划有变，告诉我即可，我会把资料归档。',
    ],
    done: ['At least one follow-up logged.', 'Client status is Follow-up or Lost, and next follow-up date is set or closed.'],
    escalate: ['Client complains about repeated messages.', 'Client asks for a refund or raises a complaint — see complaint SOP.'],
  },
  {
    id: 'booking',
    title: '6. Confirming a booking',
    titleZh: '6. 如何确认预订',
    purpose: 'Turn an accepted quotation into a clear, confirmed order.',
    checklist: [
      'Create the order from the accepted quotation: date, vehicle, driver, guide (if separately arranged), party size.',
      'Confirm the total and what is included in writing; send the Booking confirmation template.',
      'Payment status is changed manually only after you have actually received the money — never mark paid automatically.',
      'Record amount received and outstanding balance.',
      'Add important agreements and the pre-trip to-do list.',
      'Set client status to Confirmed.',
    ],
    scripts: [
      'Your booking with Chengdu Journeys is confirmed. Summary: [trip, dates, travellers, vehicle, confirmed total].',
      '中文：您在 Chengdu Journeys 的预订已确认。概要：[行程、日期、人数、车辆、确认总价]。',
    ],
    done: ['Order exists with vehicle, party size, dates and payment status.', 'Client status is Confirmed.', 'Booking confirmation sent and logged.'],
    escalate: ['Payment terms outside the written quotation.', 'Requests to add a guide, change vehicle or extend days after confirmation.'],
  },
  {
    id: 'trip-prep',
    title: '7. Preparing for the trip',
    titleZh: '7. 如何准备出行',
    purpose: 'Make sure nothing is missing before the guest leaves Chengdu.',
    checklist: [
      'Complete the "Confirm order details" task: driver assigned and confirmed, vehicle checked, guide confirmed if booked.',
      'Send the pre-trip reminder 3–7 days before departure: pickup hotel, packing, altitude, weather.',
      'Send the driver name and phone number, and your own contact, 1 day before.',
      'Reconfirm pickup time and hotel address with the guest.',
      'Check the road and weather forecast for the route the day before.',
    ],
    scripts: [
      'Your trip starts on [date]. Pickup is from [hotel] at [time]; your driver is [name, phone]. Please be ready a few minutes early.',
      '中文：您的行程将于 [日期] 开始，[时间] 在 [酒店] 接您，司机 [姓名/电话]。请提前几分钟准备好。',
    ],
    done: ['Pre-trip reminder sent.', 'Driver/guide confirmed and contact shared.', 'All pre-trip to-dos ticked off.'],
    escalate: ['Driver or vehicle unavailable.', 'Weather warning or road closure on the route.', 'Guest has not confirmed pickup details 24 hours before departure.'],
  },
  {
    id: 'trip-changes',
    title: '8. Handling changes during the trip',
    titleZh: '8. 如何处理行程中的变化',
    purpose: 'Keep guests safe and informed when weather, roads or plans change.',
    checklist: [
      'Safety first: if a pass is closed or conditions are unsafe, stop and adjust — do not push through.',
      'Inform the guest immediately with the reason, the suggested alternative and any cost difference in writing.',
      'Get the guest\'s agreement before changing the plan or spending extra.',
      'Record the change on the order and timeline; update the driver and any guide.',
      'Notify the owner the same day if the change affects price, safety or a partner.',
    ],
    scripts: [
      'Because of [weather/road], we suggest changing today\'s plan from [original] to [new]. Any cost difference will be explained in writing before you decide.',
      '中文：受[天气/路况]影响，建议将今日安排从[原计划]调整为[新计划]。如有费用差异，会在您决定前书面说明。',
    ],
    done: ['Guest informed and agreed in writing.', 'Change logged on the order and timeline.', 'Driver/guide updated.'],
    escalate: ['Any accident, injury or safety incident — immediately.', 'Any change that adds cost or cancels a paid activity.', 'Guest refuses the proposed change.'],
  },
  {
    id: 'complaints',
    title: '9. Handling complaints',
    titleZh: '9. 如何处理投诉',
    purpose: 'Take every complaint seriously, gather facts, and resolve it fairly.',
    checklist: [
      'Acknowledge within a few hours and apologise for the experience — do not argue.',
      'Log the complaint on the timeline and create a task; use the Complaint templates in order.',
      'Collect facts: date, time, place, people involved, photos/receipts, what outcome the guest considers fair.',
      'Hand over to the owner/manager immediately — staff do not decide compensation.',
      'Send the resolution reply only after the owner/manager has approved it.',
    ],
    scripts: [
      'Thank you for telling us about this, and I am sorry you had this experience. I have logged your message and it is being reviewed today.',
      '中文：感谢您告诉我们这件事，也为您这次不好的体验感到抱歉。我已记录您的反馈，今天会安排核查。',
    ],
    done: ['Complaint logged and escalated.', 'Facts documented.', 'Resolution approved and sent; client informed of outcome.'],
    escalate: ['Any complaint involving safety, injury, money or a partner — immediately to the owner.', 'Guest threatens public review or legal action.'],
  },
  {
    id: 'invite-review',
    title: '10. Inviting reviews',
    titleZh: '10. 如何邀请评价',
    purpose: 'Invite honest reviews from real guests, within the agreed review SOP.',
    checklist: [
      'Only invite guests who actually completed a trip. No exceptions.',
      'Day of trip end: thank the guest only — do NOT ask for a review.',
      'Day 7 after trip end: send the first review invitation (Review invitation template).',
      'If there is no review and no decline, one reminder is allowed 7 days after the first invitation.',
      'Stop immediately if the guest declines or leaves a review. Never more than two contacts in total.',
      'OTA guests: use the OTA platform\'s own review invitation — do not ask for reviews on other platforms.',
      'Never buy, invent, write on behalf of, or reward reviews.',
      'Update the review record status and dates after each step.',
    ],
    scripts: [
      'Thank you again for travelling with us. If you have a couple of minutes, an honest review would help other travellers: [link]. Please only share what you genuinely experienced.',
      '中文：再次感谢您选择我们。如果您方便花两分钟，一条真实的评价会帮助其他旅行者：[链接]。请只分享您真实的体验。',
    ],
    done: ['Review record status matches what actually happened.', 'Invitation/reminder dates recorded.', 'No contact after decline or after two contacts.'],
    escalate: ['Guest is unhappy — do not send a review invitation; resolve the complaint first.', 'Guest asks what they get for a review — explain we do not offer rewards.'],
  },
  {
    id: 'reply-review',
    title: '11. Replying to reviews',
    titleZh: '11. 如何回复评价',
    purpose: 'Reply professionally and only publish approved, genuine reviews on the website.',
    checklist: [
      'Read the review and check it is genuine and verifiable (matches a real order).',
      'Choose a template from the Review response templates, adapt it, and save as Draft.',
      'Manager/Owner reviews and approves the reply before it is posted.',
      'Publish the reply manually on the platform — nothing is published automatically.',
      'For website display: only with the guest\'s permission and after verifying the original source/link; update "Website display allowed" and "Website sync status".',
      'Never add aggregateRating or invented ratings to the website.',
    ],
    scripts: [
      'Thank you for taking the time to share this. We are glad [detail] worked well, and we appreciate your note about [detail] — we will follow up.',
      '中文：感谢您抽时间分享这次体验。很高兴[细节]让您满意，也感谢您提到[细节]，我们会跟进改进。',
    ],
    done: ['Reply approved and posted manually.', 'Reply status and content recorded.', 'Website display only if permission + verification recorded.'],
    escalate: ['Negative review mentioning safety or money.', 'Guest disputes the facts in a public review.'],
  },
  {
    id: 'handover',
    title: '12. Daily handover',
    titleZh: '12. 如何完成每日工作交接',
    purpose: 'End each day with a clean, shared picture so colleagues can pick up any client.',
    checklist: [
      'Clear today\'s tasks: complete or reschedule with a note.',
      'Check overdue tasks and new inquiries — nothing should be unowned.',
      'Update every active client: last contact, next follow-up date, status.',
      'Check upcoming trips (next 14 days) and review invitations due.',
      'Write a short handover note for the owner/next shift: what is pending, what needs a decision.',
      'Log out on shared devices.',
    ],
    scripts: [
      'Handover: [N] new inquiries handled, [N] quotations sent, [N] follow-ups due tomorrow, [N] trips starting this week, issues: [list].',
      '中文：交接：[数量] 个新询盘已处理，[数量] 份报价已发，明日待跟进 [数量]，本周出行 [数量]，需注意事项：[列出]。',
    ],
    done: ['No unowned new inquiries.', 'Overdue tasks reviewed.', 'Handover note recorded.'],
    escalate: ['Anything unresolved that affects a guest travelling within 48 hours.'],
  },
];
