# -*- coding: utf-8 -*-
"""Copy update (2026-12-15): make the private charter easier to find.

Adds / updates in all four locales:
  - hero.privateCar               (third hero button, first screen)
  - charter.barTag/barText/waCta  (strip directly under the hero)
  - faq.q7/a7                     (homepage FAQ + FAQPage schema)
  - routes.route4.seoTitle/seoDesc + one new FAQ entry (Singapore / Brunei)
  - seoPages.homeDesc             (mention private car with driver)
  - seoPagesExtra.routesIndexTitle/Desc (mention the charter)

Run:  python scripts/charter-seo-copy.py
"""
import io
import json
import os

BASE = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'messages')

HERO = {
    'zh': '包车 · ¥1,200/天起',
    'en': 'Private car · from ¥1,200/day',
    'es': 'Coche privado · desde ¥1.200/día',
    'th': 'เช่ารถพร้อมคนขับ · เริ่ม ¥1,200/วัน',
}

CHARTER = {
    'zh': {
        'barTag': '包车',
        'barText': '一台车、一位英文司机，¥1,200/天起。新加坡、文莱的客人常直接在 WhatsApp 订车。',
        'waCta': 'WhatsApp 订车',
    },
    'en': {
        'barTag': 'Private car',
        'barText': 'A car and an English-speaking driver from ¥1,200 a day. Travellers from Singapore and Brunei book on WhatsApp.',
        'waCta': 'Book on WhatsApp',
    },
    'es': {
        'barTag': 'Coche privado',
        'barText': 'Un coche con conductor que habla inglés desde ¥1.200 al día. Viajeros de Singapur y Brunéi reservan por WhatsApp.',
        'waCta': 'Reservar por WhatsApp',
    },
    'th': {
        'barTag': 'เช่ารถพร้อมคนขับ',
        'barText': 'รถหนึ่งคันพร้อมคนขับที่พูดอังกฤษ เริ่ม ¥1,200/วัน นักเดินทางจากสิงคโปร์และบรูไนจองทาง WhatsApp',
        'waCta': 'จองทาง WhatsApp',
    },
}

FAQ7 = {
    'zh': {
        'q7': '可以只包车和司机，不跟团吗？',
        'a7': '可以。5 座 SUV（2–4 人）¥1,200/天，7 座商务车（5–6 人）¥1,500/天，含英文司机、油费、过路费和保险；每天 300 公里或 9 小时以内不加价，多日行程含司机食宿。路线你定，在 WhatsApp 上把日期和想去的方向发来即可。',
    },
    'en': {
        'q7': 'Can I hire just a car and driver, without joining a tour?',
        'a7': 'Yes. A 5-seat SUV (2–4 guests) is ¥1,200 a day and a 7-seat van (5–6 guests) ¥1,500, with an English-speaking driver, fuel, tolls and insurance included. Up to 300 km or 9 hours a day with no surcharge, and the driver’s food and lodging are covered on multi-day trips. You set the route — send your dates and direction on WhatsApp and we confirm the car.',
    },
    'es': {
        'q7': '¿Puedo alquilar solo un coche con conductor, sin unirme a un tour?',
        'a7': 'Sí. Un SUV de 5 plazas (2–4 personas) cuesta ¥1.200 al día y una furgoneta de 7 plazas (5–6 personas) ¥1.500, con conductor que habla inglés, combustible, peajes y seguro incluidos. Hasta 300 km o 9 horas al día sin recargo, y en viajes de varios días la comida y el alojamiento del conductor están incluidos. Tú marcas la ruta: envía tus fechas y dirección por WhatsApp y te confirmamos el coche.',
    },
    'th': {
        'q7': 'เช่ารถพร้อมคนขับโดยไม่ต้องเข้าทัวร์ได้ไหม?',
        'a7': 'ได้ รถ SUV 5 ที่นั่ง (2–4 คน) วันละ ¥1,200 รถตู้ 7 ที่นั่ง (5–6 คน) วันละ ¥1,500 รวมคนขับที่พูดอังกฤษ ค่าน้ำมัน ค่าทางด่วน และประกัน วิ่งได้ 300 กม. หรือ 9 ชม. ต่อวัน ไม่บวกเพิ่ม และทริปหลายวันรวมอาหารและที่พักของคนขับ ท่านกำหนดเส้นทางเอง ส่งวันที่และทิศทางที่อยากไปมาทาง WhatsApp แล้วเราจะยืนยันรถให้',
    },
}

# H1 / breadcrumb name of the detail page: names the product the way people
# search for it ("private car / driver", "包车带司机") instead of only the
# trade word "charter".
ROUTE4_NAME = {
    'zh': '成都包车带司机 · 一天起',
    'en': 'Private Car & Driver — by the Day',
    'es': 'Coche privado con conductor — por día',
    'th': 'เช่ารถพร้อมคนขับ — ตามวัน',
}

