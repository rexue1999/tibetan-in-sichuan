/**
 * SOP manual content for /ops/help — Chinese-first, with English client wording for reference.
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
    title: '1. 如何接待新客户',
    titleZh: '1. 如何接待新客户',
    purpose: '确保每条新询盘都能快速回复、录入系统，并明确由一位员工负责到底。',
    checklist: [
      '立即新建客户档案（新询盘），填写姓名、联系渠道、联系方式与咨询内容。',
      '保存前先查重：按邮箱、电话和姓名搜索，确认是否已有档案。',
      '指定负责人（自己或同事），避免无人跟进。',
      '工作时间内 4 小时内发送首次回复。',
      '在时间线记录询盘，并完成「新询盘待回复」任务。',
    ],
    scripts: [
      '中文：感谢咨询，接下来由我负责您的行程。方便告诉我出行日期、人数和想去的地方吗？',
      'EN: Thanks for your inquiry — I will be looking after your trip. Could you share your travel dates, number of travellers and the places you would like to see?',
    ],
    done: ['客户档案已建立并指定负责人。', '首次回复已发送并记录。', '状态为「新询盘」或「待补充信息」。'],
    escalate: ['媒体、达人或合作请求。', '我们无法提供的服务请求。', '要求书面报价之外折扣或特殊条款的客户。'],
  },
  {
    id: 'requirements',
    title: '2. 如何收集客户需求',
    titleZh: '2. 如何收集客户需求',
    purpose: '在讨论路线与价格之前，先弄清客人的真实需求。',
    checklist: [
      '确认出行日期（或月份）、晚数及时间弹性。',
      '确认人数、儿童年龄、行李数量。',
      '确认目的地与必去景点；记录高原反应等顾虑。',
      '询问出行方式（包车、小团、组合）、住宿偏好与预算范围。',
      '记录饮食、行动不便及其他特殊需求。',
      '更新客户档案，并在时间线添加「补充需求」记录。',
    ],
    scripts: [
      '中文：为了把行程规划得更合适，方便告诉我日期、人数、想去的地方、出行方式、住宿偏好和人均预算吗？',
      'EN: To plan properly, could you share: dates, number of travellers, destinations, travel style, hotel preference and budget range per person?',
    ],
    done: ['日期、人数、目的地和天数已录入档案。', '预算范围和偏好已记录。', '状态改为「需求确认」。'],
    escalate: ['涉及西藏通行证或限制区域的请求——先向负责人核实现行规定。', '不确定的医疗或无障碍需求。'],
  },
  {
    id: 'requirements-complete',
    title: '3. 如何判断需求是否完整',
    titleZh: '3. 如何判断需求是否完整',
    purpose: '判断现在能否报价，还是需要先补充信息。',
    checklist: [
      '报价最低必备：出行日期（或月份）、人数、目的地、天数。',
      '建议补充：车辆偏好、住宿标准、预算范围、特殊需求。',
      '缺少必备信息时，状态改为「待补充信息」，使用「补充信息询问」模板。',
      '绝不臆测日期、人数或预算——统一写「待确认」。',
      '信息齐备后改为「行程规划中」并开始制作报价。',
    ],
    scripts: [
      '中文：在确认车辆和报价之前，还需要您补充：[列出]。方便时回复即可。',
      'EN: Before I can confirm availability and pricing, I still need: [list]. Could you reply with that when you have a moment?',
    ],
    done: ['所有必备字段已填写或明确标注「待确认」。', '客户状态与实际阶段一致。'],
    escalate: ['客户在提供日期或人数前坚持要一个价格。'],
  },
  {
    id: 'quotation',
    title: '4. 如何制作和发送报价',
    titleZh: '4. 如何制作和发送报价',
    purpose: '发出清晰、双方都可依据的书面报价。',
    checklist: [
      '打开客户档案，新建报价：产品、目的地、出行日期、人数、车辆、天数、每日费用、额外项目。',
      '参考价（5 座 SUV ¥1,200/天、7 座商务车 ¥1,500/天、每天最多 300 km 或 9 小时、燃油过路费包含）仅为参考，每一项都必须人工核对和修改。',
      '明确写明包含与不包含项目（酒店、餐食、门票、导游、司机食宿、未报价的接送机等）。',
      '设置报价有效期；未核实资源前绝不承诺有车。',
      '先存草稿，金额异常时请经理核对，再点「标记已发送」并在时间线记录。',
      '发送后系统自动生成 3 天后的跟进任务。',
    ],
    scripts: [
      '中文：以下是您的报价，书面报价中会逐项列明包含与不包含的内容；如需调整路线、车辆或日期，告诉我即可。',
      'EN: Please find your quotation below. The written quotation lists exactly what is included and what is not — tell me if you would like to adjust the route, vehicle or dates.',
    ],
    done: ['报价状态为「已发送」，并填写发送日期与有效期。', '客户状态为「已发报价」。', '时间线有「已发报价」记录。'],
    escalate: ['折扣请求、非标准车辆或不在标准清单内的多日线路。', '超出负责人设定阈值或涉及合作方的报价。'],
  },
  {
    id: 'follow-up',
    title: '5. 如何跟进未回复客户',
    titleZh: '5. 如何跟进未回复客户',
    purpose: '礼貌跟进，客户明确无意后及时停止。',
    checklist: [
      '报价发出 3 天后第一次跟进，之后按合理间隔联系，不要每天发消息。',
      '使用「跟进」类模板：报价后第一次跟进、客户暂时不确定、没有回复、暂时不预订。',
      '每次跟进结果都记录到时间线，并更新「下次跟进日期」。',
      '客户明确拒绝时改为「已流失」，注明原因并关闭未完成任务。',
      '客户在等机票或确定日期时，注明再次联系的时间。',
    ],
    scripts: [
      '中文：简单跟进一下您的四川行程计划——如果计划有变，告诉我即可，我会把资料归档。',
      'EN: Just checking in on your Sichuan trip plan — if your plans have changed, let me know and I will close the file.',
    ],
    done: ['至少记录一次跟进。', '客户状态为「跟进中」或「已流失」，下次跟进日期已设置或已关闭。'],
    escalate: ['客户投诉 repetitive messages / 频繁联系。', '客户要求退款或提出投诉——按投诉 SOP 处理。'],
  },
  {
    id: 'booking',
    title: '6. 如何确认预订',
    titleZh: '6. 如何确认预订',
    purpose: '把已接受的报价转成清晰、已确认的订单。',
    checklist: [
      '由已接受的报价生成订单：日期、车辆、司机、导游（如单独安排）、人数。',
      '书面确认总价与包含内容，发送「预订确认」模板。',
      '付款状态只能在确实收到款项后人工修改——绝不自动标记已付款。',
      '记录已收金额与待收余额。',
      '填写重要约定和出行前待办事项。',
      '客户状态改为「已确认」。',
    ],
    scripts: [
      '中文：您在 Chengdu Journeys 的预订已确认。概要：[行程、日期、人数、车辆、确认总价]。',
      'EN: Your booking with Chengdu Journeys is confirmed. Summary: [trip, dates, travellers, vehicle, confirmed total].',
    ],
    done: ['订单已建立，含车辆、人数、日期与付款状态。', '客户状态为「已确认」。', '预订确认已发送并记录。'],
    escalate: ['书面报价之外的付款条款。', '确认后要求增加导游、换车或延长天数。'],
  },
  {
    id: 'trip-prep',
    title: '7. 如何准备出行',
    titleZh: '7. 如何准备出行',
    purpose: '确保客人出发前所有安排都已落实。',
    checklist: [
      '完成「订单资料待确认」任务：司机已指派并确认、车辆已检查、如订导游也已确认。',
      '出发前 3–7 天发送出行前提醒：接人酒店、行李打包、高原与天气提示。',
      '出发前 1 天发送司机姓名与电话，以及自己的联系方式。',
      '与客人再次确认接人时间与酒店地址。',
      '前一天核查线路天气与路况预报。',
    ],
    scripts: [
      '中文：您的行程将于 [日期] 开始，[时间] 在 [酒店] 接您，司机 [姓名/电话]。请提前几分钟准备好。',
      'EN: Your trip starts on [date]. Pickup is from [hotel] at [time]; your driver is [name, phone]. Please be ready a few minutes early.',
    ],
    done: ['出行前提醒已发送。', '司机/导游已确认并已告知联系方式。', '所有出行前待办已勾选完成。'],
    escalate: ['司机或车辆无法到位。', '线路上有天气预警或封路。', '出发前 24 小时客人仍未确认接人细节。'],
  },
  {
    id: 'trip-changes',
    title: '8. 如何处理行程中的变化',
    titleZh: '8. 如何处理行程中的变化',
    purpose: '天气、路况或计划变化时，保障客人安全并及时告知。',
    checklist: [
      '安全第一：如山口封路或条件不安全，立即停下调整，不强行通过。',
      '立即书面告知客人原因、建议替代方案及费用差异。',
      '变更计划或产生额外费用前，必须取得客人同意。',
      '在订单和时间线记录变更，并同步司机与导游。',
      '如变更影响价格、安全或合作方，当天上报负责人。',
    ],
    scripts: [
      '中文：受[天气/路况]影响，建议将今日安排从[原计划]调整为[新计划]。如有费用差异，会在您决定前书面说明。',
      'EN: Because of [weather/road], we suggest changing today\'s plan from [original] to [new]. Any cost difference will be explained in writing before you decide.',
    ],
    done: ['客人已获告知并书面同意。', '变更已记入订单与时间线。', '司机/导游已同步。'],
    escalate: ['任何事故、受伤或安全事件——立即上报。', '任何增加费用或取消已付款项目的变更。', '客人拒绝拟定的调整方案。'],
  },
  {
    id: 'complaints',
    title: '9. 如何处理投诉',
    titleZh: '9. 如何处理投诉',
    purpose: '认真对待每一条投诉，收集事实并公平解决。',
    checklist: [
      '数小时内回应并致歉，不争辩。',
      '在时间线记录投诉并建任务，按顺序使用「投诉」类模板。',
      '收集事实：日期、时间、地点、涉及人员、照片/票据、客人认为合理的处理结果。',
      '立即转交负责人/经理——员工不得自行决定赔偿。',
      '仅在负责人/经理批准后发送处理结果回复。',
    ],
    scripts: [
      '中文：感谢您告诉我们这件事，也为您这次不好的体验感到抱歉。我已记录您的反馈，今天会安排核查。',
      'EN: Thank you for telling us about this, and I am sorry you had this experience. I have logged your message and it is being reviewed today.',
    ],
    done: ['投诉已记录并上报。', '事实已完整留存。', '解决方案已获批准并发送，客人已知悉结果。'],
    escalate: ['涉及安全、人身伤害、款项或合作方的投诉——立即上报负责人。', '客人威胁公开发布差评或采取法律行动。'],
  },
  {
    id: 'invite-review',
    title: '10. 如何邀请评价',
    titleZh: '10. 如何邀请评价',
    purpose: '严格按评价 SOP，仅邀请真实完成行程的客人留下真实评价。',
    checklist: [
      '只邀请确实完成行程的客人，没有例外。',
      '行程结束当天：只表达感谢，绝不要求评价。',
      '行程结束第 7 天：发送第一次评价邀请（「邀请评价」模板）。',
      '若无评价且未拒绝，第一次邀请满 7 天后允许发送一次提醒。',
      '客人拒绝或已提交评价后立即停止；总共最多联系两次。',
      'OTA 客人优先使用 OTA 平台自身的评价机制，不再要求到其他平台评价。',
      '绝不购买、编造、代写评价，也不以奖励换取评价。',
      '每一步完成后更新评价记录状态与日期。',
    ],
    scripts: [
      '中文：再次感谢您选择我们。如果您方便花两分钟，一条真实的评价会帮助其他旅行者：[链接]。请只分享您真实的体验。',
      'EN: Thank you again for travelling with us. If you have a couple of minutes, an honest review would help other travellers: [link]. Please only share what you genuinely experienced.',
    ],
    done: ['评价记录状态与实际进展一致。', '邀请/提醒日期已记录。', '客人拒绝后或两次联系后不再联系。'],
    escalate: ['客人不满意——不要邀请评价，先解决投诉。', '客人询问评价能给什么奖励——说明我们不提供奖励。'],
  },
  {
    id: 'reply-review',
    title: '11. 如何回复评价',
    titleZh: '11. 如何回复评价',
    purpose: '专业回复评价，官网仅展示经核实并获许可的真实评价。',
    checklist: [
      '阅读评价，核实其真实性与可核性（对应真实订单）。',
      '从评价回复模板中选择并修改，保存为草稿。',
      '由经理/负责人审核批准回复内容。',
      '在平台上手动发布回复——系统不会自动发布。',
      '官网展示：须取得客人许可并核实原始来源/链接后，更新「允许官网展示」与「官网同步状态」。',
      '绝不在官网添加 aggregateRating 或虚构评分。',
    ],
    scripts: [
      '中文：感谢您抽时间分享这次体验。很高兴[细节]让您满意，也感谢您提到[细节]，我们会跟进改进。',
      'EN: Thank you for taking the time to share this. We are glad [detail] worked well, and we appreciate your note about [detail] — we will follow up.',
    ],
    done: ['回复已获批准并手动发布。', '回复状态与内容已记录。', '仅在许可与核实均记录后才在官网展示。'],
    escalate: ['涉及安全或款项的负面评价。', '客人在公开评价中对事实提出争议。'],
  },
  {
    id: 'handover',
    title: '12. 如何完成每日工作交接',
    titleZh: '12. 如何完成每日工作交接',
    purpose: '每天收尾时留下清晰、共享的工作状态，方便同事随时接手任何客户。',
    checklist: [
      '清理今日任务：完成或改期并写明备注。',
      '检查逾期任务和新询盘——不允许出现无人负责的客户。',
      '更新所有活跃客户：最近联系时间、下次跟进日期、状态。',
      '检查即将出行订单（未来 14 天）与待邀请评价。',
      '给负责人/下一班写简短交接说明：待办事项、需决策事项。',
      '在共用设备上退出登录。',
    ],
    scripts: [
      '中文：交接：[数量] 个新询盘已处理，[数量] 份报价已发，明日待跟进 [数量]，本周出行 [数量]，需注意事项：[列出]。',
      'EN: Handover: [N] new inquiries handled, [N] quotations sent, [N] follow-ups due tomorrow, [N] trips starting this week, issues: [list].',
    ],
    done: ['没有无人负责的新询盘。', '逾期任务已逐一复核。', '交接说明已记录。'],
    escalate: ['任何影响 48 小时内出行客人的未解决问题。'],
  },
];
