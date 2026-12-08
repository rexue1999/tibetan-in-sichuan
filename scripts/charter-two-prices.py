#!/usr/bin/env python3
"""Two vehicles, two prices.

The charter was quoted at one flat ¥1,200 for both the SUV and the van. It is
now ¥1,200 for the 5-seat SUV and ¥1,500 for the 7-seat van, and the driver's
food and lodging on multi-day trips moved from "excluded" to "included".

That flips three things that are easy to get out of sync: the band's price
block (one number -> two rates), the price table on the detail page (day count
-> vehicle), and the schema.org offer (a single price -> an aggregate range).
This script only rewrites the copy; the markup is edited by hand.

Usage: python scripts/charter-two-prices.py
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

# Each locale carries the same shape. Writing them side by side is the only
# honest way to check that four languages say the same thing about money.
COPY = {
    'zh': {
        'charter': {
            'lead': '5 座 SUV 一天 1,200 元，7 座商务车 1,500 元。一台车、一位英文司机，'
                    '油费、过路费和保险都在里头；每天 300 公里或 9 小时以内不加价。',
            'priceLabel': '每车 · 每天',
            'rates': [
                {'vehicle': '5 座 SUV', 'seats': '2–4 人', 'price': '¥1,200'},
                {'vehicle': '7 座商务车', 'seats': '5–6 人', 'price': '¥1,500'},
            ],
            'note': '按车计价，不按人算。多日行程按天累加，司机的食宿已经含在车费里。',
        },
        'route4': {
            'pricing': '¥1,200–1,500 / 天',
            'description': '包一台车，一天 1,200 元起。5 座 SUV 1,200 元，7 座商务车 1,500 元。'
                           '车辆、英文司机、油费、过路费、保险都在里头，多日行程连司机的食宿一起包。'
                           '每天 300 公里或 9 小时以内不加价——都江堰、青城山、四姑娘山、丹巴、'
                           '新都桥、色达，方向你定，路边想停就停。',
            'highlights': [
                '一台车只服务你们一行人',
                '每天 300 公里 / 9 小时以内不加价',
                '多日行程连司机的食宿一起包',
                '英文司机，路上能聊能问',
                '成都市区酒店门口接送',
            ],
            'includes': [
                '5 座 SUV（2–4 人）¥1,200 / 天',
                '7 座商务车（5–6 人）¥1,500 / 天',
                '英文司机',
                '油费',
                '过路费、过桥费',
                '车辆与乘客保险',
                '每天 300 公里或 9 小时（以先到者为准）',
                '成都市区酒店上门接送',
                '多日行程中司机的食宿',
            ],
            'excludes': [
                '住宿与餐费',
                '景点门票',
                '超出 300 公里 / 9 小时的部分（出发前说明，按实际另议）',
                '小费（自愿）',
            ],
            'priceNote': '按车计价，不按人算。5 座 SUV 1,200 元 / 天（2–4 人），'
                         '7 座商务车 1,500 元 / 天（5–6 人）。多日行程按天累加，'
                         '司机的食宿已含在车费里，出发前一次性确认总价。已含保险。',
            'priceTiers': [
                {'label': '5 座 SUV', 'price': '¥1,200 / 天',
                 'note': '2–4 人 · 1 天 ¥1,200 · 3 天 ¥3,600 · 5 天 ¥6,000'},
                {'label': '7 座商务车', 'price': '¥1,500 / 天',
                 'note': '5–6 人 · 1 天 ¥1,500 · 3 天 ¥4,500 · 5 天 ¥7,500'},
            ],
            'priceHead': '按车型 · 按天',
            'faq': [
                {
                    'q': '1,200 和 1,500 差在哪？',
                    'a': '差在车。1,200 是 5 座 SUV，坐 2–4 人；1,500 是 7 座商务车，'
                         '坐 5–6 人，行李也放得开。含的东西一样：车辆、英文司机、'
                         '油费、过路费、保险。',
                },
                {
                    'q': '300 公里怎么算？',
                    'a': '按当天实际跑的里程算：从酒店接上你开始，到晚上送你到酒店为止。'
                         '市区周边一天通常 150–250 公里，去都江堰、青城山、街子古镇都够。',
                },
                {
                    'q': '超过 300 公里或 9 小时呢？',
                    'a': '提前说明就行，没有隐藏收费。出发前把大概路线告诉我们，'
                         '超出的部分按实际里程和时间另议，写进确认单，路上不临时加价。',
                },
                {
                    'q': '司机真的说英语吗？',
                    'a': '是。路线、时间、吃饭住宿都能用英语沟通。他不做景点讲解——'
                         '需要深度讲解可以另配向导。',
                },
                {
                    'q': '临时改路线可以吗？',
                    'a': '当天改方向、加一个停靠点，只要还在 300 公里 / 9 小时内，不加钱。'
                         '整条路线大改请提前一天说，司机要重新安排。',
                },
                {
                    'q': '司机的食宿要另外付吗？',
                    'a': '不用。多日行程里司机的吃住已经含在每天的车费里，他自己安排，'
                         '不占你们订的房间，也不跟你们拼桌。',
                },
            ],
        },
    },
    'en': {
        'charter': {
            'lead': '¥1,200 a day for a 5-seat SUV, ¥1,500 for a 7-seat van. The car, '
                    'an English-speaking driver, fuel, tolls and insurance are all in it; '
                    'up to 300 km or 9 hours a day with no surcharge.',
            'priceLabel': 'Per car · per day',
            'rates': [
                {'vehicle': '5-seat SUV', 'seats': '2–4 guests', 'price': '¥1,200'},
                {'vehicle': '7-seat van', 'seats': '5–6 guests', 'price': '¥1,500'},
            ],
            'note': 'Priced per car, not per person. Multi-day trips add up by the day, '
                    'with the driver’s own food and lodging included.',
        },
        'route4': {
            'pricing': '¥1,200–1,500 / day',
            'description': 'A car and a driver from ¥1,200 a day — ¥1,200 for a 5-seat SUV, '
                           '¥1,500 for a 7-seat van. Vehicle, English-speaking driver, fuel, '
                           'tolls and insurance included, and on multi-day trips the driver’s '
                           'own food and lodging are on us. Up to 300 km or 9 hours a day with '
                           'no surcharge — Dujiangyan, Qingcheng Shan, Siguniang Shan, Danba, '
                           'Xinduqiao, Seda: you pick the direction, and the car stops when you ask.',
            'highlights': [
                'The car is yours for the day',
                '300 km / 9 hours included, no surcharge',
                'Driver’s food and lodging covered on multi-day trips',
                'A driver you can actually talk to',
                'Door to door from your Chengdu hotel',
            ],
            'includes': [
                '5-seat SUV (2–4 guests) — ¥1,200 / day',
                '7-seat van (5–6 guests) — ¥1,500 / day',
                'English-speaking driver',
                'Fuel',
                'Tolls and bridge fees',
                'Vehicle and passenger insurance',
                '300 km or 9 hours per day, whichever comes first',
                'Pickup and drop-off at any downtown Chengdu hotel',
                'Driver’s food and lodging on multi-day trips',
            ],
            'excludes': [
                'Your accommodation and meals',
                'Entrance tickets',
                'Anything beyond 300 km / 9 hours (agreed before departure, billed on actuals)',
                'Tips (optional)',
            ],
            'priceNote': 'Priced per car, not per person — ¥1,200 a day for the 5-seat SUV '
                         '(2–4 guests), ¥1,500 for the 7-seat van (5–6). Multi-day trips add up '
                         'by the day, the driver’s food and lodging are already in it, and the '
                         'total is confirmed before you leave. Insurance included.',
            'priceTiers': [
                {'label': '5-seat SUV', 'price': '¥1,200 / day',
                 'note': '2–4 guests · 1 day ¥1,200 · 3 days ¥3,600 · 5 days ¥6,000'},
                {'label': '7-seat van', 'price': '¥1,500 / day',
                 'note': '5–6 guests · 1 day ¥1,500 · 3 days ¥4,500 · 5 days ¥7,500'},
            ],
            'priceHead': 'By vehicle · by day',
            'faq': [
                {
                    'q': 'What is the difference between ¥1,200 and ¥1,500?',
                    'a': 'The car. ¥1,200 is a 5-seat SUV for 2–4 guests; ¥1,500 is a 7-seat van '
                         'for 5–6, with room to spare for the bags. What is included is the same: '
                         'vehicle, English-speaking driver, fuel, tolls and insurance.',
                },
                {
                    'q': 'How is the 300 km counted?',
                    'a': 'By the distance actually driven that day, from hotel pickup to hotel '
                         'drop-off. Around Chengdu a normal day is 150–250 km, which covers '
                         'Dujiangyan, Qingcheng Shan and Jiezi.',
                },
                {
                    'q': 'What if we go over 300 km or 9 hours?',
                    'a': 'Tell us in advance and there is no hidden charge. We agree the rough '
                         'route before departure; the excess is billed on actual distance and time '
                         'and written into the confirmation — not sprung on you mid-road.',
                },
                {
                    'q': 'Does the driver really speak English?',
                    'a': 'Yes — route, timing, meals and hotels are all fine in English. He does '
                         'not guide at sights; if you want commentary we can add a guide.',
                },
                {
                    'q': 'Can we change the route on the day?',
                    'a': 'Change direction or add a stop as long as you stay inside 300 km / '
                         '9 hours, at no extra cost. A whole new route needs a day’s notice so '
                         'the driver can replan.',
                },
                {
                    'q': 'Do we pay extra for the driver’s food and lodging?',
                    'a': 'No. On multi-day trips they are already inside the daily rate. He '
                         'arranges his own — he does not take the room you booked, and he does '
                         'not join your table.',
                },
            ],
        },
    },
    'es': {
        'charter': {
            'lead': '¥1.200 al día en un SUV de 5 plazas, ¥1.500 en una furgoneta de 7. '
                    'El coche, un conductor que habla inglés, combustible, peajes y seguro, '
                    'todo incluido; hasta 300 km o 9 horas al día sin recargo.',
            'priceLabel': 'Por coche · por día',
            'rates': [
                {'vehicle': 'SUV 5 plazas', 'seats': '2–4 personas', 'price': '¥1.200'},
                {'vehicle': 'Furgoneta 7 plazas', 'seats': '5–6 personas', 'price': '¥1.500'},
            ],
            'note': 'Precio por coche, no por persona. Los días se suman, con la comida y el '
                    'alojamiento del conductor ya incluidos.',
        },
        'route4': {
            'pricing': '¥1.200–1.500 / día',
            'description': 'Un coche y un conductor desde ¥1.200 al día: ¥1.200 por un SUV de '
                           '5 plazas, ¥1.500 por una furgoneta de 7. Vehículo, conductor que '
                           'habla inglés, combustible, peajes y seguro incluidos; en viajes de '
                           'varios días, la comida y el alojamiento del conductor corren de '
                           'nuestra cuenta. Hasta 300 km o 9 horas al día sin recargo — '
                           'Dujiangyan, Qingcheng Shan, Siguniang Shan, Danba, Xinduqiao, Seda: '
                           'tú eliges el rumbo y el coche para cuando se lo pides.',
            'highlights': [
                'El coche es solo para tu grupo',
                '300 km / 9 horas incluidos, sin recargo',
                'Comida y alojamiento del conductor incluidos en viajes largos',
                'Un conductor con el que se puede hablar',
                'De puerta a puerta desde tu hotel en Chengdú',
            ],
            'includes': [
                'SUV de 5 plazas (2–4 personas) — ¥1.200 / día',
                'Furgoneta de 7 plazas (5–6 personas) — ¥1.500 / día',
                'Conductor que habla inglés',
                'Combustible',
                'Peajes y pontazgos',
                'Seguro del vehículo y de los pasajeros',
                '300 km o 9 horas al día, lo que llegue primero',
                'Recogida y regreso en cualquier hotel del centro de Chengdú',
                'Comida y alojamiento del conductor en viajes de varios días',
            ],
            'excludes': [
                'Alojamiento y comidas de los pasajeros',
                'Entradas a monumentos',
                'Lo que exceda 300 km / 9 horas (acordado antes de salir, según consumo real)',
                'Propinas (opcionales)',
            ],
            'priceNote': 'El precio es por coche, no por persona: ¥1.200 al día en un SUV de '
                         '5 plazas (2–4 personas) y ¥1.500 en una furgoneta de 7 (5–6). Los '
                         'viajes de varios días se suman por jornada, la comida y el alojamiento '
                         'del conductor ya están incluidos y el total se confirma antes de salir. '
                         'Seguro incluido.',
            'priceTiers': [
                {'label': 'SUV 5 plazas', 'price': '¥1.200 / día',
                 'note': '2–4 personas · 1 día ¥1.200 · 3 días ¥3.600 · 5 días ¥6.000'},
                {'label': 'Furgoneta 7 plazas', 'price': '¥1.500 / día',
                 'note': '5–6 personas · 1 día ¥1.500 · 3 días ¥4.500 · 5 días ¥7.500'},
            ],
            'priceHead': 'Por vehículo · por día',
            'faq': [
                {
                    'q': '¿Qué diferencia hay entre ¥1.200 y ¥1.500?',
                    'a': 'El coche. ¥1.200 es un SUV de 5 plazas para 2–4 personas; ¥1.500, '
                         'una furgoneta de 7 para 5–6, con sitio de sobra para el equipaje. '
                         'Lo incluido es lo mismo: vehículo, conductor en inglés, combustible, '
                         'peajes y seguro.',
                },
                {
                    'q': '¿Cómo se cuentan los 300 km?',
                    'a': 'Por la distancia realmente recorrida ese día: desde la recogida en el '
                         'hotel hasta el regreso. Por la zona de Chengdú un día normal son '
                         '150–250 km, suficiente para Dujiangyan, Qingcheng Shan y Jiezi.',
                },
                {
                    'q': '¿Y si pasamos de 300 km o 9 horas?',
                    'a': 'Basta con avisar antes y no hay cargos ocultos. Acordamos la ruta '
                         'aproximada antes de salir; el exceso se factura según distancia y '
                         'tiempo reales y queda por escrito en la confirmación, no aparece de '
                         'repente en mitad del camino.',
                },
                {
                    'q': '¿El conductor habla inglés de verdad?',
                    'a': 'Sí: ruta, horarios, comidas y hoteles se resuelven en inglés. No hace '
                         'de guía en los monumentos; si quieres explicaciones, añadimos un guía.',
                },
                {
                    'q': '¿Podemos cambiar la ruta el mismo día?',
                    'a': 'Cambiar de rumbo o añadir una parada sin salir de los 300 km / 9 horas '
                         'no cuesta nada. Una ruta completamente distinta necesita un día de '
                         'aviso para que el conductor se reorganice.',
                },
                {
                    'q': '¿Hay que pagar aparte la comida y el alojamiento del conductor?',
                    'a': 'No. En viajes de varios días ya están incluidos en la tarifa diaria. '
                         'Él se organiza por su cuenta: no ocupa la habitación que reserváis ni '
                         'se sienta a vuestra mesa.',
                },
            ],
        },
    },
    'th': {
        'charter': {
            'lead': 'วันละ ¥1,200 สำหรับ SUV 5 ที่นั่ง และ ¥1,500 สำหรับรถตู้ 7 ที่นั่ง '
                    'รวมรถ คนขับที่พูดอังกฤษได้ ค่าน้ำมัน ค่าทางด่วน และประกัน '
                    'วิ่งได้ 300 กม. หรือ 9 ชม. ต่อวัน ไม่บวกเพิ่ม',
            'priceLabel': 'ต่อคัน · ต่อวัน',
            'rates': [
                {'vehicle': 'SUV 5 ที่นั่ง', 'seats': '2–4 คน', 'price': '¥1,200'},
                {'vehicle': 'รถตู้ 7 ที่นั่ง', 'seats': '5–6 คน', 'price': '¥1,500'},
            ],
            'note': 'คิดราคาต่อคัน ไม่ใช่ต่อคน ทริปหลายวันบวกตามจำนวนวัน '
                    'โดยรวมอาหารและที่พักของคนขับไว้แล้ว',
        },
        'route4': {
            'pricing': '¥1,200–1,500 / วัน',
            'description': 'เช่ารถพร้อมคนขับ เริ่มวันละ ¥1,200 — SUV 5 ที่นั่ง ¥1,200 '
                           'และรถตู้ 7 ที่นั่ง ¥1,500 รวมรถ คนขับที่พูดอังกฤษได้ ค่าน้ำมัน '
                           'ค่าทางด่วน และประกัน และในทริปหลายวัน ค่าอาหารและที่พักของคนขับ '
                           'เราออกให้ วิ่งได้ 300 กม. หรือ 9 ชม. ต่อวัน ไม่บวกเพิ่ม — '
                           'ดูเจียงหยาน ชิงเฉิงซาน ซื่อกูเนียงซาน ตันปา ซินตูเฉียว เซ่อต้า '
                           'เลือกทิศทางเองได้ จอดเมื่อไรก็บอก',
            'highlights': [
                'รถคันนี้เป็นของคุณกลุ่มเดียว',
                '300 กม. / 9 ชม. รวมแล้ว ไม่บวกเพิ่ม',
                'ทริปหลายวันรวมอาหารและที่พักของคนขับ',
                'คนขับที่คุยด้วยได้จริง',
                'รับส่งถึงหน้าโรงแรมในเฉิงตู',
            ],
            'includes': [
                'SUV 5 ที่นั่ง (2–4 คน) — ¥1,200 / วัน',
                'รถตู้ 7 ที่นั่ง (5–6 คน) — ¥1,500 / วัน',
                'คนขับที่พูดอังกฤษได้',
                'ค่าน้ำมัน',
                'ค่าทางด่วนและค่าผ่านสะพาน',
                'ประกันรถและผู้โดยสาร',
                '300 กม. หรือ 9 ชม. ต่อวัน (อย่างใดอย่างหนึ่งถึงก่อน)',
                'รับส่งถึงโรงแรมในใจกลางเฉิงตู',
                'ค่าอาหารและที่พักของคนขับในทริปหลายวัน',
            ],
            'excludes': [
                'ค่าที่พักและค่าอาหารของผู้โดยสาร',
                'ค่าตั๋วเข้าชมสถานที่',
                'ส่วนที่เกิน 300 กม. / 9 ชม. (แจ้งก่อนออกเดินทาง คิดตามจริง)',
                'ทิป (ตามความสมัครใจ)',
            ],
            'priceNote': 'คิดราคาต่อคัน ไม่ใช่ต่อคน — SUV 5 ที่นั่ง (2–4 คน) วันละ ¥1,200 '
                         'และรถตู้ 7 ที่นั่ง (5–6 คน) วันละ ¥1,500 ทริปหลายวันบวกตามจำนวนวัน '
                         'โดยรวมค่าอาหารและที่พักของคนขับไว้แล้ว และยืนยันราคารวมก่อนออกเดินทาง '
                         'รวมประกันแล้ว',
            'priceTiers': [
                {'label': 'SUV 5 ที่นั่ง', 'price': '¥1,200 / วัน',
                 'note': '2–4 คน · 1 วัน ¥1,200 · 3 วัน ¥3,600 · 5 วัน ¥6,000'},
                {'label': 'รถตู้ 7 ที่นั่ง', 'price': '¥1,500 / วัน',
                 'note': '5–6 คน · 1 วัน ¥1,500 · 3 วัน ¥4,500 · 5 วัน ¥7,500'},
            ],
            'priceHead': 'ตามรถ · ตามวัน',
            'faq': [
                {
                    'q': '¥1,200 กับ ¥1,500 ต่างกันตรงไหน?',
                    'a': 'ต่างที่รถ — ¥1,200 คือ SUV 5 ที่นั่งสำหรับ 2–4 คน ส่วน ¥1,500 คือ'
                         'รถตู้ 7 ที่นั่งสำหรับ 5–6 คน วางกระเป๋าได้สบายกว่า สิ่งที่รวมให้'
                         'เหมือนกันทั้งสองแบบ: รถ คนขับที่พูดอังกฤษได้ ค่าน้ำมัน ค่าทางด่วน '
                         'และประกัน',
                },
                {
                    'q': '300 กม. คิดอย่างไร?',
                    'a': 'คิดตามระยะที่วิ่งจริงในวันนั้น ตั้งแต่รับที่โรงแรมจนส่งกลับโรงแรม '
                         'แถวเฉิงตูวันหนึ่งมักวิ่ง 150–250 กม. ซึ่งพอสำหรับดูเจียงหยาน '
                         'ชิงเฉิงซาน และเจี้ยจื่อ',
                },
                {
                    'q': 'ถ้าเกิน 300 กม. หรือ 9 ชม. ล่ะ?',
                    'a': 'แจ้งล่วงหน้าได้เลย ไม่มีค่าใช้จ่ายแอบแฝง เราตกลงเส้นทางคร่าว ๆ '
                         'ก่อนออกเดินทาง ส่วนที่เกินคิดตามระยะและเวลาจริง เขียนไว้ในใบยืนยัน '
                         'ไม่บวกกลางทาง',
                },
                {
                    'q': 'คนขับพูดอังกฤษจริงไหม?',
                    'a': 'จริง เส้นทาง เวลา ร้านอาหาร และที่พัก สื่อสารเป็นอังกฤษได้ทั้งหมด '
                         'เขาไม่ได้บรรยายที่เที่ยว หากต้องการคำอธิบายเพิ่มเราเสริมไกด์ให้ได้',
                },
                {
                    'q': 'เปลี่ยนเส้นทางระหว่างวันได้ไหม?',
                    'a': 'เปลี่ยนทิศหรือเพิ่มจุดแวะได้ ตราบใดที่ยังอยู่ใน 300 กม. / 9 ชม. '
                         'ไม่คิดเพิ่ม ส่วนการเปลี่ยนเส้นทางทั้งเส้นควรแจ้งล่วงหน้าหนึ่งวัน '
                         'เพื่อให้คนขับจัดใหม่',
                },
                {
                    'q': 'ต้องจ่ายค่าอาหารและที่พักของคนขับเพิ่มไหม?',
                    'a': 'ไม่ต้อง ในทริปหลายวันรวมอยู่ในค่าเช่ารายวันแล้ว เขาจัดการเอง '
                         'ไม่ได้ใช้ห้องที่คุณจอง และไม่ร่วมโต๊ะกับคุณ',
                },
            ],
        },
    },
}


def main() -> None:
    changed = []
    for locale, copy in COPY.items():
        path = ROOT / 'messages' / f'{locale}.json'
        data = json.loads(path.read_text(encoding='utf-8'))

        charter = data['charter']
        for key, value in copy['charter'].items():
            charter[key] = value
        # The single flat rate is gone; the band renders `rates` now.
        charter.pop('price', None)

        route = data['routes']['route4']
        for key, value in copy['route4'].items():
            route[key] = value
        # `days` drove a day-count tab strip that a charter does not have; the
        # tiers are now per vehicle and carry their day maths in `note`.
        for tier in route['priceTiers']:
            tier.pop('days', None)

        path.write_text(
            json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8'
        )
        changed.append(locale)

    print('rewritten:', ', '.join(changed))


if __name__ == '__main__':
    main()