ROUTE4_SEO = {
    'zh': {
        'seoTitle': '成都包车带司机 · 英文司机 · ¥1,200/天起',
        'seoDesc': '成都及川西包车带司机：5 座 SUV ¥1,200/天，7 座商务车 ¥1,500/天，含英文司机、油费、过路费与保险。每天 300 公里或 9 小时，多日含司机食宿。WhatsApp 直接订。',
    },
    'en': {
        'seoTitle': 'Chengdu Private Car with English-Speaking Driver — ¥1,200/Day',
        'seoDesc': 'Private car with an English-speaking driver from Chengdu: 5-seat SUV ¥1,200/day, 7-seat van ¥1,500. Fuel, tolls and insurance included. Book on WhatsApp.',
    },
    'es': {
        'seoTitle': 'Coche privado con conductor en Chengdu — desde ¥1.200/día',
        'seoDesc': 'Coche privado con conductor que habla inglés en Chengdu y Sichuan Occidental: SUV ¥1.200/día, furgoneta de 7 plazas ¥1.500. Combustible, peajes y seguro incluidos. Reserva por WhatsApp.',
    },
    'th': {
        'seoTitle': 'เช่ารถพร้อมคนขับในเฉิงตู (พูดอังกฤษได้) — เริ่ม ¥1,200/วัน',
        'seoDesc': 'เช่ารถส่วนตัวพร้อมคนขับจากเฉิงตู SUV 5 ที่นั่ง ¥1,200/วัน รถตู้ 7 ที่นั่ง ¥1,500 รวมคนขับที่พูดอังกฤษ ค่าน้ำมัน ค่าทางด่วน และประกัน จองทาง WhatsApp',
    },
}

ROUTE4_FAQ = {
    'zh': {
        'q': '从新加坡或文莱出发，怎么订车？',
        'a': '在 WhatsApp 上把日期、人数和大概想去的方向发给我们即可。出发前我们会确认车型、司机和总价。成都与新加坡、文莱同时区（UTC+8），不用倒时差。',
    },
    'en': {
        'q': 'We’re flying in from Singapore or Brunei — how do we book?',
        'a': 'Message us on WhatsApp with your dates, how many of you are travelling and roughly where you want to go. We confirm the car, the driver and the total before you fly. Chengdu, Singapore and Brunei all keep UTC+8, so there is no time difference to plan around.',
    },
    'es': {
        'q': 'Llegamos desde Singapur o Brunéi, ¿cómo reservamos?',
        'a': 'Escríbenos por WhatsApp con tus fechas, cuántos viajan y más o menos adónde quieren ir. Confirmamos el coche, el conductor y el total antes de que vuelen. Chengdu, Singapur y Brunéi comparten UTC+8, así que no hay diferencia horaria que ajustar.',
    },
    'th': {
        'q': 'เดินทางจากสิงคโปร์หรือบรูไน จองอย่างไร?',
        'a': 'ส่งข้อความทาง WhatsApp พร้อมวันที่ จำนวนคน และทิศทางที่อยากไปคร่าว ๆ เราจะยืนยันรถ คนขับ และราคารวมให้ก่อนท่านบิน เฉิงตู สิงคโปร์ และบรูไนอยู่ในเขตเวลา UTC+8 เดียวกัน จึงไม่มีปัญหาเรื่องเวลาต่างกัน',
    },
}

HOME_DESC = {
    'zh': '不用入藏函，不跟固定团。藏区三块里的康巴与安多，从成都往西四小时开始。2–8 人私家团，或包一台车配英文司机，¥1,200/天起。',
    'en': 'Tibet without the permit: Kham and Amdo start four hours west of Chengdu. Private groups of 2–8, or a private car with an English-speaking driver from ¥1,200/day.',
    'es': 'Sin permiso, sin itinerario fijo y sin grupo organizado. Kham y Amdo empiezan a cuatro horas de Chengdu. Grupos privados de 2 a 8, o coche privado con conductor que habla inglés desde ¥1.200 al día.',
    'th': 'ไม่ต้องขอใบอนุญาต ไม่มีแผนตายตัว ไม่ต้องตามกรุ๊ป คัมและอามโดเริ่มห่างจากเฉิงตูสี่ชั่วโมง กลุ่มส่วนตัว 2–8 คน หรือเช่ารถพร้อมคนขับที่พูดอังกฤษ เริ่ม ¥1,200/วัน',
}

