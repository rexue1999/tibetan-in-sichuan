/**
 * Message template library (A–F). English + Chinese in v1; es/th columns exist
 * for future expansion. Employees copy and review before sending — nothing here
 * is ever sent automatically.
 */
export type SeedTemplate = {
  category: string;
  name: string;
  language: 'en' | 'zh';
  subject: string;
  body: string;
  sortOrder: number;
};

const t = (
  category: string,
  sortOrder: number,
  name: string,
  language: 'en' | 'zh',
  subject: string,
  body: string,
): SeedTemplate => ({ category, name, language, subject, body, sortOrder });

export const TEMPLATE_SEED: SeedTemplate[] = [
  // ---------- A. First inquiry ----------
  t(
    'A',
    1,
    'First reply',
    'en',
    'Thanks for your inquiry — Chengdu Journeys',
    `Hi {{client_name}},

Thank you for getting in touch with Chengdu Journeys. I'm {{staff_name}}, and I'll be looking after your trip.

To make sure I send you the right options, could you share a few basics: your travel dates, how many people are travelling, and what you'd like to see (for example Chengdu city, Siguniang Mountain, Danba, Tagong or Xinduqiao)?

We arrange private cars with English-speaking drivers and small-group experiences from Chengdu. Once I have your dates and interests, I'll reply with a plan and a written quotation.

Best regards,
{{staff_name}}
Chengdu Journeys
WhatsApp: +86 136 2569 8844
info@chengdujourneys.com`,
  ),
  t(
    'A',
    1,
    '首次回复',
    'zh',
    '感谢咨询成都旅程（Chengdu Journeys）',
    `您好 {{client_name}}：

感谢联系 Chengdu Journeys（成都旅程）。我是 {{staff_name}}，接下来会由我负责您的行程咨询。

为了给您更合适的建议，方便告诉我：计划出行的日期、人数，以及您想去的地方（例如成都市区、四姑娘山、丹巴、塔公、新都桥等）？

我们提供成都出发的私人包车（英文司机）和小团体验。收到您的日期和意向后，我会给您一份行程建议和书面报价。

祝好，
{{staff_name}}
Chengdu Journeys 成都旅程
WhatsApp：+86 136 2569 8844
邮箱：info@chengdujourneys.com`,
  ),
  t(
    'A',
    2,
    'Collect trip requirements',
    'en',
    'A few questions to plan your Sichuan trip',
    `Hi {{client_name}},

Thank you for your interest in travelling with us. To plan properly, could you help with these details?

1. Travel dates (or the month you have in mind) and number of nights
2. Number of travellers, including ages of any children
3. Destinations you're interested in — {{destination}} or somewhere else?
4. Travel style: private car with driver, small group, or a mix
5. Accommodation preference and budget range per person
6. Any special needs (altitude concerns, mobility, dietary, luggage)

There's no obligation at this stage — I'll use this only to put together a realistic plan for you.

Best regards,
{{staff_name}}
Chengdu Journeys`,
  ),
  t(
    'A',
    2,
    '收集旅行需求',
    'zh',
    '为了规划您的四川行程，想先了解几件事',
    `您好 {{client_name}}：

感谢您考虑和我们一起出行。为了把行程规划得更合适，方便补充以下信息吗？

1. 出行日期（或大致月份）与住宿晚数
2. 出行人数（如有儿童请告知年龄）
3. 想去的目的地——{{destination}}，或者其他地方？
4. 出行方式：私人包车、小团，或两者结合
5. 住宿偏好与人均预算范围
6. 特殊需求（高反顾虑、行动不便、饮食、行李等）

现阶段不需要任何承诺，这些信息只用于帮您做一份切实可行的方案。

祝好，
{{staff_name}}
Chengdu Journeys 成都旅程`,
  ),
  t(
    'A',
    3,
    'Ask for missing information',
    'en',
    'One more detail needed for your Sichuan plan',
    `Hi {{client_name}},

Thanks for the details you've sent so far. Before I can confirm availability and pricing, I still need:

- {{missing_info}}

Could you reply with that when you have a moment? If anything is unclear, I'm happy to explain the options first.

Best regards,
{{staff_name}}
Chengdu Journeys`,
  ),
  t(
    'A',
    3,
    '补充信息询问',
    'zh',
    '还需要一个信息才能继续规划',
    `您好 {{client_name}}：

感谢您发来的信息。在确认车辆和报价之前，还需要您补充：

- {{missing_info}}

方便时回复即可。如果有任何不清楚的地方，我可以先为您解释可选方案。

祝好，
{{staff_name}}
Chengdu Journeys 成都旅程`,
  ),

  // ---------- B. Quotation ----------
  t(
    'B',
    1,
    'Send quotation',
    'en',
    'Your Sichuan trip quotation — {{destination}}',
    `Hi {{client_name}},

Thank you for your patience. Please find your quotation below:

- Trip: {{destination}}
- Travel dates: {{travel_dates}}
- Travellers: {{party_size}}
- Vehicle: {{vehicle}}
- Total: {{currency}} {{total_price}}
- Quotation valid until: {{valid_until}}

The written quotation lists exactly what is included and what is not. Please read it through, and tell me if you'd like to adjust the route, vehicle or dates — I'll revise it and send a new version.

Best regards,
{{staff_name}}
Chengdu Journeys`,
  ),
  t(
    'B',
    1,
    '发送报价',
    'zh',
    '您的四川行程报价——{{destination}}',
    `您好 {{client_name}}：

感谢您的耐心等待。以下是您的行程报价：

- 行程：{{destination}}
- 出行日期：{{travel_dates}}
- 人数：{{party_size}}
- 车辆：{{vehicle}}
- 总价：{{currency}} {{total_price}}
- 报价有效期至：{{valid_until}}

书面报价中会逐项列明包含与不包含的内容。请过目，如需调整路线、车辆或日期，告诉我即可，我会修改后发您新版本。

祝好，
{{staff_name}}
Chengdu Journeys 成都旅程`,
  ),
  t(
    'B',
    2,
    'Explain costs',
    'en',
    'What is included in your quotation',
    `Hi {{client_name}},

A quick note on how your quotation is put together, so there are no surprises later:

- Vehicle and driver: the daily rate covers the private vehicle for your group, an English-speaking driver, fuel, tolls and bridge fees, and the daily allowance stated in your quote (for our standard charter, up to 300 km or 9 hours per day, whichever comes first).
- Not included unless the written quote says so: hotels, meals, entrance tickets, a professional guide, driver meals and accommodation, and airport or railway station transfers.
- Extra days, extra kilometres or extra hours beyond the allowance are quoted in writing before you confirm.

Insurance details, cancellation and amendment terms are confirmed in your written quotation. If anything is unclear, just ask.

Best regards,
{{staff_name}}
Chengdu Journeys`,
  ),
  t(
    'B',
    2,
    '解释费用',
    'zh',
    '报价包含什么、不包含什么',
    `您好 {{client_name}}：

简单说明一下报价的构成，避免之后产生误会：

- 车辆与司机：日租价格包含您专属的私人车辆、英文司机、燃油费、过路费与桥费，以及报价中写明的每日额度（标准包车为每天最多 300 公里或 9 小时，以先到者为准）。
- 除非书面报价另有说明，否则不包含：酒店、餐食、门票、专业导游、司机餐食与住宿，以及机场或火车站接送。
- 超出额度产生的额外天数、公里数或小时数，会在您确认前以书面形式另行报价。

保险细节、取消与变更条款以您的书面报价为准。如有不清楚的地方，随时问我。

祝好，
{{staff_name}}
Chengdu Journeys 成都旅程`,
  ),
  t(
    'B',
    3,
    'Vehicle and driver arrangement',
    'en',
    'Your vehicle and driver',
    `Hi {{client_name}},

Here is how the driving side of your trip works:

- Vehicle: {{vehicle}} — private to your group for the days booked.
- Driver: an English-speaking driver is assigned and confirmed for your booking. Your driver handles the road, timing and luggage; he is not a licensed professional tour guide.
- Pickup: hotel pickup and drop-off in downtown Chengdu, as confirmed in your quote.
- If you would like a professional English-speaking guide for any day, we can arrange one separately — availability and cost are confirmed in advance.

Your driver's name and mobile number will be sent before departure.

Best regards,
{{staff_name}}
Chengdu Journeys`,
  ),
  t(
    'B',
    3,
    '说明车辆和司机安排',
    'zh',
    '车辆与司机安排说明',
    `您好 {{client_name}}：

关于行程中的用车安排，说明如下：

- 车辆：{{vehicle}}——在预订的天数内专属于您的团队。
- 司机：我们会在确认订单时为您安排英文司机。司机负责驾驶、时间和行李协助，但不是持证专业导游。
- 接送：成都市区酒店接送，具体以您的报价确认为准。
- 如果您希望某一天有专业英文导游，我们可以单独安排，可用性和费用需提前确认。

司机的姓名和手机号会在出发前发给您。

祝好，
{{staff_name}}
Chengdu Journeys 成都旅程`,
  ),
  t(
    'B',
    4,
    'Driver vs professional guide',
    'en',
    'Driver and guide: what is the difference?',
    `Hi {{client_name}},

A question many guests ask: is the driver a tour guide?

- Your English-speaking driver is there to drive safely, manage the day's timing and help with practical things on the road. He can share local tips, but he is not a licensed professional tour guide.
- A professional English-speaking tour guide can be arranged separately for a day or more, with availability and cost confirmed in advance. A guide is recommended for cultural sites where you want deeper commentary.

Nothing changes in your quote unless you ask for a guide — we'll add it in writing.

Best regards,
{{staff_name}}
Chengdu Journeys`,
  ),
  t(
    'B',
    4,
    '解释司机与专业导游的区别',
    'zh',
    '司机和专业导游有什么区别？',
    `您好 {{client_name}}：

很多客人会问：司机是不是导游？

- 我们的英文司机负责安全驾驶、把控当天时间、协助路上的实际事务，也会分享一些当地经验，但不是持证专业导游。
- 专业英文导游可以单独安排（按天或全程），可用性和费用需提前确认。如果要去需要深入讲解的文化景点，建议另配导游。

如果不另请导游，您的报价不会变化；需要导游时，我们会在书面报价中补充。

祝好，
{{staff_name}}
Chengdu Journeys 成都旅程`,
  ),

  // ---------- C. Follow-up ----------
  t(
    'C',
    1,
    'First follow-up after quotation',
    'en',
    'Any questions about your Sichuan quotation?',
    `Hi {{client_name}},

I wanted to check that you received the quotation for {{destination}} ({{travel_dates}}). Is there anything you'd like me to explain or adjust — the route, the vehicle, the number of days or the price breakdown?

If you're comparing options, I'm happy to send a shorter or longer version so you can see the difference side by side.

Best regards,
{{staff_name}}
Chengdu Journeys`,
  ),
  t(
    'C',
    1,
    '报价后第一次跟进',
    'zh',
    '关于四川行程报价，有任何疑问吗？',
    `您好 {{client_name}}：

想确认您是否收到 {{destination}}（{{travel_dates}}）的报价。有没有需要我解释或调整的地方——路线、车辆、天数或费用构成？

如果您正在比较不同方案，我也可以发一份更短或更长的版本，方便您对比。

祝好，
{{staff_name}}
Chengdu Journeys 成都旅程`,
  ),
  t(
    'C',
    2,
    'Client is unsure',
    'en',
    'Still deciding? Take your time',
    `Hi {{client_name}},

No problem at all if you're still deciding. A few things that might help:

- The quotation is valid until {{valid_until}}; after that I can re-check availability and send an updated version.
- If the budget or the number of days is the sticking point, tell me and I'll suggest a version that fits.
- If you'd rather wait until your flights are confirmed, I'll keep your notes on file and follow up then.

Just let me know what would be most useful.

Best regards,
{{staff_name}}
Chengdu Journeys`,
  ),
  t(
    'C',
    2,
    '客户暂时不确定',
    'zh',
    '还在考虑中？不着急',
    `您好 {{client_name}}：

还在考虑完全没问题。几点信息供您参考：

- 报价有效期至 {{valid_until}}；过期后我可以重新确认车辆资源并给您更新版本。
- 如果主要顾虑是预算或天数，告诉我，我可以调整一个更合适的方案。
- 如果您想等机票确认后再定，我会把您的需求记录下来，到时候再联系您。

需要我做什么，直接告诉我即可。

祝好，
{{staff_name}}
Chengdu Journeys 成都旅程`,
  ),
  t(
    'C',
    3,
    'No reply from client',
    'en',
    'Just checking in — Chengdu Journeys',
    `Hi {{client_name}},

I know things get busy, so this is a gentle check-in on your Sichuan trip plan for {{travel_dates}}.

If your plans have changed, or you've decided to book elsewhere, just let me know and I'll close the file — no hard feelings. If you're still interested, I'm here to help with the next step.

Best regards,
{{staff_name}}
Chengdu Journeys`,
  ),
  t(
    'C',
    3,
    '客户没有回复',
    'zh',
    '简单问候一下——成都旅程',
    `您好 {{client_name}}：

知道您平时很忙，这里只是轻轻跟进一下您 {{travel_dates}} 的四川行程计划。

如果计划有变，或者您已经选择了其他安排，告诉我一声即可，我会把资料归档，不会打扰您。如果仍然有兴趣，我随时可以帮您推进下一步。

祝好，
{{staff_name}}
Chengdu Journeys 成都旅程`,
  ),
  t(
    'C',
    4,
    'Client not booking now',
    'en',
    'Thanks — keep us in mind for later',
    `Hi {{client_name}},

Thank you for letting me know this isn't the right time to book. I've noted your preferences and dates on file.

Whenever you're ready to plan again, just reply to this message and I'll pick up where we left off. In the meantime, our guides at chengdujourneys.com are there if you want to read more about routes and seasons.

Wishing you a good trip ahead.

Best regards,
{{staff_name}}
Chengdu Journeys`,
  ),
  t(
    'C',
    4,
    '客户暂时不预订',
    'zh',
    '感谢告知，欢迎以后再来',
    `您好 {{client_name}}：

感谢您告知目前暂时不预订。我已经把您的偏好和日期记录在案。

以后您准备重新规划时，直接回复这条消息即可，我会接着之前的进度继续。这期间如果想了解路线和季节信息，可以看看 chengdujourneys.com 上的指南。

祝您接下来的行程愉快。

祝好，
{{staff_name}}
Chengdu Journeys 成都旅程`,
  ),

  // ---------- D. Booking ----------
  t(
    'D',
    1,
    'Booking confirmation',
    'en',
    'Booking confirmed — {{destination}}, {{travel_dates}}',
    `Hi {{client_name}},

Your booking with Chengdu Journeys is confirmed. Summary:

- Trip: {{destination}}
- Dates: {{travel_dates}}
- Travellers: {{party_size}}
- Vehicle: {{vehicle}}
- Confirmed total: {{currency}} {{total_price}}

Your written quotation forms part of this confirmation, including what is and is not included, and the insurance and cancellation terms stated there. If any detail above looks wrong, please tell me today so I can correct it.

Best regards,
{{staff_name}}
Chengdu Journeys`,
  ),
  t(
    'D',
    1,
    '预订确认',
    'zh',
    '预订已确认——{{destination}}，{{travel_dates}}',
    `您好 {{client_name}}：

您在 Chengdu Journeys 的预订已确认。概要如下：

- 行程：{{destination}}
- 日期：{{travel_dates}}
- 人数：{{party_size}}
- 车辆：{{vehicle}}
- 确认总价：{{currency}} {{total_price}}

您的书面报价是本确认的一部分，其中列明了包含与不包含项目，以及保险和取消条款。如果以上任何信息有误，请今天告诉我，以便更正。

祝好，
{{staff_name}}
Chengdu Journeys 成都旅程`,
  ),
  t(
    'D',
    2,
    'Payment confirmation',
    'en',
    'Payment received — thank you',
    `Hi {{client_name}},

We've received your payment of {{currency}} {{amount_paid}} towards your trip ({{destination}}, {{travel_dates}}).

Outstanding balance: {{currency}} {{amount_due}}, due as stated in your written quotation. I'll send a receipt on request.

Thank you — your booking remains confirmed as per our previous message.

Best regards,
{{staff_name}}
Chengdu Journeys`,
  ),
  t(
    'D',
    2,
    '付款确认',
    'zh',
    '已收到款项，感谢',
    `您好 {{client_name}}：

我们已收到您为行程（{{destination}}，{{travel_dates}}）支付的 {{currency}} {{amount_paid}}。

剩余应付：{{currency}} {{amount_due}}，付款时间以书面报价中的约定为准。如需收据请告诉我。

感谢您的付款，您的预订继续按之前确认的内容生效。

祝好，
{{staff_name}}
Chengdu Journeys 成都旅程`,
  ),
  t(
    'D',
    3,
    'Pre-trip reminder',
    'en',
    'Your trip starts soon — what to prepare',
    `Hi {{client_name}},

Your trip to {{destination}} starts on {{travel_dates}}. A few reminders:

- Your driver's name and phone number will be shared before pickup.
- Pickup is from your downtown Chengdu hotel, as confirmed in your quote — please send the hotel name and address if you haven't already.
- Altitude: some places on this route are high (Tagong is around 3,700 m). Bring warm layers, sun protection and any personal medication; take the first day slowly.
- Weather and road conditions can change in the mountains. If a pass is closed or conditions are unsafe, we'll adjust the day's plan with you.

Best regards,
{{staff_name}}
Chengdu Journeys`,
  ),
  t(
    'D',
    3,
    '出行前提醒',
    'zh',
    '出行临近——请提前准备这些',
    `您好 {{client_name}}：

您 {{travel_dates}} 前往 {{destination}} 的行程即将开始。几点提醒：

- 司机的姓名和电话会在出发前发给您。
- 接送地点为成都市区酒店（以报价确认为准）——如果还没发我酒店名称和地址，请补发一下。
- 海拔：这条线路部分地点海拔较高（塔公约 3,700 米）。请带保暖衣物、防晒用品和个人常用药品，第一天放慢节奏。
- 山区天气和路况会变化。如果垭口封闭或路况不安全，我们会和您一起调整当天安排。

祝好，
{{staff_name}}
Chengdu Journeys 成都旅程`,
  ),
  t(
    'D',
    4,
    'Meeting point and contact',
    'en',
    'Pickup details and your contact for the day',
    `Hi {{client_name}},

Here are your pickup details:

- Date and time: {{travel_dates}}
- Pickup point: {{meeting_point}}
- Driver: {{driver_name}} — {{driver_phone}}
- Your contact at Chengdu Journeys: {{staff_name}} — WhatsApp +86 136 2569 8844

Please be ready a few minutes early. If you can't find the vehicle, call or WhatsApp the driver first, then message me.

Best regards,
{{staff_name}}
Chengdu Journeys`,
  ),
  t(
    'D',
    4,
    '集合地点和联系人',
    'zh',
    '接送信息与当天联系人',
    `您好 {{client_name}}：

以下是您的接送信息：

- 日期与时间：{{travel_dates}}
- 接送地点：{{meeting_point}}
- 司机：{{driver_name}} — {{driver_phone}}
- 成都旅程联系人：{{staff_name}} — WhatsApp +86 136 2569 8844

请提前几分钟准备好。如果找不到车辆，请先电话或 WhatsApp 联系司机，再联系我。

祝好，
{{staff_name}}
Chengdu Journeys 成都旅程`,
  ),
  t(
    'D',
    5,
    'Weather and road conditions',
    'en',
    'Change to today\'s plan — weather / road conditions',
    `Hi {{client_name}},

We're watching the weather and road reports for {{destination}} today. Because of {{condition}}, we suggest changing today's plan as follows:

- Original plan: {{original_plan}}
- Suggested change: {{new_plan}}

Your safety comes first. Any cost difference will be explained in writing before you decide, and your booking terms remain unchanged. Please confirm you're happy with the change, or tell me if you'd prefer another option.

Best regards,
{{staff_name}}
Chengdu Journeys`,
  ),
  t(
    'D',
    5,
    '天气及路况变化',
    'zh',
    '今日行程调整——天气/路况变化',
    `您好 {{client_name}}：

我们正在关注 {{destination}} 今天的天气和路况。受{{condition}}影响，建议将今日安排调整如下：

- 原计划：{{original_plan}}
- 建议调整为：{{new_plan}}

安全第一。如有费用差异，我们会在您决定前以书面说明；您的预订条款保持不变。请确认是否接受调整，或告诉我您更倾向哪种方案。

祝好，
{{staff_name}}
Chengdu Journeys 成都旅程`,
  ),

  // ---------- E. After the trip ----------
  t(
    'E',
    1,
    'Thank-you after trip',
    'en',
    'Thank you for travelling with Chengdu Journeys',
    `Hi {{client_name}},

Thank you for travelling with us to {{destination}} — we hope you got home safely and that the trip gave you good memories.

If anything about the trip needs attention, just reply and let me know. Otherwise, enjoy the rest of your week.

Warm regards,
{{staff_name}}
Chengdu Journeys`,
  ),
  t(
    'E',
    1,
    '感谢客户',
    'zh',
    '感谢您选择 Chengdu Journeys',
    `您好 {{client_name}}：

感谢您和我们一起前往 {{destination}}——希望您已平安到家，也收获了一段美好的回忆。

如果行程中有任何需要跟进的事，直接回复告诉我就好。没有的话，祝您接下来一周愉快。

祝好，
{{staff_name}}
Chengdu Journeys 成都旅程`,
  ),
  t(
    'E',
    2,
    'Ask about the experience',
    'en',
    'How was your trip to {{destination}}?',
    `Hi {{client_name}},

It's been a few days since your trip to {{destination}} — how was it? Is there anything you especially enjoyed, or anything you think we could have done better?

Your honest feedback helps us improve for future guests. A short reply is more than enough.

Warm regards,
{{staff_name}}
Chengdu Journeys`,
  ),
  t(
    'E',
    2,
    '询问行程体验',
    'zh',
    '您的 {{destination}} 之行体验如何？',
    `您好 {{client_name}}：

您去 {{destination}} 的行程已经结束几天了——体验怎么样？有没有特别喜欢的地方，或者觉得我们可以做得更好的地方？

您真实的反馈能帮助我们为之后的客人做得更好。简单回复几句就很好。

祝好，
{{staff_name}}
Chengdu Journeys 成都旅程`,
  ),
  t(
    'E',
    3,
    'Review invitation',
    'en',
    'Would you leave us an honest review?',
    `Hi {{client_name}},

Thank you again for travelling with Chengdu Journeys to {{destination}}. If you have a couple of minutes, an honest review would help other travellers decide whether our trips are right for them.

You can leave a review here: {{review_link}}

Please only share what you genuinely experienced — a short note about the trip is perfect, and there's no need to write anything you don't feel. Whether or not you leave a review, thank you for choosing us.

Warm regards,
{{staff_name}}
Chengdu Journeys`,
  ),
  t(
    'E',
    3,
    '邀请评价',
    'zh',
    '愿意留下一条真实的评价吗？',
    `您好 {{client_name}}：

再次感谢您选择 Chengdu Journeys 前往 {{destination}}。如果您方便花两分钟，一条真实的评价会帮助其他旅行者判断我们的行程是否适合他们。

您可以在这里评价：{{review_link}}

请只分享您真实的体验——简单说说行程感受就很好，不需要写任何言不由衷的内容。无论您是否评价，都感谢您选择我们。

祝好，
{{staff_name}}
Chengdu Journeys 成都旅程`,
  ),
  t(
    'E',
    4,
    'One-time review reminder',
    'en',
    'A gentle reminder about your review',
    `Hi {{client_name}},

Just a one-time reminder in case you'd still like to leave a review about your trip to {{destination}}: {{review_link}}

If you'd rather not, no problem at all — just reply "no thanks" and I won't ask again. Thank you again for travelling with us.

Warm regards,
{{staff_name}}
Chengdu Journeys`,
  ),
  t(
    'E',
    4,
    '一次性评价提醒',
    'zh',
    '关于评价的一次性提醒',
    `您好 {{client_name}}：

这是一次性提醒，如果您仍愿意为 {{destination}} 的行程留下评价，可以在这里填写：{{review_link}}

如果不方便，也完全没关系——直接回复“不需要”即可，我不会再提。再次感谢您选择我们。

祝好，
{{staff_name}}
Chengdu Journeys 成都旅程`,
  ),
  t(
    'E',
    5,
    'Close after review declined',
    'en',
    'Thank you — no further reminders',
    `Hi {{client_name}},

Thank you for letting me know — I've noted that you'd prefer not to leave a review, and I won't send any further reminders.

It was a pleasure arranging your trip to {{destination}}. If you ever need help with a future trip to Sichuan, just get in touch.

Warm regards,
{{staff_name}}
Chengdu Journeys`,
  ),
  t(
    'E',
    5,
    '客户拒绝评价后的结束回复',
    'zh',
    '感谢告知——不会再提醒',
    `您好 {{client_name}}：

感谢告知——我已记录您暂时不评价，之后不会再发送任何提醒。

很高兴为您安排这次 {{destination}} 的行程。以后如果再来四川需要帮忙，随时联系我。

祝好，
{{staff_name}}
Chengdu Journeys 成都旅程`,
  ),

  // ---------- F. Complaints ----------
  t(
    'F',
    1,
    'Complaint received',
    'en',
    'We have received your message',
    `Hi {{client_name}},

Thank you for telling us about this, and I'm sorry you had this experience. I've logged your message and it is being reviewed today.

I'd like to make sure I understand the facts correctly. I'll come back to you within 24 hours with a clear next step, and a manager at Chengdu Journeys will also review the case.

Best regards,
{{staff_name}}
Chengdu Journeys`,
  ),
  t(
    'F',
    1,
    '收到投诉',
    'zh',
    '我们已收到您的反馈',
    `您好 {{client_name}}：

感谢您告诉我们这件事，也为您这次不好的体验感到抱歉。我已记录您的反馈，今天会安排核查。

我想先确保把事实了解清楚。24 小时内我会给您明确的下一步处理意见，同时 Chengdu Journeys 的负责人也会复核这件事。

祝好，
{{staff_name}}
Chengdu Journeys 成都旅程`,
  ),
  t(
    'F',
    2,
    'Express apology',
    'en',
    'Our apology',
    `Hi {{client_name}},

I'm sorry about what happened during your trip. This is not the standard we want for our guests, and I understand why you're upset.

We are taking this seriously. Before I propose how to put things right, I'd like to confirm a few details with you so that our response is fair and accurate.

Thank you for your patience.

Best regards,
{{staff_name}}
Chengdu Journeys`,
  ),
  t(
    'F',
    2,
    '表达歉意',
    'zh',
    '向您致歉',
    `您好 {{client_name}}：

对于您行程中发生的情况，我深表歉意。这不是我们希望给客人的体验，也理解您的不满。

我们对此非常重视。在提出补救方案之前，我想先和您核对几个细节，以确保处理方式公正、准确。

感谢您的耐心。

祝好，
{{staff_name}}
Chengdu Journeys 成都旅程`,
  ),
  t(
    'F',
    3,
    'Collect facts',
    'en',
    'Could you help us with a few details?',
    `Hi {{client_name}},

To investigate properly, could you confirm the following when you have a moment?

1. Date and time of the incident
2. Where it happened (place / stop / vehicle)
3. What happened, in your own words
4. Who was involved (driver, guide, hotel, other)
5. Any photos, receipts or messages that may help
6. What outcome you would consider fair

You can reply here or send documents by email to info@chengdujourneys.com. We will keep your information private and use it only to review this case.

Best regards,
{{staff_name}}
Chengdu Journeys`,
  ),
  t(
    'F',
    3,
    '收集事实',
    'zh',
    '可以请您补充几个细节吗？',
    `您好 {{client_name}}：

为了认真核查，方便时请您确认以下信息：

1. 事情发生的日期和时间
2. 发生地点（地点/停靠点/车辆）
3. 用您的话描述经过
4. 涉及人员（司机、导游、酒店或其他）
5. 可能有助于核查的照片、收据或聊天记录
6. 您认为合理的处理结果

您可以直接在这里回复，也可以把材料发到 info@chengdujourneys.com。您的信息我们会保密，仅用于本次核查。

祝好，
{{staff_name}}
Chengdu Journeys 成都旅程`,
  ),
  t(
    'F',
    4,
    'Escalate to manager',
    'en',
    'Your case has been passed to our manager',
    `Hi {{client_name}},

Thank you for the details. I've passed your case to our manager, who will review it personally and reply to you by {{follow_up_date}}.

Your booking file and the facts you provided are attached to the case, so you won't need to repeat yourself. If anything urgent comes up in the meantime, you can still message me directly.

Best regards,
{{staff_name}}
Chengdu Journeys`,
  ),
  t(
    'F',
    4,
    '转交负责人',
    'zh',
    '您的情况已转交负责人',
    `您好 {{client_name}}：

感谢您提供的细节。我已将您的情况转交给负责人，他/她会亲自复核，并在 {{follow_up_date}} 前回复您。

您的订单资料和提供的经过都已附在案卷中，不需要您重复说明。期间如有紧急事项，仍可直接联系我。

祝好，
{{staff_name}}
Chengdu Journeys 成都旅程`,
  ),
  t(
    'F',
    5,
    'Reply after resolution',
    'en',
    'How we are resolving your case',
    `Hi {{client_name}},

Thank you for your patience while we reviewed what happened. Here is what we found and what we will do:

- What happened: {{finding}}
- What we will do: {{resolution}}
- Timeline: {{resolution_timeline}}

We're sorry again for the inconvenience. If you have questions about this outcome, reply to this message and we'll respond within two working days.

Best regards,
{{staff_name}}
Chengdu Journeys`,
  ),
  t(
    'F',
    5,
    '问题解决后的回复',
    'zh',
    '关于您反馈问题的处理结果',
    `您好 {{client_name}}：

感谢您在我们核查期间的耐心等待。以下是核查结果与我们的处理方式：

- 核查情况：{{finding}}
- 处理方式：{{resolution}}
- 时间安排：{{resolution_timeline}}

再次为给您带来的不便致歉。如对处理结果有疑问，直接回复本消息，我们会在两个工作日内答复。

祝好，
{{staff_name}}
Chengdu Journeys 成都旅程`,
  ),
];
