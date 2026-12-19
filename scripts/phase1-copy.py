# -*- coding: utf-8 -*-
"""
Phase 1 copy fixes (booking page alignment + mobile inquiry bar strings).

Run from the repo root:  python scripts/phase1-copy.py

Rewrites four locale files in place, preserving key order, 2-space indent and
CRLF line endings. Idempotent: re-running produces the same files.
"""
import io
import json

COPY = {
    'en': {
        'booking_subtitle': "There is no online checkout here — message us on WhatsApp, call, or email, and we'll confirm dates, price and next steps with you directly.",
        'booking_note': 'Tell us your dates, group size and which trip or car you have in mind. We reply personally to confirm availability and the final price before anything is agreed.',
        'pricingNote': 'Every route lists its price per person, and every price includes domestic travel-accident insurance: the city walk from US$39, the Western Sichuan loop from US$690, and the nomad camp at US$999 per person for four guests (2 guests US$1,490, 3 guests US$1,240, 5–6 guests US$875). A private car with an English-speaking driver is ¥1,200 per day (5-seat SUV) or ¥1,500 per day (7-seat van). What changes the final figure is group size and hotel level — tell us those two things and we will confirm your exact total.',
        'step1Title': 'Choose your trip or car',
        'step1Text': 'Browse the three routes and the private car service. Each page lists what is included, what is not, and the starting price.',
        'step2Title': 'Message us',
        'step2Text': 'Contact us on WhatsApp, by phone or by email with your preferred dates, group size and the trip you are interested in.',
        'step3Title': 'Confirm directly',
        'step3Text': 'We check availability, confirm the final price and arrange the details with you personally. Your booking is agreed once we have both confirmed the plan.',
        'bookingDesc': 'Contact Chengdu Journeys on WhatsApp, by phone or by email to book a Western Sichuan tour, a private car with an English-speaking driver, or a custom itinerary. Prices are published on every trip page; there is no online payment.',
        'barNote': 'Private tours & cars · Chengdu',
        'barCta': 'Ask on WhatsApp',
    },
    'zh': {
        'booking_subtitle': '本站没有在线下单——通过 WhatsApp、电话或邮件联系我们，我们会直接与您确认日期、价格和后续安排。',
        'booking_note': '请告诉我们出行日期、人数，以及您想选的线路或车型。我们会亲自回复，确认名额和最终价格，双方确认方案后才算预订成功。',
        'pricingNote': '三条路线均已标注人均价格，且价格已包含境内旅游意外险：城市漫步 US$39 起、川西环线 US$690 起、游牧营地按人数计价——4 人 US$999/人（2 人 US$1,490、3 人 US$1,240、5–6 人 US$875）。包车配英文司机为 ¥1,200/天（5 座 SUV）或 ¥1,500/天（7 座商务车）。影响最终价格的是成团人数与酒店档次——告知这两项，我们即可确认准确总价。',
        'step1Title': '选择线路或包车',
        'step1Text': '浏览三条路线和包车服务。每个页面都写明包含什么、不包含什么，以及起步价。',
        'step2Title': '联系我们',
        'step2Text': '通过 WhatsApp、电话或邮件告诉我们您的首选日期、人数和感兴趣的行程。',
        'step3Title': '直接确认',
        'step3Text': '我们会核对名额、确认最终价格，并直接与您敲定细节。双方确认方案后，预订才算完成。',
        'bookingDesc': '通过 WhatsApp、电话或邮件联系 Chengdu Journeys，预订川西小团、成都包车带英文司机或定制行程。各线路页面均公开起步价，本站不支持在线付款。',
        'barNote': '成都出发 · 小团与包车',
        'barCta': 'WhatsApp 咨询',
        'customNote': '可定制行程与天数，详情请通过 WhatsApp、电话或邮件咨询',
    },
    'es': {
        'booking_subtitle': 'Aquí no hay pago en línea: escríbenos por WhatsApp, llámanos o envíanos un correo y confirmamos contigo las fechas, el precio y los siguientes pasos.',
        'booking_note': 'Cuéntanos tus fechas, el tamaño del grupo y la ruta o el coche que te interesa. Te respondemos personalmente para confirmar disponibilidad y el precio final antes de cerrar nada.',
        'pricingNote': 'Cada ruta muestra su precio por persona y todos los precios incluyen seguro nacional de accidentes de viaje: el paseo urbano desde US$39, la ruta por el oeste de Sichuan desde US$690 y el campamento nómada a US$999 por persona para 4 personas (2 personas US$1,490, 3 personas US$1,240, 5–6 personas US$875). El coche privado con conductor de habla inglesa cuesta ¥1,200 al día (SUV de 5 plazas) o ¥1,500 al día (furgoneta de 7 plazas). Lo que cambia el importe final es el tamaño del grupo y la categoría del hotel: indícanos esos dos datos y te confirmamos el total exacto.',
        'step1Title': 'Elige tu ruta o tu coche',
        'step1Text': 'Consulta las tres rutas y el servicio de coche privado. Cada página indica qué incluye, qué no incluye y el precio de partida.',
        'step2Title': 'Escríbenos',
        'step2Text': 'Contáctanos por WhatsApp, teléfono o correo con tus fechas preferidas, el tamaño del grupo y la ruta que te interesa.',
        'step3Title': 'Confirma con nosotros',
        'step3Text': 'Comprobamos la disponibilidad, te confirmamos el precio final y acordamos los detalles contigo. La reserva queda confirmada cuando ambos estamos de acuerdo.',
        'bookingDesc': 'Contacta con Chengdu Journeys por WhatsApp, teléfono o correo para reservar un tour por Sichuan Occidental, un coche privado con conductor de habla inglesa o un itinerario a medida. Los precios están publicados en cada ruta y no hay pago en línea.',
        'barNote': 'Tours privados y coches · Chengdu',
        'barCta': 'Pregunta por WhatsApp',
    },
    'th': {
        'booking_subtitle': 'หน้านี้ไม่มีการชำระเงินออนไลน์ — ส่งข้อความทาง WhatsApp โทรหาเรา หรืออีเมล แล้วเราจะยืนยันวันที่ ราคา และขั้นตอนถัดไปกับคุณโดยตรง',
        'booking_note': 'แจ้งวันที่ จำนวนคน และเส้นทางหรือรถที่คุณสนใจ เราจะตอบกลับเป็นรายบุคคลเพื่อยืนยันคิวและราคาสุดท้ายก่อนตกลงกัน',
        'pricingNote': 'ทุกเส้นทางแสดงราคาต่อท่านแล้ว และทุกราคารวมประกันอุบัติเหตุการเดินทางภายในประเทศ — เดินชมเมืองเริ่มต้น US$39, เส้นทางตะวันตกเสฉวนเริ่มต้น US$690 และแคมป์คนเลี้ยงสัตว์ US$999 ต่อท่านสำหรับคณะ 4 ท่าน (2 ท่าน US$1,490, 3 ท่าน US$1,240, 5–6 ท่าน US$875) รถส่วนตัวพร้อมคนขับที่พูดภาษาอังกฤษราคา ¥1,200 ต่อวัน (SUV 5 ที่นั่ง) หรือ ¥1,500 ต่อวัน (รถตู้ 7 ที่นั่ง) ปัจจัยที่ทำให้ราคาสุดท้ายเปลี่ยนไปคือจำนวนท่านและระดับโรงแรม แจ้งสองอย่างนี้มา แล้วเราจะยืนยันยอดรวมที่แน่นอนให้',
        'step1Title': 'เลือกเส้นทางหรือรถ',
        'step1Text': 'ดูเส้นทางทั้งสามและบริการรถส่วนตัว แต่ละหน้าระบุสิ่งที่รวมและไม่รวม รวมถึงราคาเริ่มต้น',
        'step2Title': 'ติดต่อเรา',
        'step2Text': 'ติดต่อเราทาง WhatsApp โทรศัพท์ หรืออีเมล พร้อมวันที่ที่สะดวก จำนวนคน และเส้นทางที่สนใจ',
        'step3Title': 'ยืนยันกับเราโดยตรง',
        'step3Text': 'เราตรวจสอบคิว ยืนยันราคาสุดท้าย และตกลงรายละเอียดกับคุณโดยตรง การจองจะสมบูรณ์เมื่อทั้งสองฝ่ายตกลงแผนกันเรียบร้อย',
        'bookingDesc': 'ติดต่อ Chengdu Journeys ทาง WhatsApp โทรศัพท์ หรืออีเมล เพื่อจองทัวร์เสฉวนตะวันตก รถส่วนตัวพร้อมคนขับที่พูดภาษาอังกฤษ หรือแผนการเดินทางเฉพาะ ราคาเริ่มต้นแสดงอยู่ในทุกเส้นทาง และไม่มีการชำระเงินออนไลน์',
        'barNote': 'ทัวร์ส่วนตัวและรถ · เฉิงตู',
        'barCta': 'สอบถามทาง WhatsApp',
    },
}


