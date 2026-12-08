import json, collections, io, os

BASE = r'C:/Users/NINGMEI/tibetan-in-sichuan/messages'

R4 = {
 'zh': {
  "name": "包车 · 一天起",
  "tagline": "一台车、一位英文司机，路怎么走你说了算",
  "duration": "1 天起 · 按天计",
  "tier": "包车",
  "pricing": "¥1,200 / 天",
  "meetingPoint": "成都市区任意酒店",
  "meetingTime": "出发时间你定",
  "description": "包一台车，一天 1,200 元。车辆、英文司机、油费、过路费、保险都在里头。每天 300 公里或 9 小时以内不加价——都江堰、青城山、四姑娘山、丹巴、新都桥、色达，方向你定，路边想停就停。2–4 人配 SUV，5–6 人配商务车，同一个价。",
  "highlights": [
    "一台车只服务你们一行人",
    "每天 300 公里 / 9 小时以内不加价",
    "英文司机，路上能聊能问",
    "成都市区酒店门口接送"
  ],
  "itinerary": [
    {"title": "酒店接人", "duration": "08:00", "desc": "出发前一晚确认时间。司机到酒店门口接你，行李放后备箱。"},
    {"title": "在路上", "duration": "上午", "desc": "按你定的方向走。想停车拍照、进村喝茶、绕去看一座寺，说一声就停。"},
    {"title": "午饭", "duration": "中午", "desc": "司机带你去本地人吃的馆子，或者你自己挑。餐费不含在车费里。"},
    {"title": "送到落脚点", "duration": "傍晚", "desc": "送你到当晚的酒店，确认第二天的出发时间。当天的 300 公里 / 9 小时用完为止。"}
  ],
  "includes": [
    "车辆：2–4 人 SUV，5–6 人商务车",
    "英文司机",
    "油费",
    "过路费、过桥费",
    "车辆与乘客保险",
    "每天 300 公里或 9 小时（以先到者为准）",
    "成都市区酒店上门接送"
  ],
  "excludes": [
    "住宿与餐费",
    "景点门票",
    "多日行程中司机的食宿",
    "超出 300 公里 / 9 小时的部分（出发前说明，按实际另议）",
    "小费（自愿）"
  ],
  "priceNote": "按车计价，不按人算——一车一天 1,200 元，2–6 人同价。多日行程按天累加，出发前一次性确认总价。已含保险。",
  "groupSize": "1–6 人（按人数配车）",
  "hotelStandard": "不含住宿——需要的话我们按你的预算代订",
  "cancellation": ["出发前 6 天及以上：全额退款", "出发前 2–6 天：退款 50%", "不足 2 天：不予退款"],
  "priceTiers": [
    {"days": "1", "label": "1 天", "price": "¥1,200", "note": "都江堰、青城山、街子古镇"},
    {"days": "3", "label": "3 天", "price": "¥3,600", "note": "四姑娘山、丹巴、新都桥"},
    {"days": "5", "label": "5 天", "price": "¥6,000", "note": "川西环线，含色达或稻城"}
  ],
  "priceHead": "按天计价",
  "itineraryHead": "包车的一天",
  "faq": [
    {"q": "300 公里怎么算？", "a": "按当天实际跑的里程算：从酒店接上你开始，到晚上送你到酒店为止。市区周边一天通常 150–250 公里，去都江堰、青城山、街子古镇都够。"},
    {"q": "超过 300 公里或 9 小时呢？", "a": "提前说明就行，没有隐藏收费。出发前把大概路线告诉我们，超出的部分按实际里程和时间另议，写进确认单，路上不临时加价。"},
    {"q": "司机真的说英语吗？", "a": "是。路线、时间、吃饭住宿都能用英语沟通。他不做景点讲解——需要深度讲解可以另配向导。"},
    {"q": "1,200 里含什么？", "a": "车辆、英文司机、油费、过路费和过桥费、车辆与乘客保险。门票、餐费、住宿不含。"},
    {"q": "临时改路线可以吗？", "a": "当天改方向、加一个停靠点，只要还在 300 公里 / 9 小时内，不加钱。整条路线大改请提前一天说，司机要重新安排。"},
    {"q": "多日行程司机住哪？", "a": "司机自己解决。多日行程中他的食宿由客人承担，或者我们按天折进总价——出发前一起定下来。"}
  ]
 },
 'en': {
  "name": "Private Charter — by the day",
  "tagline": "One car, one English-speaking driver, your route",
  "duration": "From 1 day · priced daily",
  "tier": "Charter",
  "pricing": "¥1,200 / day",
  "meetingPoint": "Any hotel in downtown Chengdu",
  "meetingTime": "Whenever you like",
  "description": "A car and a driver for ¥1,200 a day. Vehicle, English-speaking driver, fuel, tolls and insurance included. Up to 300 km or 9 hours a day with no surcharge — Dujiangyan, Qingcheng Shan, Siguniang Shan, Danba, Xinduqiao, Seda: you pick the direction, and the car stops when you ask. 2–4 people get an SUV, 5–6 a van, at the same price.",
  "highlights": [
    "The car is yours for the day",
    "300 km / 9 hours included, no surcharge",
    "A driver you can actually talk to",
    "Door to door from your Chengdu hotel"
  ],
  "itinerary": [
    {"title": "Hotel pickup", "duration": "08:00", "desc": "We confirm the time the night before. The driver waits at your hotel door; bags go in the back."},
    {"title": "On the road", "duration": "Morning", "desc": "You set the direction. A photo stop, a village tea house, a temple you spotted from the road — say so and the car stops."},
    {"title": "Lunch", "duration": "Midday", "desc": "The driver takes you where locals eat, or you pick your own place. Meals are not part of the car price."},
    {"title": "Drop-off", "duration": "Evening", "desc": "He drops you at tonight's hotel and confirms tomorrow's start. The day runs until your 300 km or 9 hours are used."}
  ],
  "includes": [
    "Vehicle — SUV for 2–4, van for 5–6",
    "English-speaking driver",
    "Fuel",
    "Tolls and bridge fees",
    "Vehicle and passenger insurance",
    "300 km or 9 hours per day, whichever comes first",
    "Pickup and drop-off at any downtown Chengdu hotel"
  ],
  "excludes": [
    "Accommodation and meals",
    "Entrance tickets",
    "Driver's food and lodging on multi-day trips",
    "Anything beyond 300 km / 9 hours (agreed before departure, billed on actuals)",
    "Tips (optional)"
  ],
  "priceNote": "Priced per car, not per person — ¥1,200 a day for 1–6 guests. Multi-day trips add up by the day and the total is confirmed before you leave. Insurance included.",
  "groupSize": "1–6 guests (vehicle matched to group size)",
  "hotelStandard": "Not included — we can book it to your budget",
  "cancellation": ["6 days or more before departure: full refund", "2–6 days before departure: 50% refund", "Under 2 days: no refund"],
  "priceTiers": [
    {"days": "1", "label": "1 day", "price": "¥1,200", "note": "Dujiangyan, Qingcheng Shan, Jiezi"},
    {"days": "3", "label": "3 days", "price": "¥3,600", "note": "Siguniang Shan, Danba, Xinduqiao"},
    {"days": "5", "label": "5 days", "price": "¥6,000", "note": "Full western Sichuan loop, Seda or Daocheng"}
  ],
  "priceHead": "Per day",
  "itineraryHead": "A charter day, hour by hour",
  "faq": [
    {"q": "How is the 300 km counted?", "a": "By the distance actually driven that day, from hotel pickup to hotel drop-off. Around Chengdu a normal day is 150–250 km, which covers Dujiangyan, Qingcheng Shan and Jiezi."},
    {"q": "What if we go over 300 km or 9 hours?", "a": "Tell us in advance and there is no hidden charge. We agree the rough route before departure; the excess is billed on actual distance and time and written into the confirmation — not sprung on you mid-road."},
    {"q": "Does the driver really speak English?", "a": "Yes — route, timing, meals and hotels are all fine in English. He does not guide at sights; if you want commentary we can add a guide."},
    {"q": "What does ¥1,200 include?", "a": "The car, an English-speaking driver, fuel, tolls and bridge fees, and vehicle plus passenger insurance. Tickets, meals and accommodation are not included."},
    {"q": "Can we change the route on the day?", "a": "Change direction or add a stop as long as you stay inside 300 km / 9 hours, at no extra cost. A whole new route needs a day's notice so the driver can replan."},
    {"q": "Where does the driver sleep on multi-day trips?", "a": "He arranges his own room. On multi-day trips his food and lodging are covered by the guests, or folded into the daily rate — agreed before you leave."}
  ]
 },
 'es': {
  "name": "Coche con conductor, por días",
  "tagline": "Un coche, un conductor que habla inglés y la ruta que tú decidas",
  "duration": "Desde 1 día · tarifa diaria",
  "tier": "Chárter",
  "pricing": "¥1.200 / día",
  "meetingPoint": "Cualquier hotel del centro de Chengdú",
  "meetingTime": "La hora que prefieras",
  "description": "Un coche y un conductor por ¥1.200 al día. Vehículo, conductor que habla inglés, combustible, peajes y seguro incluidos. Hasta 300 km o 9 horas al día sin recargo: Dujiangyan, Qingcheng Shan, Siguniang Shan, Danba, Xinduqiao o Seda. Tú eliges la dirección y el coche para donde quieras. De 2 a 4 personas viajan en SUV; de 5 a 6, en furgoneta. Mismo precio.",
  "highlights": [
    "El coche es solo para tu grupo",
    "300 km / 9 horas al día sin recargo",
    "Un conductor con el que puedes hablar",
    "Recogida y regreso en tu hotel de Chengdú"
  ],
  "itinerary": [
    {"title": "Recogida en el hotel", "duration": "08:00", "desc": "Confirmamos la hora la noche anterior. El conductor te espera en la puerta y las maletas van en el maletero."},
    {"title": "En la carretera", "duration": "Mañana", "desc": "Tú marcas la dirección. ¿Una foto, una casa de té en el pueblo, un templo que viste de lejos? Lo dices y el coche para."},
    {"title": "Comida", "duration": "Mediodía", "desc": "El conductor te lleva a donde come la gente del lugar, o eliges tú. La comida no está incluida en el precio del coche."},
    {"title": "Llegada", "duration": "Tarde", "desc": "Te deja en el hotel y confirma la salida del día siguiente. La jornada dura hasta agotar los 300 km o las 9 horas."}
  ],
  "includes": [
    "Vehículo: SUV para 2–4, furgoneta para 5–6",
    "Conductor que habla inglés",
    "Combustible",
    "Peajes y pontazgos",
    "Seguro del vehículo y de los pasajeros",
    "300 km o 9 horas al día, lo que llegue primero",
    "Recogida y regreso en cualquier hotel del centro de Chengdú"
  ],
  "excludes": [
    "Alojamiento y comidas",
    "Entradas a monumentos",
    "Comida y alojamiento del conductor en viajes de varios días",
    "Lo que exceda 300 km / 9 horas (acordado antes de salir, según consumo real)",
    "Propinas (opcionales)"
  ],
  "priceNote": "El precio es por coche, no por persona: ¥1.200 al día para 1–6 pasajeros. Los viajes de varios días se suman por jornada y el total se confirma antes de salir. Seguro incluido.",
  "groupSize": "1–6 pasajeros (vehículo según el grupo)",
  "hotelStandard": "No incluido: te lo reservamos según tu presupuesto",
  "cancellation": ["6 días o más antes de la salida: reembolso completo", "2–6 días antes de la salida: 50% de reembolso", "Menos de 2 días: sin reembolso"],
  "priceTiers": [
    {"days": "1", "label": "1 día", "price": "¥1.200", "note": "Dujiangyan, Qingcheng Shan, Jiezi"},
    {"days": "3", "label": "3 días", "price": "¥3.600", "note": "Siguniang Shan, Danba, Xinduqiao"},
    {"days": "5", "label": "5 días", "price": "¥6.000", "note": "Ruta completa por el oeste de Sichuan"}
  ],
  "priceHead": "Por día",
  "itineraryHead": "Un día de chárter, hora a hora",
  "faq": [
    {"q": "¿Cómo se cuentan los 300 km?", "a": "Por la distancia real del día, desde que te recogen hasta que te dejan en el hotel. Por la zona de Chengdú un día normal son 150–250 km: da para Dujiangyan, Qingcheng Shan y Jiezi."},
    {"q": "¿Y si pasamos de 300 km o 9 horas?", "a": "Avísanos antes y no hay cargo oculto. Acordamos la ruta aproximada antes de salir, el exceso se cobra según distancia y tiempo reales y queda escrito en la confirmación."},
    {"q": "¿El conductor habla inglés de verdad?", "a": "Sí: ruta, horarios, comidas y hoteles se tratan en inglés. No hace de guía en los monumentos; si quieres explicaciones, añadimos un guía."},
    {"q": "¿Qué incluye ¥1.200?", "a": "El coche, el conductor que habla inglés, combustible, peajes y pontazgos, y seguro del vehículo y de los pasajeros. Entradas, comidas y alojamiento no van incluidos."},
    {"q": "¿Podemos cambiar la ruta el mismo día?", "a": "Sí: cambiar de dirección o añadir una parada dentro de los 300 km / 9 horas no tiene coste extra. Cambiar la ruta entera necesita avisar el día anterior."},
    {"q": "¿Dónde duerme el conductor en viajes largos?", "a": "Él se busca su habitación. En viajes de varios días su comida y alojamiento corren por cuenta de los pasajeros, o se incluyen en la tarifa diaria: lo dejamos claro antes de salir."}
  ]
 },
 'th': {
  "name": "เช่ารถพร้อมคนขับ (รายวัน)",
  "tagline": "รถคันเดียว คนขับพูดอังกฤษได้ เส้นทางคุณเลือกเอง",
  "duration": "เริ่ม 1 วัน · คิดราคารายวัน",
  "tier": "เช่าเหมา",
  "pricing": "¥1,200 / วัน",
  "meetingPoint": "โรงแรมใดก็ได้ในใจกลางเฉิงตู",
  "meetingTime": "เวลาตามที่คุณสะดวก",
  "description": "เช่ารถพร้อมคนขับวันละ ¥1,200 รวมรถ คนขับที่พูดอังกฤษได้ ค่าน้ำมัน ค่าทางด่วน และประกัน วิ่งได้ไม่เกิน 300 กิโลเมตร หรือ 9 ชั่วโมงต่อวัน โดยไม่คิดเพิ่ม — ดูเจียงหยาน ชิงเฉิงซาน ซื่อกูเนียงซาน ตันปา ซินตูเฉียว หรือเซ่อต้า คุณเลือกทิศทางเองได้ และรถจะจอดทุกครั้งที่คุณบอก 2–4 คนนั่ง SUV 5–6 คนนั่งรถตู้ ราคาเดียวกัน",
  "highlights": [
    "รถคันนี้เป็นของคุณทั้งวัน",
    "300 กม. / 9 ชม. ต่อวัน ไม่บวกเพิ่ม",
    "คนขับที่คุยด้วยได้จริง ๆ",
    "รับส่งถึงหน้าโรงแรมในเฉิงตู"
  ],
  "itinerary": [
    {"title": "รับที่โรงแรม", "duration": "08:00", "desc": "เรายืนยันเวลาก่อนหน้าหนึ่งวัน คนขับรออยู่หน้าโรงแรม กระเป๋าใส่ท้ายรถได้เลย"},
    {"title": "ระหว่างทาง", "duration": "เช้า", "desc": "คุณกำหนดทิศทางเอง อยากจอดถ่ายรูป แวะร้านน้ำชาในหมู่บ้าน หรือแวะวัดที่เห็นข้างทาง บอกได้เลย รถจะจอดให้"},
    {"title": "มื้อกลางวัน", "duration": "เที่ยง", "desc": "คนขับพาไปร้านที่คนท้องถิ่นกิน หรือคุณจะเลือกร้านเองก็ได้ ค่าอาหารไม่รวมในค่ารถ"},
    {"title": "ส่งถึงที่พัก", "duration": "เย็น", "desc": "ส่งคุณถึงโรงแรมและยืนยันเวลาออกเดินทางของวันถัดไป วันนั้นจะจบเมื่อใช้ครบ 300 กม. หรือ 9 ชม."}
  ],
  "includes": [
    "รถ: SUV สำหรับ 2–4 คน, รถตู้สำหรับ 5–6 คน",
    "คนขับที่พูดอังกฤษได้",
    "ค่าน้ำมัน",
    "ค่าทางด่วนและค่าผ่านสะพาน",
    "ประกันรถและผู้โดยสาร",
    "300 กม. หรือ 9 ชม. ต่อวัน (อย่างใดอย่างหนึ่งถึงก่อน)",
    "รับส่งถึงโรงแรมในใจกลางเฉิงตู"
  ],
  "excludes": [
    "ค่าที่พักและค่าอาหาร",
    "ค่าตั๋วเข้าชมสถานที่",
    "ค่าอาหารและที่พักของคนขับในทริปหลายวัน",
    "ส่วนที่เกิน 300 กม. / 9 ชม. (แจ้งก่อนออกเดินทาง คิดตามจริง)",
    "ทิป (ตามความสมัครใจ)"
  ],
  "priceNote": "คิดราคาต่อคัน ไม่ใช่ต่อคน — คันละ ¥1,200 ต่อวัน สำหรับ 1–6 ท่าน ทริปหลายวันคิดเพิ่มตามจำนวนวัน และยืนยันราคารวมก่อนออกเดินทาง รวมประกันแล้ว",
  "groupSize": "1–6 ท่าน (จัดรถตามจำนวนคน)",
  "hotelStandard": "ไม่รวมที่พัก — เราจองให้ได้ตามงบประมาณของคุณ",
  "cancellation": ["ยกเลิกก่อนออกเดินทาง 6 วันขึ้นไป: คืนเงินเต็มจำนวน", "ก่อนออกเดินทาง 2–6 วัน: คืนเงิน 50%", "น้อยกว่า 2 วัน: ไม่คืนเงิน"],
  "priceTiers": [
    {"days": "1", "label": "1 วัน", "price": "¥1,200", "note": "ดูเจียงหยาน ชิงเฉิงซาน เจี้ยจื่อ"},
    {"days": "3", "label": "3 วัน", "price": "¥3,600", "note": "ซื่อกูเนียงซาน ตันปา ซินตูเฉียว"},
    {"days": "5", "label": "5 วัน", "price": "¥6,000", "note": "เส้นทางรอบภาคตะวันตกของเสฉวน"}
  ],
  "priceHead": "ต่อวัน",
  "itineraryHead": "หนึ่งวันของการเช่าเหมา",
  "faq": [
    {"q": "นับ 300 กิโลเมตรอย่างไร?", "a": "นับจากระยะที่วิ่งจริงในวันนั้น ตั้งแต่รับที่โรงแรมจนส่งกลับโรงแรม แถวเฉิงตูวันปกติอยู่ที่ 150–250 กม. ไปดูเจียงหยาน ชิงเฉิงซาน หรือเจี้ยจื่อได้สบาย"},
    {"q": "ถ้าเกิน 300 กม. หรือ 9 ชม. ล่ะ?", "a": "แจ้งล่วงหน้าได้เลย ไม่มีค่าใช้จ่ายแอบแฝง เราตกลงเส้นทางคร่าว ๆ ก่อนออกเดินทาง ส่วนที่เกินคิดตามระยะและเวลาจริง และเขียนไว้ในใบยืนยัน"},
    {"q": "คนขับพูดอังกฤษได้จริงไหม?", "a": "ได้ ทั้งเส้นทาง เวลา มื้ออาหาร และที่พักคุยเป็นภาษาอังกฤษได้ แต่เขาไม่บรรยายในสถานที่ท่องเที่ยว ถ้าต้องการคำอธิบายเราเพิ่มไกด์ให้ได้"},
    {"q": "¥1,200 รวมอะไรบ้าง?", "a": "รวมรถ คนขับที่พูดอังกฤษได้ ค่าน้ำมัน ค่าทางด่วนและสะพาน และประกันรถกับผู้โดยสาร ไม่รวมตั๋วเข้าชม อาหาร และที่พัก"},
    {"q": "เปลี่ยนเส้นทางระหว่างวันได้ไหม?", "a": "ได้ ถ้าเปลี่ยนทิศทางหรือเพิ่มจุดแวะแต่ยังอยู่ใน 300 กม. / 9 ชม. ไม่คิดเพิ่ม ถ้าเปลี่ยนเส้นทางทั้งหมดรบกวนแจ้งล่วงหน้าหนึ่งวัน"},
    {"q": "ทริปหลายวันคนขับนอนที่ไหน?", "a": "คนขับจัดการที่พักเอง ในทริปหลายวันค่าอาหารและที่พักของคนขับเป็นของผู้โดยสาร หรือบวกเข้าค่าเช่ารายวัน — ตกลงกันก่อนออกเดินทาง"}
  ]
 }
}