ROUTES_INDEX = {
    'zh': {
        'title': '成都出发小团游与包车 — 川西与藏地行程',
        'desc': '三条从成都出发的小团线路——藏文化城市漫步、川西高原环线与若尔盖牧民家庭住宿——以及按天计费的包车：英文司机、油费过路费保险全含，¥1,200/天起。WhatsApp 直接预订。',
    },
    'en': {
        'title': 'Chengdu Small-Group Tours & Private Car with Driver — Western Sichuan',
        'desc': 'Three small-group trips from Chengdu — a Tibetan culture walk, a Western Sichuan highland loop and a nomad family stay — plus a private car with an English-speaking driver from ¥1,200 a day. Book on WhatsApp.',
    },
    'es': {
        'title': 'Tours en grupo pequeño y coche privado con conductor desde Chengdu',
        'desc': 'Tres viajes en grupo pequeño desde Chengdu — paseo de cultura tibetana, circuito por las tierras altas de Sichuan Occidental y estancia con familia nómada — más coche privado con conductor que habla inglés desde ¥1.200 al día. Reserva por WhatsApp.',
    },
    'th': {
        'title': 'ทัวร์กลุ่มเล็กและเช่ารถพร้อมคนขับจากเฉิงตู — เสฉวนตะวันตก',
        'desc': 'สามทริปกลุ่มเล็กจากเฉิงตู — เดินชมวัฒนธรรมทิเบต เส้นทางที่ราบสูงเสฉวนตะวันตก และพักกับครอบครัวเร่นนาฏ — พร้อมเช่ารถส่วนตัวพร้อมคนขับที่พูดอังกฤษ เริ่ม ¥1,200/วัน จองทาง WhatsApp',
    },
}


# /routes hub intro. It used to read "Three ways to go deeper"; with the
# charter band leading the page, the intro must include the car or it
# contradicts what the visitor sees first.
ROUTES_INTRO = {
    'zh': {
        'indexTitle': '小团线路，或一台只属于你们的车',
        'indexSubtitle': '两小时的城市漫步、高原环线、与牧民家族同住四天；或者包一台车配英文司机，按天计价、路线自定。每条小团线路都由住在这里的人带队。',
    },
    'en': {
        'indexTitle': 'Small-group trips — or a car of your own',
        'indexSubtitle': 'A two-hour city walk, a highland loop, or four days with a nomad family. Or a private car and an English-speaking driver, priced by the day, route up to you. Every small-group trip is led by someone who lives here.',
    },
    'es': {
        'indexTitle': 'Viajes en grupo pequeño — o un coche solo para vosotros',
        'indexSubtitle': 'Un paseo de dos horas por la ciudad, un circuito por las tierras altas o cuatro días con una familia nómada. O un coche privado con conductor que habla inglés, por días y con la ruta a tu elección. Cada viaje en grupo pequeño lo guía alguien que vive aquí.',
    },
    'th': {
        'indexTitle': 'ทัวร์กลุ่มเล็ก — หรือรถคันเดียวสำหรับคุณ',
        'indexSubtitle': 'เดินชมเมืองสองชั่วโมง วนชมที่ราบสูง หรือสี่วันกับครอบครัวเร่นนาฏ หรือเช่ารถพร้อมคนขับที่พูดอังกฤษ คิดราคาตามวัน เลือกเส้นทางเอง ทุกทริปกลุ่มเล็กมีคนท้องถิ่นร่วมเดินทาง',
    },
}


def main():
    for loc in ['zh', 'en', 'es', 'th']:
        path = os.path.join(BASE, f'{loc}.json')
        with io.open(path, encoding='utf-8', newline='') as f:
            d = json.load(f)

        # 1. hero button
        d['hero']['privateCar'] = HERO[loc]

        # 2. charter strip copy
        d['charter'].update(CHARTER[loc])

        # 3. homepage FAQ #7
        d['faq'].update(FAQ7[loc])

        # 4. route4 seo overrides + new FAQ entry + searchable name
        r4 = d['routes']['route4']
        r4['name'] = ROUTE4_NAME[loc]
        r4.update(ROUTE4_SEO[loc])
        new_faq = dict(ROUTE4_FAQ[loc])
        if not any(item.get('q') == new_faq['q'] for item in r4['faq']):
            r4['faq'].append(new_faq)

        # 5. homepage description
        d['seoPages']['homeDesc'] = HOME_DESC[loc]

        # 6. /routes hub metadata + intro (now leads with the charter)
        d['seoPagesExtra']['routesIndexTitle'] = ROUTES_INDEX[loc]['title']
        d['seoPagesExtra']['routesIndexDesc'] = ROUTES_INDEX[loc]['desc']
        d['routes']['indexTitle'] = ROUTES_INTRO[loc]['indexTitle']
        d['routes']['indexSubtitle'] = ROUTES_INTRO[loc]['indexSubtitle']

        out = json.dumps(d, ensure_ascii=False, indent=2).replace('\n', '\r\n') + '\r\n'
        with io.open(path, 'w', encoding='utf-8', newline='') as f:
            f.write(out)
        print('updated', path)


if __name__ == '__main__':
    main()