def main():
    for loc, c in COPY.items():
        path = f'messages/{loc}.json'
        with io.open(path, encoding='utf-8', newline='') as f:
            raw = f.read()
        eol = '\r\n' if '\r\n' in raw else '\n'
        d = json.loads(raw)

        b = d['booking']
        b['subtitle'] = c['booking_subtitle']
        b['note'] = c['booking_note']
        b['pricingNote'] = c['pricingNote']
        # WeChat is not a channel the site offers — remove the unused strings so
        # they cannot drift back into the UI.
        b.pop('wechat', None)
        b.pop('wechatId', None)

        h = d['howItWorks']
        h['step1Title'] = c['step1Title']
        h['step1Text'] = c['step1Text']
        h['step2Title'] = c['step2Title']
        h['step2Text'] = c['step2Text']
        h['step3Title'] = c['step3Title']
        h['step3Text'] = c['step3Text']

        d['seoPages']['bookingDesc'] = c['bookingDesc']

        if 'customNote' in c:
            d['routes']['route3']['customNote'] = c['customNote']

        d['inquiryBar'] = {'note': c['barNote'], 'cta': c['barCta']}

        out = json.dumps(d, ensure_ascii=False, indent=2).replace('\n', eol) + eol
        with io.open(path, 'w', encoding='utf-8', newline='') as f:
            f.write(out)
        print('updated', path, '| eol', repr(eol))


if __name__ == '__main__':
    main()