CH = {
 'zh': {
  "eyebrow": "包车 · Private Charter",
  "title": "只包一台车，路自己定。",
  "lead": "一天 1,200 元，一台车、一位英文司机，油费、过路费和保险都在里头。每天 300 公里或 9 小时以内，不加价。",
  "priceLabel": "每车 · 每天",
  "price": "¥1,200",
  "note": "2–4 人 SUV，5–6 人商务车，同价。多日行程按天累加。",
  "facts": ["300 公里 / 9 小时 每天", "英文司机", "油费 · 过路费 · 保险", "成都酒店门口接送"],
  "cta": "包车怎么走"
 },
 'en': {
  "eyebrow": "Private Charter",
  "title": "One car. Your route.",
  "lead": "¥1,200 a day buys the car, an English-speaking driver, fuel, tolls and insurance. Up to 300 km or 9 hours a day, with no surcharge.",
  "priceLabel": "Per car · per day",
  "price": "¥1,200",
  "note": "SUV for 2–4, van for 5–6, same price. Multi-day trips add up by the day.",
  "facts": ["300 km / 9 hours a day", "English-speaking driver", "Fuel, tolls, insurance", "Hotel pickup in Chengdu"],
  "cta": "How the charter works"
 },
 'es': {
  "eyebrow": "Chárter privado",
  "title": "Un coche. Tu ruta.",
  "lead": "¥1.200 al día incluyen el coche, un conductor que habla inglés, combustible, peajes y seguro. Hasta 300 km o 9 horas al día, sin recargo.",
  "priceLabel": "Por coche · por día",
  "price": "¥1.200",
  "note": "SUV para 2–4, furgoneta para 5–6, mismo precio. Los días se suman.",
  "facts": ["300 km / 9 h al día", "Conductor en inglés", "Combustible, peajes, seguro", "Recogida en tu hotel"],
  "cta": "Cómo funciona el chárter"
 },
 'th': {
  "eyebrow": "เช่ารถพร้อมคนขับ",
  "title": "รถคันเดียว เส้นทางของคุณ",
  "lead": "วันละ ¥1,200 รวมรถ คนขับที่พูดอังกฤษได้ ค่าน้ำมัน ค่าทางด่วน และประกัน วิ่งได้ 300 กม. หรือ 9 ชม. ต่อวัน ไม่บวกเพิ่ม",
  "priceLabel": "ต่อคัน · ต่อวัน",
  "price": "¥1,200",
  "note": "2–4 คนใช้ SUV 5–6 คนใช้รถตู้ ราคาเดียวกัน ทริปหลายวันบวกตามจำนวนวัน",
  "facts": ["300 กม. / 9 ชม. ต่อวัน", "คนขับพูดอังกฤษ", "น้ำมัน ทางด่วน ประกัน", "รับส่งที่โรงแรมในเฉิงตู"],
  "cta": "ดูรายละเอียดการเช่า"
 }
}

for loc in ['zh', 'en', 'es', 'th']:
    path = f'{BASE}/{loc}.json'
    with io.open(path, encoding='utf-8') as f:
        d = json.load(f, object_pairs_hook=collections.OrderedDict)

    # 重建 routes，把 route4 插在 route3 之后
    new_routes = collections.OrderedDict()
    for k, v in d['routes'].items():
        new_routes[k] = v
        if k == 'route3':
            new_routes['route4'] = collections.OrderedDict(R4[loc])
    d['routes'] = new_routes

    # charter 板块放在 routes 之后
    out = collections.OrderedDict()
    for k, v in d.items():
        out[k] = v
        if k == 'routes':
            out['charter'] = collections.OrderedDict(CH[loc])
    d = out

    with io.open(path, 'w', encoding='utf-8', newline='\n') as f:
        json.dump(d, f, ensure_ascii=False, indent=2)
        f.write('\n')
    print(loc, 'ok', 'route4 keys:', len(d['routes']['route4']))
