/**
 * Phase 1 destination guides for the Sichuan Travel Guide.
 *
 * Every entry is written for its own place and search intent — nothing here
 * is a find-and-replace template. Prices, opening hours, ticket rules and
 * access conditions are deliberately left to "check locally / before travel"
 * because they change; business facts (fleet, prices, driver policy) are not
 * restated unless they match the private car page.
 *
 * `relatedTours` only references route slugs that already exist in
 * `src/content/routes.ts`. Where no published product exists, the page says so
 * and routes the visitor to an inquiry instead of inventing a tour.
 */

import type { DestinationGuideData, DestinationSlug } from './travel-guide-types';

export const destinations: Record<DestinationSlug, DestinationGuideData> = {
  chengdu: {
    slug: 'chengdu',
    region: 'explore-chengdu',
    regionLabel: 'Explore Chengdu',
    regionNumber: '01',
    name: 'Chengdu Travel Guide',
    shortName: 'Chengdu',
    metaTitle: 'Chengdu Travel Guide: Things to Do, Food & Life | Chengdu Journeys',
    metaDescription:
      'Plan your time in Chengdu: things to do, pandas, tea houses, Sichuan food, the Tibetan quarter, day trips, where to stay and how many days you need.',
    keywords: [
      'Chengdu travel guide',
      'things to do in Chengdu',
      'Chengdu itinerary',
      'Chengdu food guide',
      'Chengdu Tibetan quarter',
      'Chengdu panda base',
    ],
    updated: '2027-01-01',
    heroImage: '/images/chengdu-tea-house.jpg',
    heroImageAlt: 'Tea-house courtyard with bamboo chairs in Chengdu, Sichuan',
    subtitle:
      'City life, historic sights, pandas, Sichuan food and the Tibetan quarter — plus the day trips that make Chengdu a good base for the rest of Sichuan.',
    intro: [
      'Chengdu is the capital of Sichuan and the most common starting point for trips into the province. It is a large, flat city with an efficient metro, a famously unhurried tea-house culture and one of China’s most distinctive food scenes. It is also the gateway to the Tibetan highlands of Western Sichuan, roughly half a day’s drive to the west.',
      'This guide covers what is worth seeing, how to read the city’s neighbourhoods, what to eat and how many days to allow. It is written for independent travellers as much as for guests on our private day tours: use it to decide what you want to do, then choose whether to explore by metro and taxi or with a private car and driver.',
    ],
    quickFacts: [
      { label: 'Region', value: 'Sichuan Basin' },
      { label: 'Elevation', value: 'Around 500 m' },
      { label: 'Suggested stay', value: '2–4 days' },
      { label: 'Best for', value: 'Food, culture, pandas, day trips' },
    ],
    whyVisit: {
      lead:
        'Chengdu is one of the few Chinese cities that is genuinely easy to enjoy without a checklist. The attractions are spread across a compact centre, the food is part of daily life rather than a tourist performance, and the city works well as a base for short trips.',
      points: [
        {
          title: 'A city built around daily life',
          text: 'Tea houses, parks, street markets and evening food streets are not side attractions here — they are how the city works. Even a short stay gets better when you leave room for a morning in a park or an afternoon in a teahouse.',
        },
        {
          title: 'Pandas without a rush',
          text: 'The Chengdu Research Base of Giant Panda Breeding sits in the north-east of the city. Visiting early, before the heat and the crowds, is the single most useful planning decision for most first-time visitors.',
        },
        {
          title: 'A Tibetan quarter in the city',
          text: 'The streets around Wuhou Shrine have a long-established Tibetan community, with shops, restaurants and tea houses. It is a real neighbourhood, not a theme street — and a good first introduction before travelling further west.',
        },
        {
          title: 'An easy base for day trips',
          text: 'Dujiangyan, Mount Qingcheng, the Sanxingdui museum, Leshan and Mount Emei are all reachable as day trips or short overnight trips, which makes Chengdu a practical hub for a wider Sichuan itinerary.',
        },
      ],
    },
    attractions: {
      lead:
        'The city is usually explored in five overlapping layers: the headline sights, everyday local life, food, history and the quieter corners where Chengdu actually feels like itself.',
      groups: [
        {
          id: 'highlights',
          title: 'Chengdu Highlights',
          lead: 'The sights most first-time visitors know before they arrive — worth doing, especially early in the day.',
          items: [
            {
              name: 'Chengdu Research Base of Giant Panda Breeding',
              text: 'A large research and conservation site with bamboo-lined paths, panda enclosures and nursery areas. Pandas are most active in the morning; by late morning many are sleeping.',
              practical:
                'Allow 2–3 hours. The site is north-east of the centre; arrive at opening if you can, and check current ticket and booking rules before you go.',
            },
            {
              name: 'Wuhou Shrine',
              text: 'A temple complex dedicated to figures of the Three Kingdoms period, including Zhuge Liang and Liu Bei. The halls, courtyards and gardens are a readable introduction to Sichuan’s best-known historical era.',
              practical: 'Half a day with the adjacent Tibetan quarter; the streets around the entrance are busy at weekends.',
            },
            {
              name: 'Du Fu Thatched Cottage',
              text: 'The former residence of the Tang dynasty poet Du Fu, now a peaceful park with reconstructed thatched buildings, bamboo groves and a museum. It is a quiet contrast to the city’s busier sights.',
              practical: 'Allow 1.5–2 hours; combine with a walk in the nearby Huanhuaxi area.',
            },
            {
              name: 'People’s Park and Heming Teahouse',
              text: 'The city’s best-known public park, with a traditional covered teahouse, bamboo chairs, ear-cleaners and groups dancing or playing cards. It is the easiest place to understand Chengdu’s pace.',
              practical: 'Go in the morning or late afternoon; order a cup of tea and stay as long as you like.',
            },
          ],
        },
        {
          id: 'local-life',
          title: 'Local Life',
          lead: 'Chengdu’s everyday life is the main attraction for many visitors. These are places to slow down rather than tick off.',
          items: [
            {
              name: 'Tea houses',
              text: 'From the historic teahouses in People’s Park to smaller neighbourhood spots, tea is a social ritual. You order a covered cup of jasmine or local green tea, get a thermos of hot water and sit for hours.',
              practical: 'A cup typically costs a few tens of yuan; refills are usually free.',
            },
            {
              name: 'Neighbourhood wet markets',
              text: 'Morning markets are where the city’s food culture starts: vegetable stalls, tofu sellers, spice shops, dumpling counters and roasting chestnuts. They are also good, unpolished places to eat breakfast.',
              practical: 'Go before 10 a.m.; ask before photographing vendors or customers.',
            },
            {
              name: 'Mahjong and park culture',
              text: 'Mahjong tables appear in parks, tea houses and back lanes, especially in the afternoon. It is social, noisy and unhurried — watching is fine as long as you keep some distance.',
            },
            {
              name: 'Yulin neighbourhood',
              text: 'A leafy residential quarter northwest of the centre with small bars, cafés, bookshops and family-run restaurants. Yulin is a good place to eat without following a tourist list.',
              practical: 'Best in the evening; combine with a walk or a meal after a day of sightseeing.',
            },
          ],
        },
        {
          id: 'food',
          title: 'Food & Cuisine',
          lead: 'Sichuan cooking is more varied than the chilli-and-numbing-pepper reputation suggests. Expect fragrance, fermented beans, pickled vegetables, sweet notes and plenty of dishes that are not aggressively hot.',
          items: [
            {
              name: 'Sichuan hotpot',
              text: 'A bubbling pot of spicy beef-tallow broth, usually ordered as a split “mandarin duck” pot with a mild side. You cook thinly sliced beef, tripe, vegetables, mushrooms and tofu at the table.',
              practical: 'Ask for a mild or split broth if you are unsure; dipping sauces at the table balance the heat.',
            },
            {
              name: 'Chuanchuan xiang',
              text: 'Skewers of meat and vegetables cooked in a spicy broth and eaten with a dry or oily dipping spice mix. It is casual, fast and usually cheaper than hotpot.',
            },
            {
              name: 'Mapo tofu and kung pao chicken',
              text: 'The two dishes most associated with Sichuan cooking: soft tofu in a fragrant, numbing bean-paste sauce, and diced chicken with dried chillies, peanuts and a sweet-savoury glaze.',
            },
            {
              name: 'Noodles and snacks',
              text: 'Dan dan noodles, sweet water noodles, Zhong dumplings, wontons in chilli oil and tiger-skin peppers make up the city’s snack repertoire. They are often best at small, busy shops.',
            },
            {
              name: 'Sichuan opera and a meal',
              text: 'Sichuan opera houses across the centre offer short evening shows with face-changing, tea and snacks. They are touristy, but a convenient way to see the performance style.',
            },
          ],
        },
        {
          id: 'culture',
          title: 'Culture & History',
          lead: 'Sichuan’s history runs from the ancient Shu civilisation to the Three Kingdoms and the Tang dynasty. These places add context to the city.',
          items: [
            {
              name: 'Jinsha Site Museum',
              text: 'An archaeological site and museum about the ancient Shu civilisation, known for gold and jade objects including the Sun and Immortal Birds gold foil. It is in the west of the city and pairs well with a museum-focused morning.',
              practical: 'Allow 2 hours; closed on some Mondays — check before visiting.',
            },
            {
              name: 'Sanxingdui Museum (day trip)',
              text: 'One of China’s most important archaeological museums, in Guanghan north of Chengdu, known for huge bronze masks, sacred tree bronzes and the mystery of the ancient Shu state. It is outside the city and needs a half day or a full day trip.',
              practical: 'See the Around Chengdu section for practical planning; our Around Chengdu guide covers the region.',
            },
            {
              name: 'Wenshu Monastery',
              text: 'A large and still-active Buddhist monastery in the centre, with gardens, a vegetarian restaurant and a popular tea house. It is an easy, calm stop between the main sights.',
            },
            {
              name: 'Sichuan opera',
              text: 'A regional opera style known for high-pitched singing, comic routines and face-changing (bian lian). Venues in the city stage compact tourist-oriented programmes most evenings.',
            },
          ],
        },
        {
          id: 'hidden',
          title: 'Hidden Chengdu',
          lead: 'Quieter corners and residential areas that reward a half-day of wandering.',
          items: [
            {
              name: 'Wuhouci Tibetan Quarter',
              text: 'The streets around Wuhou Shrine and Hengjie are home to Tibetan shops, restaurants, prayer flags and tea houses. It is the natural starting point for Tibetan culture in Chengdu — and the meeting area for our Chengdu Tibetan Walking Tour.',
              practical: 'Ask before photographing people, shops or religious items; it is a working community.',
            },
            {
              name: 'Wangjianglou Park',
              text: 'A riverside park on the Jinjiang, known for its bamboo collection and its connection to the Tang poet Xue Tao. It is quiet, green and popular with local families.',
            },
            {
              name: 'Dongjiao Memory',
              text: 'A former industrial complex converted into a creative park with exhibitions, design shops, cafés and music venues. The red-brick factory buildings and pipework give it a different feel from the rest of Chengdu.',
            },
            {
              name: 'Kuanzhai Alley (with realistic expectations)',
              text: 'Three restored Qing-era lanes with courtyard architecture, teahouses and snack stalls. It is attractive but very busy; go early or treat it as a short stop rather than a whole afternoon.',
            },
          ],
        },
      ],
    },
    bestTime: {
      lead:
        'Chengdu has a humid subtropical climate: mild winters, hot summers and a lot of soft, overcast weather. The city is a year-round destination, but the season changes what is comfortable and what is possible in the surrounding mountains.',
      seasons: [
        {
          label: 'Mar–May',
          title: 'Spring',
          text: 'Mild and pleasant, with blossoms in the parks and the start of the highland travel season. Rain is common but usually light. Good for city walking and day trips.',
        },
        {
          label: 'Jun–Aug',
          title: 'Summer',
          text: 'Hot and humid, often above 30°C, with afternoon downpours. Sightseeing is easier in the morning; this is also the green season in Western Sichuan, though the mountains see more rain.',
        },
        {
          label: 'Sep–Nov',
          title: 'Autumn',
          text: 'Many visitors’ preferred window: comfortable temperatures, clearer air and the best conditions for nearby mountains. October is also a busy national holiday period, so transport and hotels fill early.',
        },
        {
          label: 'Dec–Feb',
          title: 'Winter',
          text: 'Cool and often grey, rarely freezing. It is the quietest season in the city, with hotpot and teahouses at their most enjoyable; mountain roads further west can be icy.',
        },
      ],
      note:
        'Check the local forecast before day trips: the mountains west of Chengdu are significantly cooler and wetter than the city at any time of year.',
    },
    gettingThere: {
      lead:
        'Chengdu is well connected by air, high-speed rail and road. Once you are in the city, the metro and taxis handle most sights; a private car becomes more useful for day trips and for reaching the Tibetan quarter and outer sights efficiently.',
      options: [
        {
          mode: 'By air',
          detail:
            'Chengdu has two international airports: Shuangliu (CTU) closer to the city centre and Tianfu (TFU) further south-east. Check which airport your flight uses and allow 30–70 minutes into the centre depending on traffic.',
        },
        {
          mode: 'By high-speed rail',
          detail:
            'Chengdu is a major rail hub, with fast trains to Chongqing, Xi’an, Leshan, Emei and other cities. Arriving by train is often quicker and less weather-dependent than flying.',
        },
        {
          mode: 'In the city',
          detail:
            'The metro is cheap, reliable and easy to navigate with a map or payment app. Metered taxis and ride-hailing work well for shorter hops and evenings; the centre is compact enough that many sights are 15–30 minutes apart by road.',
        },
        {
          mode: 'Day trips and the highlands',
          detail:
            'Dujiangyan and Mount Qingcheng are about 1–1.5 hours by road, Leshan 2–2.5 hours and the Western Sichuan highlands 4–8 hours. A private car and driver removes the need to connect buses or trains in places where stations are far from the sights.',
        },
      ],
      note:
        'If you are arriving from a long-haul flight, give yourself a full day in the city before heading to altitude. Our guides explain how to plan that transition.',
    },
    days: {
      lead:
        'How many days you give Chengdu depends on whether it is the whole trip or the start of a longer Sichuan journey. Most visitors underestimate how much time the day trips take.',
      options: [
        {
          label: '2 days',
          title: 'The essential city',
          text: 'One day for pandas, Wuhou Shrine and the Tibetan quarter; one day for Du Fu Thatched Cottage, People’s Park tea and a neighbourhood evening. This is the minimum for a relaxed first visit.',
        },
        {
          label: '3 days',
          title: 'City plus one day trip',
          text: 'Add Dujiangyan & Mount Qingcheng or the Sanxingdui museum. Three days lets you see Chengdu without rushing and still spend a full day outside it.',
        },
        {
          label: '4–5 days',
          title: 'A proper Sichuan base',
          text: 'Chengdu at a slow pace plus two day trips or a short overnight to Leshan and Mount Emei. This also works well as an acclimatisation base before Western Sichuan.',
        },
        {
          label: '1 day',
          title: 'A long layover or first taste',
          text: 'Choose one priority: pandas in the morning and People’s Park in the afternoon, or one full day trip. Trying to cover pandas, two museums and a night market in one day leaves no time to enjoy any of them.',
        },
      ],
    },
    stay: {
      lead:
        'Chengdu’s centre is easy to cross, so where you stay matters more for atmosphere and evenings than for sightseeing access. Pick one neighbourhood and treat the rest as a taxi or metro ride away.',
      areas: [
        {
          name: 'Chunxi Road and Taikoo Li',
          text: 'The commercial heart, with restaurants, shops and the historic Daci Temple complex. Convenient for first-time visitors and late evenings, but busy and not particularly quiet.',
        },
        {
          name: 'Wuhouci and the Tibetan quarter',
          text: 'Good for Wuhou Shrine, Tibetan restaurants and a more textured streetscape. It is a little less polished than the city centre and very convenient for early starts toward the west.',
        },
        {
          name: 'Yulin and the south-west neighbourhoods',
          text: 'A residential area with small bars, cafés and family restaurants. Good if you want a more local evening atmosphere and do not mind taking a taxi or metro to the headline sights.',
        },
        {
          name: 'People’s Park and Kuanzhai Alley',
          text: 'Central and historic, within walking distance of parks, teahouses and the old lanes. Hotels here range from small guesthouses to larger chains; choose a quieter side street if you are sensitive to noise.',
        },
      ],
      note:
        'Chengdu hotels sell out or raise rates during Chinese public holidays, especially the National Day week in early October. Book well ahead if travelling then.',
    },
    eat: {
      lead:
        'You can eat well at almost any price point in Chengdu, and the best meals are often simple. Look for busy places with a short menu, and order a little less chilli than you think you want at first.',
      dishes: [
        {
          name: 'Sichuan hotpot',
          text: 'Choose a split pot, add beef, tripe, shrimp paste, lotus root, mushrooms and leafy greens. The oily, spicy broth is the main event; the sesame-oil dipping sauce cools it slightly.',
        },
        {
          name: 'Chuanchuan xiang',
          text: 'Pick skewers from a fridge, choose how spicy you want the broth, and pay by the skewer. A great low-commitment way to try dozens of ingredients.',
        },
        {
          name: 'Dan dan noodles and sweet water noodles',
          text: 'Small bowls of noodles with chilli oil, minced pork, peanuts, pickled vegetables or a sweet, thick sauce. Often eaten for breakfast or as a mid-morning snack.',
        },
        {
          name: 'Mapo tofu',
          text: 'Silken tofu in a deeply savoury sauce with fermented broad beans, chilli and Sichuan pepper. Ask for “wei la” (mild) if you want the aroma without the full heat.',
        },
        {
          name: 'Leshan-style sweet-skinned duck',
          text: 'A Sichuan classic found in Chengdu and Leshan: roast duck lacquered with a sweet, sticky glaze. Good to share and not spicy at all.',
        },
      ],
      note:
        'Street food stalls and small restaurants are generally busy and fresh, but use judgment with raw or lukewarm food. Tap water is not for drinking; bottled or boiled water is easy to find.',
    },
    tips: {
      lead: 'Small practical habits make a short Chengdu stay much smoother.',
      items: [
        {
          title: 'Go early for pandas',
          text: 'The panda base gets hot and crowded. Aim to be there around opening time, then return to the city for lunch and a teahouse.',
        },
        {
          title: 'Carry your passport',
          text: 'Hotels register foreign guests with a passport, and some attractions or transport bookings may ask for it. Keep a photo of your passport and visa separately.',
        },
        {
          title: 'Payment and connectivity',
          text: 'Alipay and WeChat Pay are widely accepted and can be linked to international cards. Keep a small amount of cash as backup, and download a translation app and offline map before you arrive.',
        },
        {
          title: 'Respect the Tibetan quarter',
          text: 'The area around Wuhouci is residential and commercial, not a museum. Ask before photographing people, shrines or shops, and avoid photographing religious ceremonies without permission.',
        },
        {
          title: 'Do not overplan the first day',
          text: 'Chengdu rewards an unhurried pace. Pick two or three things per day and leave room for a long lunch or tea house.',
        },
      ],
    },
    itineraries: {
      lead:
        'These are simple shapes you can follow independently or adapt into a private day tour. They assume you are staying in central Chengdu.',
      note:
        'Tickets, opening hours and traffic vary. The day plans are suggestions rather than fixed schedules; any product quote confirms what is included before you book.',
      ideas: [
        {
          title: 'Pandas, the Three Kingdoms and the Tibetan quarter',
          duration: '1 day',
          summary:
            'A classic first day: pandas early, then Wuhou Shrine and the Tibetan quarter in the afternoon, ending with a hotpot dinner.',
          stops: [
            'Early morning: Chengdu Research Base of Giant Panda Breeding',
            'Late morning: Wuhou Shrine and the surrounding streets',
            'Lunch: Tibetan restaurant or a Sichuan street-side shop',
            'Afternoon: People’s Park and Heming Teahouse',
            'Evening: hotpot or chuanchuan xiang',
          ],
          bestFor: 'First-time visitors with one full day',
          routeSlug: 'chengdu-panda-base-private-day-trip',
        },
        {
          title: 'Chengdu at your own pace',
          duration: '1 day',
          summary:
            'A slower day for food, tea houses and neighbourhood life, skipping the headline sights in favour of the city itself.',
          stops: [
            'Morning: wet market and noodle breakfast',
            'Mid-morning: tea house and park',
            'Afternoon: Yulin or Dongjiao Memory',
            'Evening: Sichuan opera or a long dinner',
          ],
          bestFor: 'Return visitors, food-lovers and slower travellers',
          routeSlug: 'chengdu-at-your-pace-private-day-tour',
        },
        {
          title: 'Chengdu plus Dujiangyan or Sanxingdui',
          duration: '2 days',
          summary:
            'Spend one day in the city and one day outside it — either the ancient irrigation system at Dujiangyan with Mount Qingcheng, or the bronze-age treasures of Sanxingdui.',
          stops: [
            'Day 1: city highlights and Tibetan quarter',
            'Day 2: Dujiangyan & Mount Qingcheng, or Sanxingdui Museum',
          ],
          bestFor: 'Travellers with two days who want variety',
          routeSlug: 'dujiangyan-qingcheng-mountain-private-day-trip',
        },
        {
          title: 'A Tibetan culture half-day',
          duration: 'Half day',
          summary:
            'Walk the Wuhouci Tibetan quarter with a local guide, visit a temple and tea house, and taste Tibetan snacks. Our shared walking tour runs as a small-group experience.',
          stops: [
            'Gaoshengqiao meeting point',
            'Wuhouci Tibetan Quarter walk',
            'Buddhist temple visit',
            'Tea house and Tibetan snacks',
          ],
          bestFor: 'Curious travellers who want context before heading to the highlands',
        },
      ],
    },
    relatedDestinations: [
      {
        slug: 'dujiangyan-qingcheng-mountain',
        note: 'An easy day trip: the UNESCO-listed irrigation system, old town and Taoist mountain.',
      },
      {
        slug: 'leshan-mount-emei',
        note: 'Two to three days for the Leshan Giant Buddha and the trails and summit of Mount Emei.',
      },
      {
        slug: 'mount-siguniang',
        note: 'The closest big snow-mountain scenery from Chengdu, usually visited over two to three days.',
      },
    ],
    relatedTours: [
      {
        routeSlug: 'chengdu-at-your-pace-private-day-tour',
        name: 'Chengdu at Your Pace',
        note: 'A private city day shaped around your interests — neighbourhoods, tea houses, food and local life.',
      },
      {
        routeSlug: 'chengdu-panda-base-private-day-trip',
        name: 'Chengdu Panda Base Private Day Trip',
        note: 'An early-morning private visit to the panda base with a private vehicle and driver.',
      },
      {
        routeSlug: 'dujiangyan-qingcheng-mountain-private-day-trip',
        name: 'Dujiangyan & Qingcheng Mountain Private Day Trip',
        note: 'An easy one-day private escape to the irrigation system and Qingcheng Mountain.',
      },
    ],
    alsoRelevant: [
      {
        routeSlug: 'tibetan-walk-chengdu',
        name: 'Chengdu Tibetan Walking Tour',
        note: 'A two-hour small-group walking introduction to the Wuhouci Tibetan Quarter, temples, tea houses and Tibetan snacks.',
      },
    ],
    faq: [
      {
        q: 'Is Chengdu worth visiting on its own?',
        a: 'Yes. Chengdu has enough to fill two or three days comfortably — pandas, historic sights, food, tea-house culture and the Tibetan quarter — and it is also the natural starting point for day trips and Western Sichuan. Many visitors combine the city with one or two days outside it.',
      },
      {
        q: 'Do I need a tour guide in Chengdu?',
        a: 'No. The metro, taxis and translation apps make independent sightseeing straightforward. A guide adds most value when you want context on Sichuan food, Tibetan culture or history, or when language makes small local restaurants and tea houses harder to navigate.',
      },
      {
        q: 'Is Chengdu easy for visitors who do not speak Chinese?',
        a: 'It is manageable. Younger staff in hotels and larger restaurants often speak some English; smaller shops may not. A translation app, screenshots of place names in Chinese and a map app will cover most situations. Our private drivers are not tour guides, and English-speaking driver service is included by default only on the Premium tier.',
      },
      {
        q: 'How many days do I need in Chengdu?',
        a: 'Two full days is the minimum for a relaxed visit. Three days lets you add a day trip to Dujiangyan, Qingcheng Mountain or Sanxingdui. If Chengdu is the start of a Western Sichuan trip, two days in the city is usually enough before heading to altitude.',
      },
      {
        q: 'Is the Wuhouci Tibetan quarter worth visiting?',
        a: 'Yes, especially if you are interested in Tibetan culture or planning to travel west. It is a living neighbourhood with Tibetan restaurants, shops, tea houses and the nearby Wuhou Shrine. Treat it with the same respect you would any residential community.',
      },
      {
        q: 'What is the best area to stay in Chengdu?',
        a: 'Chunxi Road and Taikoo Li are convenient for first-time visitors; Wuhouci suits those interested in the Tibetan quarter and sights on the west side; Yulin is good for a more local evening atmosphere. The centre is compact, so no area is badly located.',
      },
      {
        q: 'Can I visit pandas and another sight in one day?',
        a: 'Yes. A morning at the panda base followed by Wuhou Shrine, People’s Park or the Tibetan quarter is a comfortable full day. Trying to add a day trip such as Dujiangyan or Leshan on the same day is too rushed.',
      },
    ],
    inquiryLabel: 'Ask about a private Chengdu day',
  },

  'dujiangyan-qingcheng-mountain': {
    slug: 'dujiangyan-qingcheng-mountain',
    region: 'around-chengdu',
    regionLabel: 'Around Chengdu',
    regionNumber: '02',
    name: 'Dujiangyan & Mount Qingcheng Travel Guide',
    shortName: 'Dujiangyan & Qingcheng',
    metaTitle: 'Dujiangyan & Mount Qingcheng Travel Guide | Chengdu Journeys',
    metaDescription:
      'A practical guide to Dujiangyan and Mount Qingcheng: what to see, front versus back mountain, how to get there from Chengdu, how long to allow and when to go.',
    keywords: [
      'Dujiangyan travel guide',
      'Mount Qingcheng travel guide',
      'Dujiangyan irrigation system',
      'Qingcheng Mountain front back',
      'Dujiangyan day trip from Chengdu',
    ],
    updated: '2027-01-01',
    heroImage: '/images/dujiangyan-qingcheng.jpg',
    heroImageAlt: 'The Dujiangyan irrigation system and river in Sichuan',
    heroImageCredit: 'Dujiangyan — xiquinhosilva / Wikimedia Commons, CC BY 2.0 (cropped)',
    subtitle:
      'A 2,200-year-old irrigation system that still works, a riverside old town and a Taoist mountain — one of the most satisfying day trips from Chengdu.',
    intro: [
      'Dujiangyan sits about 60 km northwest of Chengdu, where the Min River comes down from the mountains and spreads into the Chengdu Plain. Its irrigation system, begun in the 3rd century BC, still diverts water to farms across the plain and is a UNESCO World Heritage Site along with Mount Qingcheng.',
      'Most visitors treat the two as one day trip, but they are different experiences: Dujiangyan is about engineering, history and the lively old town around Nanqiao, while Mount Qingcheng is a wooded Taoist mountain with two separate scenic areas. This guide explains how to choose between them and how to combine them without spending the whole day in a vehicle.',
    ],
    quickFacts: [
      { label: 'Distance from Chengdu', value: 'About 60 km northwest' },
      { label: 'Typical drive', value: '1–1.5 hours each way' },
      { label: 'Suggested time', value: '1–2 days' },
      { label: 'Best for', value: 'History, engineering, hiking, old-town evenings' },
    ],
    whyVisit: {
      lead:
        'Dujiangyan is the rare historic site that still does its original job. The combination of a working ancient engineering system, a walkable old town, a Taoist mountain and easy access from Chengdu makes it one of the province’s most balanced short trips.',
      points: [
        {
          title: 'A working piece of ancient engineering',
          text: 'The system splits the Min River into the inner and outer channels without a dam, using a fish-mouth diversion, a spillway and a narrow outlet cut through rock. Seeing the water move through it explains 2,200 years of Chengdu’s agriculture better than any museum.',
        },
        {
          title: 'Two mountains for two different moods',
          text: 'Qingcheng’s Front Mountain is dense with temples, pavilions and Taoist heritage; the Back Mountain is greener, quieter and better for a longer hike. You can pick one or split them across two days.',
        },
        {
          title: 'An old town worth the evening',
          text: 'Guanxian Ancient City and the Nanqiao bridge are pleasant to wander after the day trippers leave. The bridge is especially atmospheric after dark when its lanterns are lit.',
        },
        {
          title: 'One of the easiest escapes from Chengdu',
          text: 'A direct train or a short drive makes this feasible even on a short trip. Unlike Leshan or Mount Emei, it does not require a 6 a.m. start.',
        },
      ],
    },
    attractions: {
      lead:
        'Dujiangyan and Mount Qingcheng each have their own highlights. If you only have one day, choose one main site and add a short second stop rather than trying to see everything.',
      groups: [
        {
          id: 'dujiangyan',
          title: 'Dujiangyan Irrigation System',
          items: [
            {
              name: 'Yuzui (Fish Mouth)',
              text: 'The pointed diversion that splits the Min River into two channels: the inner channel feeds the plain, while the outer channel carries excess water away.',
            },
            {
              name: 'Feishayan (Flying Sand Spillway)',
              text: 'A low gap in the inner embankment that releases excess floodwater and lets silt settle out of the flow — the clever part of the design.',
            },
            {
              name: 'Baopingkou (Bottle-Neck Channel)',
              text: 'A narrow channel cut through rock that controls how much water enters the Chengdu Plain. It is the most dramatic part of the system and the reason the scheme still works.',
            },
            {
              name: 'Anlan Suspension Bridge and Erwang Temple',
              text: 'A rebuilt suspension bridge crosses the river toward Erwang Temple, dedicated to Li Bing and his son. The views back over the river show how the pieces fit together.',
            },
          ],
        },
        {
          id: 'old-town',
          title: 'Old Town and Nanqiao',
          items: [
            {
              name: 'Guanxian Ancient City',
              text: 'The old town around the irrigation system, with stone lanes, tea houses and snack shops. It is touristic in the centre but still pleasant in the morning and evening.',
            },
            {
              name: 'Nanqiao Bridge',
              text: 'A covered wooden bridge over the river, rebuilt in traditional style. It is the best spot for an evening walk and a good orientation point for the old town.',
            },
            {
              name: 'Dujiangyan Panda Base (Panda Valley)',
              text: 'A quieter panda research and conservation base in the hills near Qingcheng, often visited instead of or alongside the Chengdu base. Visitor arrangements can change — check directly before planning your day around it.',
            },
          ],
        },
        {
          id: 'qingcheng-front',
          title: 'Mount Qingcheng — Front Mountain',
          lead: 'The cultural side of the mountain: temples, pavilions and Taoist history, with a cable car and steep stone steps.',
          items: [
            {
              name: 'Jianfu Palace',
              text: 'The temple near the main entrance and the usual starting point for the climb. From here paths lead up through dense forest to the main temples.',
            },
            {
              name: 'Tianshi Cave',
              text: 'One of the mountain’s most important Taoist sites, set into the slope with courtyards and shrines. It is a natural mid-point for a rest.',
            },
            {
              name: 'Shangqing Palace and Laojun Pavilion',
              text: 'Higher up, the atmosphere gets quieter and the views open over the forest. The summit pavilion at Laojun Pavilion is the usual goal of the climb.',
            },
            {
              name: 'Practical note',
              text: 'The cable car and a small lake crossing can shorten the climb, but both are weather-dependent. The Front Mountain can be done in 3–4 hours at an easy pace or longer to see every temple.',
            },
          ],
        },
        {
          id: 'qingcheng-back',
          title: 'Mount Qingcheng — Back Mountain',
          lead: 'The wilder side: streams, waterfalls and longer forest trails, with far fewer historic buildings.',
          items: [
            {
              name: 'Forest and stream trails',
              text: 'A loop of paths follows streams and waterfalls through thick bamboo and mixed forest. It is more of a hike than a sightseeing circuit, with steps and slippery stones after rain.',
            },
            {
              name: 'Why choose it',
              text: 'If you want exercise, shade and fewer people rather than temples, the Back Mountain is the better choice. Allow at least half a day and proper shoes.',
            },
            {
              name: 'Practical note',
              text: 'The two mountains are separate destinations with separate tickets and entrances. Do not assume you can move between them on foot in an hour.',
            },
          ],
        },
      ],
    },
    bestTime: {
      lead:
        'Spring and autumn are the most comfortable seasons for both the old town and the mountain. Summer is cooler on the slopes but wetter; winter is quiet but can be cold and slippery.',
      seasons: [
        {
          label: 'Mar–May',
          title: 'Spring',
          text: 'Mild temperatures, fresh bamboo and manageable crowds outside public holidays. Pack a light rain jacket — drizzle is common.',
        },
        {
          label: 'Jun–Aug',
          title: 'Summer',
          text: 'Hot in the town, noticeably cooler on Qingcheng. Afternoon rain and thunderstorms are common; trails can be slippery and occasional closures happen after heavy rain.',
        },
        {
          label: 'Sep–Nov',
          title: 'Autumn',
          text: 'The clearest and most comfortable time. Weekends and the National Day holiday are busy; weekdays are much calmer.',
        },
        {
          label: 'Dec–Feb',
          title: 'Winter',
          text: 'Quiet and often overcast. Snow is rare in the town but possible on the mountain; icy steps and seasonal cable-car maintenance are worth checking before you go.',
        },
      ],
      note:
        'Check the official ticket and cable-car notices on the day: mountain weather can close trails or suspend cable cars with little notice.',
    },
    gettingThere: {
      lead:
        'Dujiangyan is easy to reach by high-speed train or by road. Mount Qingcheng is a few kilometres further on, and a private car is the simplest way to cover both parts of the day.',
      options: [
        {
          mode: 'High-speed train',
          detail:
            'Trains run from Chengdu to Dujiangyan in roughly 30–40 minutes. From Dujiangyan station, taxis or local transport connect to the irrigation system, Qingcheng Front Mountain and Qingcheng Back Mountain.',
        },
        {
          mode: 'Private car or taxi',
          detail:
            'A door-to-door drive takes about 1–1.5 hours each way. This is the most flexible option for visiting both Dujiangyan and one Qingcheng mountain in a day, or for an early start on the Back Mountain.',
        },
        {
          mode: 'Organised day tour',
          detail:
            'Our Dujiangyan & Qingcheng Mountain Private Day Trip covers the main irrigation site and Qingcheng Front Mountain with a private vehicle and driver. Tickets, meals and guiding are not automatically included; the written quote sets out exactly what is covered.',
        },
        {
          mode: 'Between the sites',
          detail:
            'Allow 20–30 minutes by road between the Dujiangyan irrigation system and Qingcheng Front Mountain, and a little longer to the Back Mountain. Public buses exist but add time and uncertainty.',
        },
      ],
      note:
        'Drivers are not tour guides. If you want historical commentary at Dujiangyan and Qingcheng, a professional guide can be arranged separately and confirmed before booking.',
    },
    days: {
      lead:
        'One day is enough for an introduction; two days lets you see both sides of the mountain and enjoy the old town without rushing.',
      options: [
        {
          label: '1 day',
          title: 'Dujiangyan + Qingcheng Front Mountain',
          text: 'The classic combination: irrigation system in the morning, lunch in the old town, then Qingcheng Front Mountain or a relaxed afternoon at Nanqiao. It is full but not exhausting if you use the cable car.',
        },
        {
          label: '2 days',
          title: 'Old town, Panda Valley and the Back Mountain',
          text: 'Day one for the irrigation system, old town and a slow evening by the bridge; day two for the Back Mountain hike or Panda Valley. This is the better choice for walkers and photographers.',
        },
        {
          label: '1 day (easy)',
          title: 'Dujiangyan only',
          text: 'The irrigation system, Erwang Temple, Anlan Bridge and the old town make a fulfilling day at a gentle pace — a good option for families or anyone who wants to avoid a mountain climb.',
        },
        {
          label: 'Add an evening',
          title: 'Stay overnight in Dujiangyan',
          text: 'Staying one night lets you see Nanqiao after dark and start on the mountain before the day-trip crowds arrive. It is one of the easiest overnight breaks from Chengdu.',
        },
      ],
    },
    stay: {
      lead:
        'Most people visit Dujiangyan as a day trip, but an overnight makes the old town far more enjoyable. Choose between staying in the town or close to the mountain entrance.',
      areas: [
        {
          name: 'Dujiangyan town centre',
          text: 'Best for the irrigation system, Nanqiao and restaurants. Hotels near the old town make it easy to walk out for dinner and see the bridge lit up.',
        },
        {
          name: 'Near Qingcheng Front Mountain',
          text: 'Quiet guesthouses and small hotels close to the entrance, convenient for an early start up the mountain. Good for a second night if you want to hike without driving in the morning.',
        },
        {
          name: 'Near Qingcheng Back Mountain',
          text: 'More rural and scenic, with farmhouse-style guesthouses. Best if hiking is the main purpose of your visit and you have your own transport.',
        },
      ],
      note:
        'Hotel quality varies widely between small guesthouses. Book ahead for weekends, national holidays and the autumn season, and confirm heating in winter.',
    },
    eat: {
      lead:
        'Dujiangyan has its own mountain-style Sichuan cooking, heavier on cured meats, mountain vegetables and tofu than the city. The old town is also good for casual snacks.',
      dishes: [
        {
          name: 'Qingcheng cured pork',
          text: 'Cured pork belly (lao la rou) stir-fried with garlic shoots, bamboo or mountain vegetables. Savoury, smoky and not usually chili-hot.',
        },
        {
          name: 'Ginkgo chicken soup',
          text: 'A mild, clear chicken broth with ginkgo nuts, often served in the Qingcheng area as a warming set meal. A good choice if you need a break from chili.',
        },
        {
          name: 'Mountain tofu and bamboo shoots',
          text: 'Fresh tofu, bamboo and wild vegetables appear on most local menus. Quality depends on the season, so ask what is in season.',
        },
        {
          name: 'Old-town snacks',
          text: 'Along the old town lanes you will find snacks such as rice cakes, pickled vegetables and sweet rice balls. Good for a light lunch between sights.',
        },
      ],
      note:
        'Restaurants right at the main attraction entrance charge tourist prices; walk a few minutes into the old town for generally better value.',
    },
    tips: {
      lead: 'A few practical points make the day smoother.',
      items: [
        {
          title: 'Choose Front or Back Mountain deliberately',
          text: 'Front Mountain is about temples and Taoist heritage; Back Mountain is about a longer forest hike. Trying to do both in one day is possible only in a hurry, and usually not worth it.',
        },
        {
          title: 'Wear grippy shoes',
          text: 'Stone steps on the mountain are worn and can be slick in rain. Sandals or smooth-soled trainers make the descent uncomfortable.',
        },
        {
          title: 'Go to the irrigation system early',
          text: 'Large tour groups arrive mid-morning. Being there near opening gives you the waterworks and the bridge with far fewer people.',
        },
        {
          title: 'Bring a rain layer',
          text: 'The mountain makes its own weather; a light waterproof jacket is more useful than an umbrella on windy paths.',
        },
        {
          title: 'Remember tickets and cable cars are separate',
          text: 'Attraction tickets, the Qingcheng cable car and boat crossing are separate costs. They are not automatically included in a private day-trip quote unless the quote says so.',
        },
      ],
    },
    itineraries: {
      lead:
        'These are the most practical ways to struct days around Dujiangyan and Mount Qingcheng.',
      note:
        'The one-day itinerary below matches our Dujiangyan & Qingcheng Mountain Private Day Trip. It is a suggested plan: opening hours, traffic and weather can reorder the day.',
      ideas: [
        {
          title: 'Classic day trip: irrigation system and Qingcheng Front Mountain',
          duration: '1 day',
          summary:
            'Leave Chengdu early, see the irrigation system in the morning, then have lunch in the old town and climb Qingcheng Front Mountain in the afternoon.',
          stops: [
            'Morning: Dujiangyan Irrigation System — Yuzui, Feishayan, Baopingkou, Anlan Bridge',
            'Lunch: Guanxian old town',
            'Afternoon: Qingcheng Front Mountain (cable car if it is running)',
            'Late afternoon: Nanqiao Bridge before returning to Chengdu',
          ],
          bestFor: 'First-time visitors who want both sights in one day',
          routeSlug: 'dujiangyan-qingcheng-mountain-private-day-trip',
        },
        {
          title: 'Two-day gentle weekend',
          duration: '2 days',
          summary:
            'A relaxed overnight with the old town in the evening and the mountain on the second morning.',
          stops: [
            'Day 1: irrigation system, Erwang Temple and Nanqiao in the evening',
            'Day 2: Qingcheng Front Mountain or Back Mountain hike, then back to Chengdu',
          ],
          bestFor: 'Couples, photographers and slower travellers',
        },
        {
          title: 'Hikers’ day',
          duration: '1 long day',
          summary:
            'Skip the irrigation system and spend the day on Qingcheng Back Mountain, followed by a late lunch in a mountain guesthouse.',
          stops: [
            'Early transfer to Qingcheng Back Mountain',
            'Half-day forest and stream loop',
            'Late lunch and return to Chengdu',
          ],
          bestFor: 'Walkers who have already seen Chengdu’s cultural sights',
        },
      ],
    },
    relatedDestinations: [
      {
        slug: 'chengdu',
        note: 'The natural base for this day trip, with pandas, tea houses and the Tibetan quarter.',
      },
      {
        slug: 'leshan-mount-emei',
        note: 'Another major day-trip and short-break option south of Chengdu, better over two to three days.',
      },
      {
        slug: 'mount-siguniang',
        note: 'Dujiangyan is on the road toward the highlands; the two can be combined on a multi-day Western Sichuan trip.',
      },
    ],
    relatedTours: [
      {
        routeSlug: 'dujiangyan-qingcheng-mountain-private-day-trip',
        name: 'Dujiangyan & Qingcheng Mountain Private Day Trip',
        note: 'A private day trip from Chengdu to the ancient irrigation system and Qingcheng Mountain, quoted for your date and group.',
      },
    ],
    faq: [
      {
        q: 'Is Dujiangyan worth visiting?',
        a: 'Yes, especially if you like history and engineering. It is a UNESCO-listed irrigation system built over 2,200 years ago that still supplies the Chengdu Plain, and the old town and mountain make it a well-rounded day trip rather than a single monument.',
      },
      {
        q: 'Should I visit Qingcheng Front Mountain or Back Mountain?',
        a: 'Choose Front Mountain for Taoist temples and the classic cultural climb, and Back Mountain for a longer, greener hike with streams and waterfalls. They have separate entrances and tickets. If you only have one day with Dujiangyan, Front Mountain is the easier combination.',
      },
      {
        q: 'Can I visit Dujiangyan and Mount Qingcheng in one day?',
        a: 'Yes, if you start early and accept a fairly full day. Visit the irrigation system in the morning, have lunch in the old town and take the cable car on Qingcheng Front Mountain in the afternoon. Trying to add the Back Mountain as well would be too much.',
      },
      {
        q: 'How do I get from Chengdu to Dujiangyan?',
        a: 'High-speed trains reach Dujiangyan in roughly 30–40 minutes, after which you need a taxi or local transport to reach the sights. A private car takes about 1–1.5 hours door to door and is more convenient if you want to combine Dujiangyan with Mount Qingcheng in one day.',
      },
      {
        q: 'Do I need a guide for Dujiangyan and Qingcheng Mountain?',
        a: 'No, the sites are signposted and easy to visit independently. A guide adds historical context, especially at the irrigation system. Our private car service includes a driver, not a guide; a professional English-speaking guide can be arranged separately.',
      },
      {
        q: 'What should I wear for Mount Qingcheng?',
        a: 'Comfortable shoes with grip, layered clothing and a light rain jacket. The stone steps can be steep and slippery, and the mountain is cooler and wetter than Chengdu. A small backpack with water and snacks is useful on the Back Mountain.',
      },
    ],
    inquiryLabel: 'Ask about Dujiangyan & Qingcheng',
  },

  'leshan-mount-emei': {
    slug: 'leshan-mount-emei',
    region: 'around-chengdu',
    regionLabel: 'Around Chengdu',
    regionNumber: '02',
    name: 'Leshan Giant Buddha & Mount Emei Travel Guide',
    shortName: 'Leshan & Mount Emei',
    metaTitle: 'Leshan Giant Buddha & Mount Emei Travel Guide | Chengdu Journeys',
    metaDescription:
      'Plan a trip to Leshan and Mount Emei: the Giant Buddha, Golden Summit, how many days, getting there from Chengdu, where to stay, food and weather tips.',
    keywords: [
      'Leshan Giant Buddha travel guide',
      'Mount Emei travel guide',
      'Leshan day trip from Chengdu',
      'Mount Emei Golden Summit',
      'Leshan Emei itinerary',
    ],
    updated: '2027-01-01',
    heroImage: '/images/leshan-giant-buddha.jpg',
    heroImageAlt:
      'The Leshan Giant Buddha carved into a red sandstone cliff above the river in Sichuan',
    heroImageCredit: 'Leshan Giant Buddha — Ariel Steiner / Wikimedia Commons, CC BY-SA 2.5',
    heroImagePosition: '50% 0%',
    subtitle:
      'The 71-metre Leshan Giant Buddha, the Buddhist trails and Golden Summit of Mount Emei, and the food town of Leshan — a two- to three-day trip south of Chengdu.',
    intro: [
      'Leshan and Mount Emei sit close together in southern Sichuan, about two to three hours from Chengdu. Leshan is a river town best known for the Giant Buddha, a Tang dynasty cliff carving that is one of China’s largest religious statues. Mount Emei rises behind it, one of the four sacred Buddhist mountains of China, with forested trails, temples and a summit at around 3,077 metres.',
      'The two are often combined, but they reward different pacing: Leshan is a half-day to day-long stop, while Emei is better with an overnight if you want the Golden Summit as well as the lower temples. Some areas of Mount Emei are well developed and busy, others require a fair amount of walking. This guide helps you decide what to include.',
    ],
    quickFacts: [
      { label: 'Distance from Chengdu', value: 'Leshan about 2–2.5 hours; Emei 2.5–3 hours by road' },
      { label: 'Suggested time', value: '2–3 days' },
      { label: 'Highest point', value: 'Golden Summit, Mount Emei, about 3,077 m' },
      { label: 'Best for', value: 'Buddhist heritage, colossal sculpture, mountain views, food' },
    ],
    whyVisit: {
      lead:
        'Few trips in Sichuan combine scale and atmosphere as neatly as this one: a monumental riverside carving one day, a sacred mountain the next, with some of the province’s best casual food in between.',
      points: [
        {
          title: 'A 71-metre Tang dynasty Buddha',
          text: 'The Leshan Giant Buddha is carved into a cliff at the meeting of three rivers. Up close, the scale is hard to take in; from the water, the full seated figure comes together.',
        },
        {
          title: 'A mountain with real religious life',
          text: 'Mount Emei is not just scenery. Temples, incense, vegetarian kitchens and pilgrims are part of the experience, especially at Baoguo Temple and Wannian Temple.',
        },
        {
          title: 'The Golden Summit',
          text: 'On a clear day the summit offers a huge panorama of peaks, clouds and the giant bronze statue of Samantabhadra. The views depend on weather — clouds are as likely as blue sky.',
        },
        {
          title: 'Leshan’s food scene',
          text: 'Leshan takes eating seriously: sweet-skinned duck, bobo chicken and doufunao are local staples, and the old town’s streets are full of small, busy restaurants.',
        },
      ],
    },
    attractions: {
      lead:
        'Leshan and Mount Emei are usually visited as one trip, but they are separate destinations. Leshan is around half an hour north of Emei by road, and the two share rail connections.',
      groups: [
        {
          id: 'leshan',
          title: 'Leshan Giant Buddha and the old town',
          items: [
            {
              name: 'The Giant Buddha',
              text: 'Begun in 713 and completed in 803, the seated Maitreya Buddha is about 71 metres tall and carved directly into the riverside cliff. You can view it from the top near Lingyun Temple, descend the steep cliffside stairs, or see the whole figure from a boat on the river.',
              practical:
                'The stairs are steep and can be slow on busy days; boat services depend on river conditions and are sometimes suspended. Check current arrangements on arrival.',
            },
            {
              name: 'Lingyun Temple',
              text: 'The historic temple on top of the cliff, directly above the Buddha’s head. It is included in the same scenic area and makes a natural start or finish to the visit.',
            },
            {
              name: 'Leshan old town and food streets',
              text: 'The old streets along the river are relaxed in the late afternoon and are the best place to try local snacks. The area around Zhanggongqiao is a well-known food street.',
            },
            {
              name: 'Leshan Museum',
              text: 'A small local museum with history and art collections, useful if you have a rainy afternoon or extra time. Check current hours before going.',
            },
          ],
        },
        {
          id: 'emei-lower',
          title: 'Mount Emei — base and lower temples',
          items: [
            {
              name: 'Baoguo Temple',
              text: 'The main temple at the foot of the mountain and the traditional starting point for pilgrims. The complex is large, peaceful and easily visited without climbing.',
            },
            {
              name: 'Wannian Temple',
              text: 'A temple complex on the lower slopes, reached by a cable car and short walk from the shuttle bus stop. It is known for its bronze statue of Samantabhadra on a white elephant.',
              practical: 'Usually paired with the Golden Summit in a one-day mountain visit; allow time for queues at the cable cars.',
            },
            {
              name: 'Emei town and hot springs',
              text: 'The town below the mountain has restaurants, hotels and hot-spring resorts. It is a practical base rather than a destination in itself.',
            },
          ],
        },
        {
          id: 'emei-summit',
          title: 'Mount Emei — Golden Summit',
          items: [
            {
              name: 'The summit viewpoint',
              text: 'At around 3,077 metres, the Golden Summit has a large bronze statue, several halls and viewing platforms facing the surrounding peaks. On clear mornings the view stretches a long way; at other times you are inside cloud.',
              practical:
                'Access is by scenic shuttle bus to Leidongping and then a walk plus cable car. Private vehicles generally cannot drive to the summit. Tickets, shuttle and cable car are separate costs.',
            },
            {
              name: 'Weather and clothing',
              text: 'The summit is 10–15°C colder than Chengdu and exposed to wind and rain. Bring warm layers and a waterproof shell even in summer; in winter there can be ice and snow.',
            },
            {
              name: 'Monkeys on the trails',
              text: 'Macaques are present on some lower routes, especially around the walking trails. Do not carry food in your hands or plastic bags, and do not try to feed them.',
            },
          ],
        },
      ],
    },
    bestTime: {
      lead:
        'Leshan is a year-round stop; Mount Emei is at its best when the summit is not locked in cloud, which is never guaranteed. Spring and autumn offer the best balance of temperature and clear days.',
      seasons: [
        {
          label: 'Mar–May',
          title: 'Spring',
          text: 'Mild and green, with more chance of clear summit views. Weekends and the May holiday are busy; weekdays feel calmer.',
        },
        {
          label: 'Jun–Aug',
          title: 'Summer',
          text: 'Hot and humid in Leshan, cooler on the mountain, with frequent rain and thunderstorms. Bring rain gear and expect the summit to be in cloud for long stretches.',
        },
        {
          label: 'Sep–Nov',
          title: 'Autumn',
          text: 'The best overall window: stable weather, clear days and comfortable temperatures. The National Day holiday in early October is the busiest period by far.',
        },
        {
          label: 'Dec–Feb',
          title: 'Winter',
          text: 'Leshan is quiet and cool; Emei’s summit can be snowy and icy, with occasional cableway interruptions in high wind or ice. Fewer crowds if you dress for cold.',
        },
      ],
      note:
        'Summit weather changes quickly. If the Golden Summit view matters to you, plan the mountain day with some flexibility rather than scheduling it on your last morning.',
    },
    gettingThere: {
      lead:
        'Leshan and Emei sit on a fast rail corridor south of Chengdu, and both are straightforward by private car. The mountain itself is reached by scenic shuttle and cable car, not by driving to the top.',
      options: [
        {
          mode: 'High-speed rail',
          detail:
            'Trains run from Chengdu to Leshan in around an hour, and onward to Emei. Stations are not right at the sights, so you will need a taxi, local bus or arranged transfer at each end.',
        },
        {
          mode: 'Private car',
          detail:
            'About 2–2.5 hours to Leshan and 2.5–3 hours to Emei town, depending on traffic. A private car is the simplest way to link Leshan, Emei town and the mountain base with luggage.',
        },
        {
          mode: 'On the mountain',
          detail:
            'Private cars generally do not go to the summit. Expect to take the scenic shuttle bus from the base to Leidongping, then walk and take the cable car to the Golden Summit. The lower Wannian Temple area is reached by shuttle and a short cable car.',
        },
        {
          mode: 'Leshan to Emei',
          detail:
            'Allow around 45–60 minutes by road between Leshan and Emei town, or take a short train. It is not a walkable distance.',
        },
      ],
      note:
        'At present we do not publish a fixed Leshan & Mount Emei private tour product. If you would like a private car and driver for this route, send us your dates and we will confirm what can be arranged.',
    },
    days: {
      lead:
        'The right number of days depends on whether you want the Golden Summit. Leshan alone can be a long day trip; adding Emei comfortably requires at least one night.',
      options: [
        {
          label: '1 day',
          title: 'Leshan Giant Buddha from Chengdu',
          text: 'A long but doable day trip: leave early, see the Buddha and Lingyun Temple, have lunch in Leshan’s old town and return to Chengdu in the evening. It leaves no time for Emei.',
        },
        {
          label: '2 days',
          title: 'Leshan and Mount Emei base',
          text: 'Day one for Leshan, then transfer to Emei town. Day two for the lower temples, a shorter hike or the Golden Summit if you start early. This is the shortest comfortable combination.',
        },
        {
          label: '3 days',
          title: 'Leshan, Emei temples and Golden Summit',
          text: 'The most relaxed version: Leshan on day one, a full mountain day including Wannian Temple and the Golden Summit on day two, and a slow morning or hot-spring soak before returning on day three.',
        },
        {
          label: '2 days (mountain focus)',
          title: 'Mount Emei only',
          text: 'Skip Leshan and spend two days on the mountain: base temples and trails on day one, Golden Summit early on day two, then return to Chengdu.',
        },
      ],
    },
    stay: {
      lead:
        'Leshan is usually a short stop; Emei town and the mountain base have far more accommodation. Where you sleep determines how early you can reach the summit.',
      areas: [
        {
          name: 'Leshan old town / riverside',
          text: 'Good for an overnight after seeing the Buddha, with easy access to restaurants and the river. It lets you enjoy the evening food scene instead of rushing back to Chengdu.',
        },
        {
          name: 'Emei town / near Baoguo Temple',
          text: 'The most practical base for the mountain: close to the visitor centre, shuttle buses, restaurants and hot springs. Choose a hotel near the shuttle station if you want an early start.',
        },
        {
          name: 'Lower mountain guesthouses',
          text: 'Quieter stays on the slopes near Wannian Temple or along the trails, with a more forested atmosphere. Transport and dining options are limited, so check how meals and luggage are handled.',
        },
        {
          name: 'Golden Summit hotels',
          text: 'A small number of hotels sit near the summit for sunrise views. They can be cold, basic compared with city hotels and often fully booked — confirm availability and current opening before relying on them.',
        },
      ],
      note:
        'Many hotels in the Emei area are seasonal; during national holidays prices rise sharply and the summit is crowded. Book ahead if those dates matter.',
    },
    eat: {
      lead:
        'Leshan is a genuine food destination in its own right. Emei is more about mountain-town and temple vegetarian cooking, plus Sichuan staples.',
      dishes: [
        {
          name: 'Leshan sweet-skinned duck',
          text: 'Roast duck with a thin, glossy sweet glaze and tender meat. Often sold by weight and eaten as a snack or with rice.',
        },
        {
          name: 'Bobo chicken',
          text: 'Cold skewers of chicken, vegetables and tofu steeped in a fragrant chilli oil. Leshan’s version is one of the best-known in Sichuan.',
        },
        {
          name: 'Doufunao (tofu pudding)',
          text: 'Soft tofu served warm with chilli oil, peanuts, scallions and pickles. It is a breakfast or snack staple, with different toppings from shop to shop.',
        },
        {
          name: 'Emei vegetarian and mountain dishes',
          text: 'Temple kitchens serve vegetarian sets; elsewhere look for bamboo shoots, wild mushrooms, tofu and local vegetables. Ask about spice levels — “mild” still carries Sichuan pepper.',
        },
      ],
      note:
        'Leshan food streets are busiest in the evening. At Emei, bring snacks and water for the mountain; food on the summit is limited and more expensive.',
    },
    tips: {
      lead: 'These details matter more here than in most of Sichuan because the mountain involves transport changes and variable weather.',
      items: [
        {
          title: 'Do not try Leshan and the Golden Summit in one day',
          text: 'It is technically possible only with a very early start and no margin for queues or weather. Two separate days are far more enjoyable.',
        },
        {
          title: 'Expect separate tickets and transport costs',
          text: 'The Leshan scenic area, the Emei scenic area, shuttle buses and cable cars are usually charged separately. Check current prices on official channels before you go.',
        },
        {
          title: 'Book summit accommodation early',
          text: 'If sunrise at the Golden Summit matters, the nearby hotels fill up well in advance. Otherwise base in Emei town and go up early.',
        },
        {
          title: 'Watch the monkeys',
          text: 'Do not hold food or plastic bags where monkeys can grab them. Keep phones and sunglasses secure on trails where macaques are present.',
        },
        {
          title: 'Carry warm, dry layers',
          text: 'At 3,077 m the summit can be cold, windy and wet even when Leshan is warm. A waterproof shell, fleece and dry spare layer make the difference between enjoying the view and hurrying down.',
        },
        {
          title: 'Allow for altitude at the summit',
          text: 'The Golden Summit is high enough that some people feel mild breathlessness or headache. Go slowly, drink water and do not overexert yourself on the stairs.',
        },
      ],
    },
    itineraries: {
      lead:
        'No fixed Leshan & Emei product is published at present, so these are planning shapes rather than fixed tours. We can arrange a private car and driver around them on request.',
      note:
        'Check official opening hours, shuttle schedules, cable-car status and Leshan boat operations before travelling; they can change with weather and maintenance.',
      ideas: [
        {
          title: 'Leshan day trip from Chengdu',
          duration: '1 day',
          summary:
            'An early start, the Giant Buddha and Lingyun Temple, a late lunch in Leshan, and a return to Chengdu in the evening.',
          stops: [
            'Early departure from Chengdu',
            'Leshan Giant Buddha via the cliff stairs or a river boat',
            'Lunch in Leshan old town',
            'Late afternoon return to Chengdu',
          ],
          bestFor: 'Travellers on a short Chengdu stay',
        },
        {
          title: 'Leshan and Mount Emei in two days',
          duration: '2 days',
          summary:
            'See Leshan first, then transfer to Emei town for the night and spend the second day on the mountain.',
          stops: [
            'Day 1: Leshan Giant Buddha, lunch, transfer to Emei town',
            'Day 2: Baoguo Temple, Wannian Temple or Golden Summit, return to Chengdu',
          ],
          bestFor: 'A first trip covering both places',
        },
        {
          title: 'Three-day unhurried version',
          duration: '3 days',
          summary:
            'Add a full Golden Summit morning and a slower afternoon for lower temples or hot springs, with no rushed transfers.',
          stops: [
            'Day 1: Chengdu to Leshan, evening in the old town',
            'Day 2: Emei lower temples and rest',
            'Day 3: Golden Summit early, then back to Chengdu',
          ],
          bestFor: 'Travellers who want to enjoy the mountain without rushing',
        },
      ],
    },
    relatedDestinations: [
      {
        slug: 'chengdu',
        note: 'The starting point and base for most trips to Leshan and Mount Emei.',
      },
      {
        slug: 'dujiangyan-qingcheng-mountain',
        note: 'An easier day trip closer to Chengdu if you have limited time.',
      },
    ],
    relatedTours: [],
    faq: [
      {
        q: 'Can I see Leshan Giant Buddha and Mount Emei in one day?',
        a: 'It is possible only with a very early start and careful timing, and it leaves little room for queues, weather or the summit. Two days is the comfortable minimum for both, with three days better if you want the Golden Summit as well as the lower temples.',
      },
      {
        q: 'How do I get from Chengdu to Leshan and Mount Emei?',
        a: 'High-speed trains connect Chengdu with Leshan and Emei in roughly one to one and a half hours, though stations are not directly at the sights. A private car takes about two to two and a half hours to Leshan and two and a half to three hours to Emei town.',
      },
      {
        q: 'Is the Golden Summit worth it?',
        a: 'On a clear day, yes: the panorama from around 3,077 metres is the main reason many visitors climb Emei. In cloud it is atmospheric rather than spectacular, and the altitude and wind still make it demanding. Plan it early in your trip if weather is critical.',
      },
      {
        q: 'Do I need a cable car and shuttle bus for Mount Emei?',
        a: 'Yes for most visitors. Private vehicles generally do not drive to the summit; the scenic shuttle bus goes to Leidongping, followed by a walk and a cable car. Wannian Temple is also reached by shuttle and cable car. All are subject to weather and maintenance.',
      },
      {
        q: 'Are there any access or permit issues for foreign visitors?',
        a: 'Leshan and Mount Emei are standard tourist sites open to foreign visitors; no special Tibet permit applies. Ticket reservation systems, opening hours and shuttle schedules can change, so check official channels before travelling and carry your passport.',
      },
      {
        q: 'What is the best season to visit Leshan and Mount Emei?',
        a: 'Spring and autumn are the most comfortable for both, with the best chance of clear views from the summit. Summer is hot in Leshan and rainy on the mountain; winter is quieter but cold and icy at the top.',
      },
      {
        q: 'Is there a published private tour for Leshan and Mount Emei?',
        a: 'Not currently. Our ten named private itineraries do not include a fixed Leshan & Mount Emei product. If you want a private car and driver for this area, contact us with your dates and we will tell you what can be arranged rather than selling you a package that does not exist.',
      },
    ],
    notices: [
      'No fixed Leshan & Mount Emei tour is currently published; this guide is free planning information, and any private car arrangement is quoted on request.',
      'Opening hours, tickets, shuttle buses, cable cars and Leshan boat services can change with weather and maintenance. Check official notices before travelling.',
    ],
    inquiryLabel: 'Ask about a Leshan & Emei plan',
  },

  'mount-siguniang': {
    slug: 'mount-siguniang',
    region: 'western-sichuan',
    regionLabel: 'Discover Western Sichuan',
    regionNumber: '03',
    name: 'Mount Siguniang Travel Guide',
    shortName: 'Mount Siguniang',
    metaTitle: 'Mount Siguniang Travel Guide: Valleys & Best Time | Chengdu Journeys',
    metaDescription:
      'Plan a trip to Mount Siguniang in Western Sichuan: Shuangqiao, Changping and Haizi valleys, how to get there from Chengdu, altitude, best season and where to stay.',
    keywords: [
      'Mount Siguniang travel guide',
      'Siguniang Shan',
      'Shuangqiao Valley',
      'Changping Valley',
      'Siguniang from Chengdu',
      'Four Girls Mountain Sichuan',
    ],
    updated: '2027-01-01',
    heroImage: '/images/siguniang-mountain.jpg',
    heroImageAlt: 'Snow-covered peaks of Mount Siguniang rising above the valley in western Sichuan',
    subtitle:
      'The closest big snow-mountain country to Chengdu: three valleys below the Four Sisters peaks, reached over a high mountain pass from the Chengdu Plain.',
    intro: [
      'Mount Siguniang — the Four Sisters Mountain — is the highest massif of the Qionglai range and the anchor of Xiaojin County in Aba Tibetan and Qiang Autonomous Prefecture. Its main peak rises to about 6,250 metres, while the valleys below sit around 3,000–3,800 metres and are accessible by road, shuttle and boardwalk.',
      'For visitors based in Chengdu it is the most practical first taste of the Tibetan highlands: a four- to five-hour drive brings you from the Sichuan Basin to a landscape of snow peaks, conifer forest and alpine meadows. The trade-off is altitude and changeable mountain weather, so a little planning makes a big difference.',
    ],
    quickFacts: [
      { label: 'Location', value: 'Xiaojin County, Aba Prefecture' },
      { label: 'From Chengdu', value: 'About 4–5 hours by road' },
      { label: 'Rilong town altitude', value: 'About 3,100–3,200 m' },
      { label: 'Suggested time', value: '2–3 days' },
    ],
    whyVisit: {
      lead:
        'Siguniang delivers a full highland landscape without the multi-day drives needed to reach the far west of Sichuan. The valleys are easy to enter, the scenery is genuinely alpine and the villages around Rilong make a comfortable base.',
      points: [
        {
          title: 'Three valleys, three different days',
          text: 'Shuangqiao is the easiest: a shuttle bus links boardwalk stops beneath the peaks. Changping is a longer walk or horse ride into a valley facing the main summit. Haizi is higher and wilder, best for acclimatised hikers.',
        },
        {
          title: 'Big scenery close to Chengdu',
          text: 'It is one of the few places where you can leave Chengdu in the morning and be standing under 6,000-metre peaks by late afternoon — though you should not rush the altitude.',
        },
        {
          title: 'A Tibetan and Qiang highland setting',
          text: 'The valleys sit in a culturally mixed Tibetan and Qiang region. Rilong and nearby villages have small guesthouses, local restaurants and a pace quite different from the provincial capital.',
        },
        {
          title: 'A natural stop on the way to Danba',
          text: 'The road from Siguniang through Xiaojin toward Danba links two of Western Sichuan’s most rewarding areas, making it a strong first leg of a longer highland loop.',
        },
      ],
    },
    attractions: {
      lead:
        'The three valleys share one massif but reward different kinds of visitor. Most first-time visitors do two of them over two days; trying to fit all three into a short trip usually means spending too much time in a shuttle.',
      groups: [
        {
          id: 'shuangqiao',
          title: 'Shuangqiao Valley',
          lead: 'The most accessible valley, with a sightseeing bus, boardwalks and several stops at different altitudes.',
          items: [
            {
              name: 'The valley road and boardwalks',
              text: 'The shuttle runs up the valley past meadows, forest and rocky peaks, stopping at viewpoints such as the redwood grove and the upper lakes. Boardwalks keep you off fragile ground and make the scenery accessible without a long hike.',
              practical: 'Allow 3–5 hours. It is the best choice for a first afternoon or for visitors who do not want a strenuous walk.',
            },
            {
              name: 'Views of the Four Sisters',
              text: 'Clear weather reveals the massif from different angles along the valley. Clouds often build by afternoon, so the earlier you enter, the better the chance of a view.',
            },
            {
              name: 'Altitude and comfort',
              text: 'The upper valley is close to 3,800 metres. Move slowly, keep hydrated and do not rush the stops; shuttle stops are spaced so you can shorten the visit if you feel the altitude.',
            },
          ],
        },
        {
          id: 'changping',
          title: 'Changping Valley',
          lead: 'A longer valley walk or horse ride toward the base of the main peak — the classic Siguniang day.',
          items: [
            {
              name: 'Valley trail and forest',
              text: 'The path follows a river through conifer forest and open meadows, with the main peak visible for much of the way. The first stretch is manageable on foot; further in, the trail becomes rougher and more gradual climbing is needed.',
              practical: 'Allow 4–6 hours for the first section on foot. Horses and local guides can be arranged at the entrance, subject to availability and current rules.',
            },
            {
              name: 'Muluozi and the upper valley',
              text: 'Further up, the valley opens into pasture with close views of the main peak. This is a full-day outing and should not be attempted if you have just arrived from Chengdu and are feeling the altitude.',
            },
            {
              name: 'Weather and path conditions',
              text: 'The trail can be muddy after rain and icy in the colder months. Check current access and whether horses are operating before planning a long walk.',
            },
          ],
        },
        {
          id: 'haizi',
          title: 'Haizi Valley',
          lead: 'Higher, quieter and more demanding — a half-day or day hike for visitors who have already acclimatised.',
          items: [
            {
              name: 'Alpine lakes and meadows',
              text: 'The valley climbs steeply from the entrance to a series of high pasture and small lakes. It has little shade and fewer services than Shuangqiao.',
              practical: 'Only suitable if you have spent a night at altitude and feel well. Allow plenty of time and turn back if the weather closes in.',
            },
            {
              name: 'Local transport and horses',
              text: 'There is no sightseeing bus here. Visitors either hike or arrange horses from the entrance; arrangements and prices change, so confirm locally.',
            },
          ],
        },
        {
          id: 'surroundings',
          title: 'Rilong, Balang Mountain and Wolong',
          items: [
            {
              name: 'Rilong town',
              text: 'The small town at the mouth of the valleys has guesthouses, simple restaurants, a shop or two and the ticket offices. There is not much to “see”, but it is the place where the landscape opens up.',
            },
            {
              name: 'Balang Mountain pass',
              text: 'The road from Chengdu crosses Balang Mountain above 4,000 metres, with sweeping views and a strong sense of leaving the basin behind. Drivers stop where it is safe and the weather allows.',
            },
            {
              name: 'Wolong valley',
              text: 'The road also passes through the Wolong area of the Qionglai Mountains, a forested reserve and one of the best-known giant panda habitats. Visitor sites in the area have had changing arrangements — check before planning a stop.',
            },
          ],
        },
      ],
    },
    bestTime: {
      lead:
        'The highland season is shorter than in Chengdu. Summer and autumn are the main windows; winter and spring are quieter but colder and more weather-dependent.',
      seasons: [
        {
          label: 'May–Jun',
          title: 'Late spring and early summer',
          text: 'Green valleys, wildflowers and longer days. Nights are still cold; snow can fall on the passes. Road conditions are usually stable compared with mid-summer.',
        },
        {
          label: 'Jul–Aug',
          title: 'Summer',
          text: 'The wettest period, with afternoon rain, cloud on the peaks and occasional road problems. It is also when Chengdu is hottest, so the cooler mountain air is appealing if you accept the rain risk.',
        },
        {
          label: 'Sep–Oct',
          title: 'Autumn',
          text: 'The best overall season: clearer skies, golden larches in October and a good balance of temperatures. Weekends and the National Day holiday are very busy.',
        },
        {
          label: 'Nov–Apr',
          title: 'Winter and early spring',
          text: 'Cold, often sunny and much quieter, with snow on the peaks and ice on some paths. Some facilities close and driving can be affected by snow; check current road conditions before setting out.',
        },
      ],
      note:
        'Mountain weather can change in an hour. Keep a spare day if seeing the peaks is a priority, and bring layers, sun protection and a waterproof shell regardless of season.',
    },
    gettingThere: {
      lead:
        'There is no railway to Rilong. The usual route is a private car or car with driver from Chengdu, roughly four to five hours each way, crossing a high pass before descending to the valleys.',
      options: [
        {
          mode: 'Private car and driver',
          detail:
            'The most straightforward option: door-to-door from Chengdu through the Wolong area and over Balang Mountain to Rilong. It lets you break the drive, carry luggage easily and move between villages without relying on local buses.',
        },
        {
          mode: 'Bus or shared vehicle',
          detail:
            'Long-distance buses connect Chengdu and Xiaojin/Rilong, but schedules are limited and the last stretch to the valleys still requires local transport. For a two-day trip, the time cost is high.',
        },
        {
          mode: 'On the ground',
          detail:
            'Shuangqiao Valley has its own sightseeing shuttle from the entrance. Changping and Haizi are accessed on foot or by horse from their own entrances, a short drive from Rilong town.',
        },
        {
          mode: 'Combining with Danba',
          detail:
            'The drive from Rilong to Danba via Xiaojin is one of Western Sichuan’s classic links, usually done in about three to four hours depending on stops and road conditions. It makes a natural continuation.',
        },
      ],
      note:
        'Roads to Siguniang can be affected by landslides, construction and snow. For a time-critical visit, avoid scheduling it on your final day before a flight.',
    },
    days: {
      lead:
        'Two nights is the practical minimum for a comfortable visit; three allows a slower pace and a better chance of clear weather.',
      options: [
        {
          label: '2 days',
          title: 'Shuangqiao and Changping',
          text: 'Day one drives from Chengdu, crosses Balang Mountain and visits Shuangqiao on the way in or straight after arrival. Day two walks the lower Changping Valley before driving back. This is the shortest sensible plan.',
        },
        {
          label: '3 days',
          title: 'Both valleys plus a buffer day',
          text: 'Allows a full day for Shuangqiao, a full day for Changping and a slower morning in Rilong or a shorter Haizi walk if you are acclimatised. Also gives you a weather buffer.',
        },
        {
          label: '4 days',
          title: 'Siguniang plus Danba',
          text: 'Add Danba’s Tibetan villages to the south. Day three drives to Danba, day four explores Jiaju and Zhonglu before continuing — our longer Western Sichuan routes can extend this further.',
        },
        {
          label: '1 day',
          title: 'Not recommended',
          text: 'A day trip from Chengdu means eight to ten hours of driving and a brief valley visit. It is technically possible, but misses the point and raises altitude risk.',
        },
      ],
    },
    stay: {
      lead:
        'Almost everyone bases in or near Rilong town. Facilities are simple compared with Chengdu; the reward is being close to the valleys at dawn.',
      areas: [
        {
          name: 'Rilong town',
          text: 'The main base, with guesthouses ranging from basic to comfortable, small restaurants and shops. It is close to both the Shuangqiao and Changping entrances and easiest for transport.',
        },
        {
          name: 'Near the Shuangqiao entrance',
          text: 'Some hotels and lodges sit along the road toward Shuangqiao, convenient if you want to enter the valley first thing. Services are limited outside the premises.',
        },
        {
          name: 'Near Changping entrance',
          text: 'Guesthouses within walking distance of the Changping trailhead, useful for an early start. Fewer dining choices; confirm meals and heating.',
        },
      ],
      note:
        'Check that your room has reliable heating and hot water, especially outside summer. During autumn weekends and the National Day holiday, Rilong fills up — book well ahead.',
    },
    eat: {
      lead:
        'Food in the Siguniang area is a mix of Sichuan cooking, Tibetan staples and simple guesthouse meals. Menus are shorter than in Chengdu and fresh produce is limited by the altitude and distance.',
      dishes: [
        {
          name: 'Yak beef and yak hotpot',
          text: 'Rich, dark meat used in stews and hotpot. It is warming after a cold day and usually less spicy than lowland Sichuan cooking unless you ask for chilli.',
        },
        {
          name: 'Butter tea and tsampa',
          text: 'Tibetan-style butter tea with roasted barley flour is the classic highland staple — savoury rather than sweet. It is worth trying at least once, especially in a family guesthouse.',
        },
        {
          name: 'Mountain vegetables and mushrooms',
          text: 'Seasonal greens, bamboo shoots, potatoes and wild mushrooms appear in stir-fries and soups. The selection depends on the time of year.',
        },
        {
          name: 'Noodles and simple stir-fries',
          text: 'Guesthouses and small restaurants serve noodle soups, fried rice, tomato-and-egg and stir-fried pork — straightforward dishes that are easy on a tired stomach at altitude.',
        },
      ],
      note:
        'Bring snacks and a refillable water bottle for valley days; food inside the scenic areas is limited and expensive. Boil or buy bottled water if unsure.',
    },
    tips: {
      lead:
        'Altitude is the main thing to manage at Siguniang. Most visitors are fine with a slow first day, but it is worth taking seriously.',
      items: [
        {
          title: 'Acclimatise on day one',
          text: 'Rilong is already around 3,100 metres. Keep the first afternoon gentle, drink water, avoid alcohol and do not rush up to the higher boardwalks if you feel a headache or nausea.',
        },
        {
          title: 'Choose valleys by fitness and time',
          text: 'Shuangqiao is the easiest and most scenic per hour. Changping needs a full morning or day. Haizi is for acclimatised hikers only.',
        },
        {
          title: 'Watch the weather',
          text: 'Rain gear, sun protection and warm layers are all needed at different times of the same day. Mornings are usually clearer than afternoons.',
        },
        {
          title: 'Check road and valley conditions',
          text: 'Landslides, maintenance and snow can close roads or sections of trail with little notice. Ask locally or at your guesthouse before setting out.',
        },
        {
          title: 'Bring cash and expect patchy signal',
          text: 'Mobile coverage and card payment can be unreliable in the valleys. Carry some cash for entrance tickets, horses and small shops.',
        },
        {
          title: 'Do not trespass for photos',
          text: 'The valleys and villages are working land. Stay on boardwalks and trails, close gates, and ask before photographing people or entering a farmyard.',
        },
      ],
    },
    itineraries: {
      lead:
        'These plans work as self-drive/private-driver routes. Our Siguniang Mountain Private Tour covers the two- to three-day shape as a quoted private itinerary.',
      note:
        'The itinerary is a suggested plan; the final route, timing and inclusions are confirmed with you before booking. Valley tickets, shuttle buses, horses and guiding are separate unless your quote says otherwise.',
      ideas: [
        {
          title: 'Two-day Siguniang escape',
          duration: '2 days',
          summary:
            'Drive from Chengdu over Balang Mountain on day one, visit Shuangqiao Valley and sleep in Rilong. Walk lower Changping Valley on day two, then return.',
          stops: [
            'Day 1: Chengdu → Balang Mountain → Shuangqiao Valley → Rilong',
            'Day 2: Changping Valley walk → Rilong lunch → Chengdu',
          ],
          bestFor: 'Visitors with two days who want the core Siguniang experience',
          routeSlug: 'siguniang-mountain-private-tour',
        },
        {
          title: 'Three-day Siguniang at a slower pace',
          duration: '3 days',
          summary:
            'Add a night so each valley gets its own day and there is a buffer for weather or altitude.',
          stops: [
            'Day 1: Chengdu to Rilong, short acclimatisation walk',
            'Day 2: Shuangqiao Valley day',
            'Day 3: Changping Valley morning, return to Chengdu',
          ],
          bestFor: 'Photographers and travellers who prefer not to rush',
          routeSlug: 'siguniang-mountain-private-tour',
        },
        {
          title: 'Four days: Siguniang and Danba',
          duration: '4 days',
          summary:
            'Combine two nights in Siguniang with a night in Danba and a morning among its Tibetan villages and watchtowers.',
          stops: [
            'Day 1: Chengdu → Siguniang',
            'Day 2: Shuangqiao or Changping Valley',
            'Day 3: Rilong → Xiaojin → Danba, afternoon at Jiaju',
            'Day 4: Zhonglu or Suopo → return to Chengdu',
          ],
          bestFor: 'A longer Western Sichuan loop combining snow peaks and Tibetan villages',
          routeSlug: 'danba-private-tour',
        },
      ],
    },
    relatedDestinations: [
      {
        slug: 'danba',
        note: 'The natural next stop south of Siguniang: Tibetan villages, watchtowers and a milder valley climate.',
      },
      {
        slug: 'tagong-xinduqiao',
        note: 'Grasslands, monasteries and photography country further west in Ganzi.',
      },
      {
        slug: 'chengdu',
        note: 'Where every Siguniang trip starts, and where to acclimatise before heading up.',
      },
    ],
    relatedTours: [
      {
        routeSlug: 'siguniang-mountain-private-tour',
        name: 'Siguniang Mountain Private Tour',
        note: 'A two- to three-day private tour from Chengdu to Siguniang, quoted for your dates and group.',
      },
      {
        routeSlug: 'danba-private-tour',
        name: 'Danba Private Tour',
        note: 'A three- to four-day private itinerary that can be combined with Siguniang and Xiaojin on the way to Danba.',
      },
    ],
    notices: [
      'Roads, valley access and seasonal facilities around Siguniang can change with weather and maintenance. Check current conditions before travelling.',
    ],
    faq: [
      {
        q: 'How long does it take to get to Mount Siguniang from Chengdu?',
        a: 'Typically four to five hours by road, including a break and the crossing of Balang Mountain pass. Traffic, weather and roadworks can add time. There is no direct railway to Rilong.',
      },
      {
        q: 'Which valley should I visit first?',
        a: 'Shuangqiao Valley is the best first choice: a sightseeing bus and boardwalks make it accessible and let you see the peaks without a long hike. Changping is better on a second day or for fitter walkers. Haizi should wait until you have acclimatised.',
      },
      {
        q: 'Is altitude sickness a problem at Siguniang?',
        a: 'Rilong sits around 3,100–3,200 metres and the upper valleys approach 3,800 metres, so some visitors feel mild symptoms. Keep your first day slow, drink water, avoid alcohol and do not go straight to the highest viewpoints if you feel unwell.',
      },
      {
        q: 'Can I visit Mount Siguniang in winter?',
        a: 'Yes, and the snow-covered scenery is beautiful, but it is cold, some facilities close and roads or trails can be icy. Check current road and valley conditions and pack proper winter clothing. Autumn and late spring are easier.',
      },
      {
        q: 'Is two days enough for Siguniang?',
        a: 'Two days works if you leave Chengdu early on day one and visit Shuangqiao on arrival, then do a shorter Changping walk before returning on day two. Three days is more comfortable and gives you a weather buffer.',
      },
      {
        q: 'Do I need a guide to hike in the valleys?',
        a: 'Shuangqiao is fully accessible on boardwalks and does not need a guide. The longer Changping and Haizi routes are marked, but a local guide or horse handler can be useful for the upper sections. Our private car service includes a driver, not a mountain guide.',
      },
    ],
    inquiryLabel: 'Ask about a Siguniang trip',
  },

  danba: {
    slug: 'danba',
    region: 'western-sichuan',
    regionLabel: 'Discover Western Sichuan',
    regionNumber: '03',
    name: 'Danba Travel Guide',
    shortName: 'Danba',
    metaTitle: 'Danba Travel Guide: Tibetan Villages & Watchtowers | Chengdu Journeys',
    metaDescription:
      'A travel guide to Danba in Western Sichuan: Jiaju and Zhonglu Tibetan villages, ancient stone watchtowers, the drive from Chengdu, best season, stays and food.',
    keywords: [
      'Danba travel guide',
      'Jiaju Tibetan Village',
      'Zhonglu Tibetan village',
      'Danba watchtowers',
      'Gyalrong Tibetan culture',
      'Danba from Chengdu',
    ],
    updated: '2027-01-01',
    heroImage: '/images/danba.jpg',
    heroImageAlt: 'Tibetan village houses and watchtowers in the Danba valley, western Sichuan',
    subtitle:
      'Stone watchtowers, Gyalrong Tibetan villages and a mild river valley — a slower, more human side of Western Sichuan.',
    intro: [
      'Danba lies in a deep, relatively low valley in Ganzi Tibetan Autonomous Prefecture, about six to seven hours from Chengdu. It is best known for two things: the stone watchtowers that rise above its villages, and the Gyalrong Tibetan culture that built them, with white-and-red houses clustered on slopes above the river.',
      'Unlike the high passes and grasslands of Western Sichuan, Danba is mild and sheltered, with villages that remain lived-in rather than staged. It pairs naturally with Siguniang to the north and Tagong/Xinduqiao to the west. This guide covers the main villages, timing, the drive and how to visit respectfully.',
    ],
    quickFacts: [
      { label: 'Location', value: 'Ganzi Prefecture, Western Sichuan' },
      { label: 'From Chengdu', value: 'About 6–7 hours by road' },
      { label: 'Valley altitude', value: 'Roughly 1,800–2,000 m' },
      { label: 'Suggested time', value: '3–4 days including travel' },
    ],
    whyVisit: {
      lead:
        'Danba is one of the few places in Western Sichuan where the attraction is as much about villages and architecture as it is about mountains. The valley is greener and more sheltered than the high plateau, and the pace is slower.',
      points: [
        {
          title: 'Villages built on slopes',
          text: 'Jiaju and Zhonglu are not museum towns: families live in thick-walled white and red houses with painted timber details, surrounded by fruit trees and vegetable plots. The view from one village toward the other is part of the experience.',
        },
        {
          title: 'Ancient stone watchtowers',
          text: 'Tall, slightly tapering stone towers stand on ridges and village edges across the valley. Some are centuries old; their exact purpose and history are still debated, which makes them all the more interesting.',
        },
        {
          title: 'Gyalrong Tibetan culture',
          text: 'Danba is a heartland of Gyalrong culture, with its own dialect, clothing, architecture and festivals. A homestay or a meal in a village gives a more grounded encounter than a quick photoshoot.',
        },
        {
          title: 'Spring blossoms and autumn light',
          text: 'Pear and peach blossom in early spring and clear autumn light turn the valley into one of Sichuan’s most photogenic short-stay destinations.',
        },
      ],
    },
    attractions: {
      lead:
        'The villages sit close enough to combine over a day or two, but each has a different personality. Give yourself time to sit still rather than ticking off all three.',
      groups: [
        {
          id: 'jiaju',
          title: 'Jiaju Tibetan Village',
          lead: 'The best-known village: large, dramatic and facing a broad sweep of valley.',
          items: [
            {
              name: 'The village and its viewpoints',
              text: 'Houses are scattered across the slope, connected by narrow roads and paths, with several marked viewing platforms looking back across the valley. In blossom season and autumn it is one of Sichuan’s signature landscapes.',
              practical: 'Entry tickets and local transport arrangements vary; confirm at the visitor point. A private vehicle can take you to the main viewpoints, but the best parts are found on foot.',
            },
            {
              name: 'Staying overnight',
              text: 'Many families run guesthouses with simple rooms and home-cooked meals. Staying here gives you the quiet early morning and evening light that day-trippers miss.',
            },
          ],
        },
        {
          id: 'zhonglu',
          title: 'Zhonglu Tibetan Village',
          lead: 'Quieter and less visited, with terraced fields and a broad view across to Jiaju and the watchtowers.',
          items: [
            {
              name: 'Village lanes and fields',
              text: 'The lanes are narrower and the houses are interspersed with orchards and vegetable plots. It feels more agricultural than Jiaju and is excellent for slow wandering and photography.',
              practical: 'Roads are narrow; leave the driving to someone local or a driver who knows the village lanes.',
            },
            {
              name: 'Sunrise and sunset',
              text: 'Zhonglu’s position makes it a good base for dawn or late-afternoon views across the valley. Weather and light change quickly, so plan to be out early or late rather than only at midday.',
            },
          ],
        },
        {
          id: 'suopo',
          title: 'Suopo Watchtowers',
          lead: 'The densest concentration of stone watchtowers, visible on the slopes across the river from Danba town.',
          items: [
            {
              name: 'Towers on the ridge',
              text: 'Dozens of stone towers of different heights punctuate the hillside and village below. They were built with stacked stones and timber, and some are still standing after centuries.',
              practical: 'There are viewpoints along the road and higher walking routes. Check locally where access is permitted; some paths pass through private land.',
            },
            {
              name: 'Danba town and market',
              text: 'The county town is a practical stop for supplies, a market meal and a sense of everyday Ganzi life. It is not a tourist sight in itself, which is part of its appeal.',
            },
          ],
        },
        {
          id: 'valley',
          title: 'The wider valley',
          items: [
            {
              name: 'Valley roads and river',
              text: 'The road along the river links the villages with Xiaojin and Kangding. Look for Tibetan stone houses, small suspension bridges and orchards along the way.',
            },
            {
              name: 'Nearby hot springs and mountains',
              text: 'Some itineraries include a local hot spring or a side valley; arrangements vary by season and current operation. Ask your accommodation or driver rather than assuming a fixed site is open.',
            },
          ],
        },
      ],
    },
    bestTime: {
      lead:
        'Danba is at its most distinctive in spring and autumn. Summer is green but wet, and winter is quiet and cold with a chance of snow on the higher roads.',
      seasons: [
        {
          label: 'Mar–Apr',
          title: 'Blossom season',
          text: 'Pear and peach trees flower around the villages, usually from mid-March into April depending on the year. It is beautiful but short and weather-dependent; book accommodation ahead.',
        },
        {
          label: 'May–Jun',
          title: 'Late spring',
          text: 'Green valley, mild temperatures and fewer crowds after the blossom. A good balance for walking between villages.',
        },
        {
          label: 'Jul–Aug',
          title: 'Summer',
          text: 'Lush and warm, but the rainy season brings cloud, slippery paths and a higher chance of road disruption on the drive in.',
        },
        {
          label: 'Sep–Nov',
          title: 'Autumn',
          text: 'Clear light, golden fields and comfortable temperatures. October is the best month for photography, but also one of the busiest around National Day.',
        },
        {
          label: 'Dec–Feb',
          title: 'Winter',
          text: 'Cold, quiet and occasionally snowy. Village guesthouses may be sparsely heated; check before booking and allow extra time for the drive.',
        },
      ],
      note:
        'Blossom dates vary each year with the weather. If flowers are the reason for your visit, keep plans flexible and check local updates in the weeks before you travel.',
    },
    gettingThere: {
      lead:
        'Danba is reached by road. The drive from Chengdu is long enough that most visitors break it with a night in Siguniang or Xiaojin, which also helps with altitude.',
      options: [
        {
          mode: 'Private car from Chengdu',
          detail:
            'About six to seven hours via Siguniang and Xiaojin, or via Kangding depending on your route. A private car and driver is the most practical way to reach the villages, where public transport is limited.',
        },
        {
          mode: 'Combining with Siguniang',
          detail:
            'Stopping one or two nights in Siguniang breaks the journey and adds a different landscape. The Rilong–Danba leg is roughly three to four hours, depending on stops and road conditions.',
        },
        {
          mode: 'Public transport',
          detail:
            'Long-distance buses reach Danba from Chengdu and nearby towns, but schedules are limited and stations are not at the villages. For a short trip, the time spent waiting usually outweighs the saving.',
        },
        {
          mode: 'Between villages',
          detail:
            'Jiaju, Zhonglu and Suopo are short drives from Danba town but the lanes are narrow. Hiring a local driver for the day or using your private driver is easier than navigating village roads yourself.',
        },
      ],
      note:
        'Roads into Danba cross mountain terrain and can be affected by rain, landslides and construction. Avoid tight connections with flights at the end of the trip.',
    },
    days: {
      lead:
        'Because of the drive, Danba is best as a three- or four-day trip from Chengdu rather than a quick overnight. The village time itself is one full day or two relaxed half-days.',
      options: [
        {
          label: '3 days',
          title: 'Siguniang and Danba',
          text: 'Day one from Chengdu to Siguniang, day two drive to Danba with an afternoon in Jiaju, day three explore Zhonglu and Suopo before returning — a full but rewarding loop.',
        },
        {
          label: '4 days',
          title: 'A relaxed Danba and villages trip',
          text: 'Two nights in the Danba area let you see Jiaju at a leisurely pace, spend a morning in Zhonglu and visit Suopo without rushing. This is the shape of our Danba Private Tour.',
        },
        {
          label: '5+ days',
          title: 'Siguniang, Danba and Tagong',
          text: 'Combine all three for a proper Western Sichuan circuit, with time to acclimatise and enjoy each place.',
        },
        {
          label: '2 days',
          title: 'Not recommended',
          text: 'Twelve to fourteen hours of driving for a few hours in the villages is not worth it. Give Danba at least three days from Chengdu.',
        },
      ],
    },
    stay: {
      lead:
        'Where you sleep changes the experience: village guesthouses offer atmosphere and views, while Danba town offers more services. Standards vary, so check recent photos and reviews.',
      areas: [
        {
          name: 'Jiaju Tibetan Village',
          text: 'Family-run guesthouses among the houses and fields, often with meals and terrace views. Rooms are generally simple; access involves steps and narrow lanes.',
        },
        {
          name: 'Zhonglu Tibetan Village',
          text: 'Quieter guesthouses with broad valley views, good for sunrise and photography. Fewer restaurants, so most guests eat where they stay.',
        },
        {
          name: 'Danba town',
          text: 'Hotels with more conventional facilities, restaurants and shops. Less atmospheric, but convenient if you want reliable heating, hot water and transport connections.',
        },
      ],
      note:
        'Village guesthouses may have limited heating, shared bathrooms or cash-only payment. Confirm before booking if these matter to you.',
    },
    eat: {
      lead:
        'Danba’s food is highland Tibetan and Sichuan home cooking, shaped by what grows in the valley: corn, beans, potatoes, orchard fruit, walnuts and cured meat.',
      dishes: [
        {
          name: 'Cured pork with vegetables',
          text: 'Smoky home-cured pork stir-fried with garlic shoots, peppers or mountain vegetables — a staple of village meals.',
        },
        {
          name: 'Yak beef stew',
          text: 'Slow-cooked yak beef with potatoes or radish, warming after a day on the road. It is often mild compared with city hotpot.',
        },
        {
          name: 'Highland grains and vegetables',
          text: 'Corn bread, buckwheat noodles, potatoes, beans and wild greens show up on family tables. Fresh fruit from the valley — pears, apples and walnuts in autumn — is a local treat.',
        },
        {
          name: 'Butter tea and barley wine',
          text: 'Butter tea is served in many homes. Locally made barley wine may appear on special occasions; drink only if offered and be mindful of altitude.',
        },
      ],
      note:
        'Village guesthouse dinners are often set menus with little choice; tell your host about allergies or vegetarian requirements when booking, not on the night.',
    },
    tips: {
      lead:
        'Danba is a working community, not a heritage park. A few habits make the visit better for both sides.',
      items: [
        {
          title: 'Ask before photographing people and homes',
          text: 'Villagers are not exhibits. A smile and a gesture asking permission goes a long way; accept a no without pushing.',
        },
        {
          title: 'Do not enter houses or courtyards uninvited',
          text: 'Many buildings are private homes. Use marked paths and viewpoints, and wait to be invited across a threshold.',
        },
        {
          title: 'Leave blossom and orchard trees alone',
          text: 'Orchards are part of the family income. Do not climb trees, pick fruit or trample planted fields for a photograph.',
        },
        {
          title: 'Village roads are narrow and steep',
          text: 'Let a local driver handle the lanes between Jiaju, Zhonglu and Suopo. Parking is limited, and turning space can be tight.',
        },
        {
          title: 'Carry cash and a power bank',
          text: 'Card and mobile payment coverage in the villages can be patchy; a power bank is useful for long photography days.',
        },
        {
          title: 'Allow for changes in weather and access',
          text: 'Rain can close paths temporarily, and ticket or access arrangements for villages are managed locally. Check on arrival rather than relying on outdated blog posts.',
        },
      ],
    },
    itineraries: {
      lead:
        'These itineraries assume a private vehicle from Chengdu. Our Danba Private Tour covers the three- to four-day version as a quoted private itinerary.',
      note:
        'Routes and overnight stops are suggestions; final arrangements are confirmed with you before booking. Village entry, local transport and meals are separate unless your quote states otherwise.',
      ideas: [
        {
          title: 'Three days: Siguniang to Danba',
          duration: '3 days',
          summary:
            'A compact loop that pairs Siguniang’s snow peaks with Danba’s villages.',
          stops: [
            'Day 1: Chengdu → Rilong, Siguniang',
            'Day 2: Rilong → Xiaojin → Danba, afternoon in Jiaju',
            'Day 3: Zhonglu and Suopo → return to Chengdu',
          ],
          bestFor: 'Travellers wanting two contrasting Western Sichuan landscapes in three days',
          routeSlug: 'danba-private-tour',
        },
        {
          title: 'Four days: Danba in depth',
          duration: '4 days',
          summary:
            'One night in Siguniang and two in Danba, with unhurried mornings in the villages and time for Suopo’s watchtowers.',
          stops: [
            'Day 1: Chengdu → Siguniang',
            'Day 2: Siguniang morning → Danba, evening in Jiaju',
            'Day 3: Jiaju viewpoints and Zhonglu',
            'Day 4: Suopo → return to Chengdu',
          ],
          bestFor: 'Photographers and travellers who prefer a slower pace',
          routeSlug: 'danba-private-tour',
        },
        {
          title: 'Five to seven days: Danba, Tagong and Xinduqiao',
          duration: '5+ days',
          summary:
            'Extend the loop west into the grasslands and monastery country around Tagong and Xinduqiao.',
          stops: [
            'Days 1–2: Chengdu → Siguniang → Danba',
            'Day 3: Danba villages',
            'Days 4–5: Danba → Tagong and Xinduqiao',
            'Day 6+: return to Chengdu or continue west',
          ],
          bestFor: 'A full first loop through Western Sichuan',
          routeSlug: 'longer-western-sichuan-private-tour',
        },
      ],
    },
    relatedDestinations: [
      {
        slug: 'mount-siguniang',
        note: 'The most natural partner to Danba, usually visited on the way in or out.',
      },
      {
        slug: 'tagong-xinduqiao',
        note: 'Continue west for grasslands, monasteries and mountain views.',
      },
    ],
    relatedTours: [
      {
        routeSlug: 'danba-private-tour',
        name: 'Danba Private Tour',
        note: 'A three- to four-day private tour from Chengdu to Danba’s Tibetan villages and watchtowers.',
      },
      {
        routeSlug: 'longer-western-sichuan-private-tour',
        name: 'Longer Western Sichuan Routes',
        note: 'Combine Danba with Siguniang, Tagong and Xinduqiao on a longer private highland route.',
      },
    ],
    notices: [
      'Village access, entry tickets and local transport are managed locally and can change. Check current arrangements on arrival.',
    ],
    faq: [
      {
        q: 'Is Danba worth the drive from Chengdu?',
        a: 'If you value villages, architecture and Tibetan culture as much as mountains, yes. The drive is long — six to seven hours — so it works best as part of a three- or four-day loop with Siguniang rather than as a quick overnight.',
      },
      {
        q: 'Should I visit Jiaju or Zhonglu Tibetan Village?',
        a: 'Jiaju is larger, more dramatic and has the most established viewpoints. Zhonglu is quieter, more agricultural and good for dawn and dusk photography. If you have time, stay in one and visit the other.',
      },
      {
        q: 'What are the Danba watchtowers?',
        a: 'Tall stone towers built in the valleys around Danba, especially at Suopo. Many are centuries old; their original military or ceremonial functions are still discussed by historians. They are best seen from the viewpoints and walking paths around Suopo.',
      },
      {
        q: 'How many days do I need in Danba?',
        a: 'Allow three days from Chengdu at minimum, including the drives in and out. Four days gives you two nights near the villages and a much more relaxed visit.',
      },
      {
        q: 'When do the blossoms appear in Danba?',
        a: 'Pear and peach trees usually flower from mid-March into April, depending on the year’s weather. It is a short window; check local updates before booking if blossoms are your main reason for visiting.',
      },
      {
        q: 'Can I combine Danba with Siguniang and Tagong?',
        a: 'Yes. Danba is often paired with Siguniang to the north, and Tagong/Xinduqiao to the west. A five- to seven-day loop covers all three without rushing; our longer Western Sichuan private routes are designed around that shape.',
      },
    ],
    inquiryLabel: 'Ask about a Danba trip',
  },

  'tagong-xinduqiao': {
    slug: 'tagong-xinduqiao',
    region: 'western-sichuan',
    regionLabel: 'Discover Western Sichuan',
    regionNumber: '03',
    name: 'Tagong Grassland & Xinduqiao Travel Guide',
    shortName: 'Tagong & Xinduqiao',
    metaTitle: 'Tagong Grassland & Xinduqiao Travel Guide | Chengdu Journeys',
    metaDescription:
      'Plan a trip to Tagong and Xinduqiao in Western Sichuan: Tagong Monastery and grassland, Mount Yala, Xinduqiao landscapes, altitude, best time and how to get there.',
    keywords: [
      'Tagong grassland travel guide',
      'Tagong Monastery',
      'Xinduqiao travel guide',
      'Tagong Xinduqiao itinerary',
      'Western Sichuan photography route',
      'Zheduo Mountain pass',
    ],
    updated: '2027-01-01',
    heroImage: '/images/tagong.jpg',
    heroImageAlt: 'Tagong grassland with a monastery and snow-covered mountains in western Sichuan',
    subtitle:
      'Grassland, monastery and mountain views at around 3,500 metres — the classic first highland route west of Kangding.',
    intro: [
      'Tagong and Xinduqiao lie in Ganzi Tibetan Autonomous Prefecture, west of Kangding on the eastern edge of the Tibetan plateau. Tagong is a small town on an open grassland with a historic monastery and wide views of Mount Yala; Xinduqiao is a junction town whose surrounding valleys, Tibetan houses and groves of poplar have made it a fixture on Western Sichuan photography routes.',
      'The road between them crosses high country, including the Zheduo Mountain pass on the way from Chengdu, and the landscape feels very different from Chengdu: treeless pasture, prayer flags, yaks and big skies. This guide is about how to travel it well, how to handle the altitude and what the monasteries and villages expect from visitors.',
    ],
    quickFacts: [
      { label: 'Location', value: 'Kangding, Ganzi Prefecture' },
      { label: 'Altitude', value: 'Tagong about 3,700 m; Xinduqiao about 3,300–3,500 m' },
      { label: 'From Chengdu', value: 'About 6–8 hours by road' },
      { label: 'Suggested time', value: '3–4 days' },
    ],
    whyVisit: {
      lead:
        'This is the most accessible slice of the open Tibetan plateau from Chengdu: high grassland, a working monastery, snow-mountain views and roads that suit photography rather than tough trekking.',
      points: [
        {
          title: 'Tagong Monastery and its setting',
          text: 'The monastery sits at the edge of town beside the grassland, with prayer wheels, white and red buildings and a steady flow of pilgrims. It is an active religious site rather than a monument.',
        },
        {
          title: 'Mount Yala from the grassland',
          text: 'On clear days the sharp snow peak of Mount Yala rises behind the pasture, one of the most recognisable views in Western Sichuan. Sunrise and late afternoon light are the most dramatic.',
        },
        {
          title: 'Xinduqiao’s valleys and poplars',
          text: 'The area around Xinduqiao is a patchwork of small Tibetan farms, stone houses, willow groves and shallow rivers. In autumn the poplars turn gold and the light is excellent.',
        },
        {
          title: 'Tibetan life on a working route',
          text: 'Yaks, nomad tents in summer, prayer flags and small village monasteries are part of everyday life here. It feels more open and less curated than resort-style highland attractions.',
        },
      ],
    },
    attractions: {
      lead:
        'The route is compact: Tagong and Xinduqiao are roughly an hour apart, and both are usually reached via Kangding and the Zheduo Mountain pass. Pace the first day gently for the altitude.',
      groups: [
        {
          id: 'tagong',
          title: 'Tagong town and grassland',
          items: [
            {
              name: 'Tagong Monastery',
              text: 'One of the best-known monasteries in the area, with a long history and an active community of monks. The complex includes several halls and courtyards; visitors are welcome when services are not in progress, but should follow the monastery’s rules on dress, hats and photography.',
              practical: 'Walk clockwise around sacred buildings and prayer wheels unless told otherwise. Ask before photographing monks, interiors or statues.',
            },
            {
              name: 'Tagong Grassland',
              text: 'An open pasture wrapped around the town, grazed by yaks and horses and crossed by boardwalks and dirt tracks. It is at its greenest from early summer to early autumn and snow-covered in winter.',
              practical: 'Do not approach yaks or horses too closely, and do not walk through fenced pasture without a local guide or clear track.',
            },
            {
              name: 'Mount Yala viewpoint',
              text: 'A roadside viewpoint and the grassland’s western edge offer wide views of Mount Yala and the surrounding ridges. Clouds can hide the peak for much of the day, so clear mornings are worth an early alarm.',
            },
            {
              name: 'Tagong town',
              text: 'Small guesthouses, Tibetan restaurants and shops line the main street. It is basic but convenient, and the evening light on the hills behind town is lovely.',
            },
          ],
        },
        {
          id: 'xinduqiao',
          title: 'Xinduqiao and the road from Zheduo',
          items: [
            {
              name: 'Zheduo Mountain pass',
              text: 'The road from Kangding climbs over a pass at around 4,298 metres, with prayer flags, viewpoints and a quick change in climate and vegetation. Stop briefly, dress warmly and avoid running around.',
            },
            {
              name: 'Xinduqiao valleys and villages',
              text: 'Around Xinduqiao, small roads lead to Tibetan farmhouses, riverside poplars and rolling hills. In autumn the golden trees and low afternoon light make it one of the most photographed corners of Ganzi.',
              practical: 'The most scenic spots are on minor roads away from the main highway. A private driver who knows the turns is a real advantage.',
            },
            {
              name: 'Xinduqiao town',
              text: 'A road-junction town with hotels, restaurants and supply shops. It is not a resort, but it has a lively trade-and-travel atmosphere and makes a convenient base for exploring the villages.',
            },
          ],
        },
        {
          id: 'kangding',
          title: 'Kangding and the gateway',
          items: [
            {
              name: 'Kangding city',
              text: 'A busy mountain town at around 2,560 metres — lower than Tagong and Xinduqiao, and a sensible first night for acclimatisation. It has restaurants, markets and a lively riverfront.',
            },
            {
              name: 'Kangding as a base',
              text: 'From Kangding the road continues to Tagong, Xinduqiao and onward across Ganzi. Some travellers base here for two nights and explore the surrounding highlands on day trips.',
            },
          ],
        },
      ],
    },
    bestTime: {
      lead:
        'The highland season runs from late spring to autumn. Winter is possible and quiet, but cold, with ice on the roads and snow on the grassland.',
      seasons: [
        {
          label: 'May–Jun',
          title: 'Early season',
          text: 'Grass turns green, days lengthen and the first flowers appear. Nights remain cold and snow is still possible on the passes.',
        },
        {
          label: 'Jul–Aug',
          title: 'High summer',
          text: 'The grassland is lush and yaks and nomad tents are on the move. It is also the wettest period, with muddy tracks and clouds often covering Mount Yala.',
        },
        {
          label: 'Sep–Oct',
          title: 'Autumn',
          text: 'The best season for clear views and photography: cool, bright and golden around Xinduqiao. The National Day holiday in early October is the busiest and most expensive time.',
        },
        {
          label: 'Nov–Apr',
          title: 'Winter and early spring',
          text: 'Cold, windy and often very clear. Snow cover can be beautiful, but some guesthouses close and roads can be icy. Check conditions and travel with experienced drivers.',
        },
      ],
      note:
        'Because Tagong and Xinduqiao sit above 3,300 metres, weather can shift from sunshine to sleet within an hour at any time of year.',
    },
    gettingThere: {
      lead:
        'Most visitors come overland from Chengdu via Kangding. The drive is long but gradual, which helps with acclimatisation; flying directly to high-altitude Kangding can be harder on the body.',
      options: [
        {
          mode: 'Private car or private tour',
          detail:
            'The usual route from Chengdu to Kangding takes about five to six hours, then another one to two hours to Xinduqiao or Tagong. Traffic, roadworks and weather can add time. A private vehicle is the most practical way to stop at viewpoints and explore village roads.',
        },
        {
          mode: 'Bus',
          detail:
            'Long-distance buses run from Chengdu to Kangding and onward, but timings are limited and local travel between Tagong, Xinduqiao and the villages is awkward without a car.',
        },
        {
          mode: 'By air',
          detail:
            'Kangding has an airport at very high altitude. Flying in skips the gradual acclimatisation of the overland route and is often more tiring; most travellers prefer to drive.',
        },
        {
          mode: 'Between Tagong and Xinduqiao',
          detail:
            'Allow around an hour each way by road. The drive between them is scenic and easy to combine with a photography stop at Zheduo pass or in the villages in between.',
        },
      ],
      note:
        'A private driver is not a tour guide. If you want help understanding the monastery or local culture, a separate guide can be arranged; availability and cost are confirmed before booking.',
    },
    days: {
      lead:
        'Three days from Chengdu is the minimum for a comfortable trip, and four days lets you slow down and include both Tagong and Xinduqiao properly.',
      options: [
        {
          label: '3 days',
          title: 'Classic Tagong and Xinduqiao loop',
          text: 'Day one drive to Kangding or Xinduqiao. Day two explore Tagong Monastery, the grassland and the Mount Yala views, then continue to Xinduqiao. Day three return over Zheduo pass to Chengdu. This is the shape of our three- to four-day private tour.',
        },
        {
          label: '4 days',
          title: 'Add a slower village or valley day',
          text: 'An extra night in Xinduqiao or Tagong lets you explore village lanes, photograph the golden poplars or take a short walk without rushing the drive back.',
        },
        {
          label: '5+ days',
          title: 'Combine with Siguniang and Danba',
          text: 'A full Western Sichuan loop: Siguniang’s peaks, Danba’s villages and then Tagong and Xinduqiao’s grassland.',
        },
        {
          label: '2 days',
          title: 'Not recommended',
          text: 'Two days means around twelve hours of driving for a few rushed hours at altitude. The scenery deserves more time.',
        },
      ],
    },
    stay: {
      lead:
        'Accommodation is smaller in scale and simpler than Chengdu. Heating, hot water and altitude comfort matter more than hotel stars.',
      areas: [
        {
          name: 'Kangding',
          text: 'The largest choice of hotels and restaurants, and lower than the plateau — a good first night. It is about one to two hours from Xinduqiao and Tagong.',
        },
        {
          name: 'Xinduqiao town',
          text: 'Guesthouses and small hotels clustered around the junction. Convenient for exploring the villages, and a useful stop for photography. Check that your room has heating.',
        },
        {
          name: 'Tagong town',
          text: 'Simple guesthouses and lodges near the monastery and grassland. The main draw is being there at sunrise and sunset. Facilities are basic; confirm heating and meals.',
        },
        {
          name: 'Xinduqiao village guesthouses',
          text: 'A handful of small guesthouses in the surrounding villages offer a quieter stay among the trees and fields. Transport is harder, but the setting is lovely.',
        },
      ],
      note:
        'Hotels at this altitude may offer oxygen or electric blankets; ask before booking if this matters. Rooms can be cold at night even in summer.',
    },
    eat: {
      lead:
        'Food here leans Tibetan and highland: yak meat, yoghurt, butter tea and barley flour, with Sichuan dishes in the towns. The choice is limited compared with Chengdu.',
      dishes: [
        {
          name: 'Yak beef, yoghurt and butter tea',
          text: 'Yak appears in stews and hotpot; thick yoghurt is often served with honey or sugar; butter tea is salty and warming. Try them together at a Tibetan restaurant or guesthouse.',
        },
        {
          name: 'Tsampa and steamed bread',
          text: 'Roasted barley flour is eaten mixed with tea and butter. Steamed bread and simple vegetables are common staples alongside meat dishes.',
        },
        {
          name: 'Tibetan dumplings and noodles',
          text: 'Momos (meat or vegetable dumplings) and simple noodle soups are easy to find in town restaurants and good after a cold day.',
        },
        {
          name: 'Sichuan dishes in town',
          text: 'Kangding and Xinduqiao restaurants also cook Sichuan standards — fried rice, stir-fries, mapo tofu. If you need mild food, say “bu yao la” (no chili) clearly and check it is understood.',
        },
      ],
      note:
        'Vegetarian options can be limited in small guesthouses. Tell your host in advance if you do not eat meat; yak fat or broth is often used in cooking.',
    },
    tips: {
      lead:
        'Altitude, weather and local etiquette are the three practical themes of a Tagong and Xinduqiao trip.',
      items: [
        {
          title: 'Take the first day slowly',
          text: 'Xinduqiao is around 3,300–3,500 m and Tagong about 3,700 m. Headaches and poor sleep are common on the first night. Drink water, avoid alcohol and skip anything strenuous for the first 24 hours.',
        },
        {
          title: 'Bring warm layers even in summer',
          text: 'Mornings and evenings are cold, and the Zheduo pass is above 4,000 metres. A warm fleece, windproof jacket, hat, sunscreen and lip balm are all useful.',
        },
        {
          title: 'Respect the monastery',
          text: 'Remove hats inside halls where custom requires it, walk clockwise around religious buildings and prayer wheels, and ask before photographing monks, Buddhas or ceremonies. See our Tibetan culture etiquette guide for more.',
        },
        {
          title: 'Do not photograph people or animals without asking',
          text: 'This is especially important for yaks and grazing families. If you want to photograph a person, ask with a gesture and accept refusal gracefully.',
        },
        {
          title: 'Check current travel requirements',
          text: 'Foreign visitors normally travel in Tagong and Xinduqiao on their passport without a Tibet Travel Permit, because these areas are in Sichuan rather than the Tibet Autonomous Region. Policies can change, so check current advice before travel. The Tibet Autonomous Region itself has separate permit rules.',
        },
        {
          title: 'Be ready for road and weather delays',
          text: 'Snow, roadworks and accident delays can add hours on mountain roads. Keep a buffer day if you have an onward flight or train.',
        },
      ],
    },
    itineraries: {
      lead:
        'These routes match how people actually drive Tagong and Xinduqiao. Our Tagong & Xinduqiao Private Tour covers the classic three- to four-day loop as a quoted private itinerary.',
      note:
        'The itinerary is a suggested plan; the final route and inclusions are confirmed before booking. Entrance tickets, meals and guiding are separate unless your quote says otherwise.',
      ideas: [
        {
          title: 'Three-day Tagong and Xinduqiao loop',
          duration: '3 days',
          summary:
            'The classic first highland loop: drive to Kangding and Xinduqiao, spend a full day at Tagong, and return over Zheduo pass.',
          stops: [
            'Day 1: Chengdu → Kangding → Zheduo pass → Xinduqiao',
            'Day 2: Xinduqiao → Tagong Monastery and grassland → Mount Yala viewpoint → Xinduqiao or Tagong',
            'Day 3: Xinduqiao villages → return to Chengdu',
          ],
          bestFor: 'First-time Western Sichuan travellers with three days',
          routeSlug: 'tagong-xinduqiao-private-tour',
        },
        {
          title: 'Four-day relaxed version',
          duration: '4 days',
          summary:
            'Add an extra night to slow down, wait for clear weather and spend more time in the villages around Xinduqiao.',
          stops: [
            'Day 1: Chengdu → Kangding (acclimatisation night)',
            'Day 2: Zheduo pass → Xinduqiao → Tagong grassland',
            'Day 3: Tagong Monastery → Xinduqiao villages',
            'Day 4: Xinduqiao → Chengdu',
          ],
          bestFor: 'Photographers and travellers who want a buffer for weather',
          routeSlug: 'tagong-xinduqiao-private-tour',
        },
        {
          title: 'Six to seven days: Siguniang, Danba, Tagong and Xinduqiao',
          duration: '6–7 days',
          summary:
            'A full first loop through Western Sichuan combining snow mountains, villages, grassland and monastery.',
          stops: [
            'Siguniang valleys',
            'Danba Tibetan villages',
            'Tagong Monastery and grassland',
            'Xinduqiao villages and return to Chengdu',
          ],
          bestFor: 'Travellers who want one comprehensive highland trip',
          routeSlug: 'longer-western-sichuan-private-tour',
        },
      ],
    },
    relatedDestinations: [
      {
        slug: 'mount-siguniang',
        note: 'Snow peaks and valleys to the south — often combined on a longer loop.',
      },
      {
        slug: 'danba',
        note: 'Tibetan villages and watchtowers, between Siguniang and the grassland.',
      },
      {
        slug: 'chengdu',
        note: 'The base from which the route begins and a good place to prepare.',
      },
    ],
    relatedTours: [
      {
        routeSlug: 'tagong-xinduqiao-private-tour',
        name: 'Tagong & Xinduqiao Private Tour',
        note: 'A three- to four-day private tour from Chengdu to Tagong Monastery, Tagong Grassland and Xinduqiao.',
      },
      {
        routeSlug: 'longer-western-sichuan-private-tour',
        name: 'Longer Western Sichuan Routes',
        note: 'A four-plus-day private highland route that can join Tagong and Xinduqiao with Siguniang and Danba.',
      },
    ],
    notices: [
      'Foreign visitors can normally travel in Tagong and Xinduqiao with a passport and no separate Tibet Travel Permit, as these areas are in Sichuan. Policies can change — check current requirements before travel.',
      'Weather, road conditions and monastery access can change. Check locally and keep a plan that is not entirely dependent on one viewpoint.',
    ],
    faq: [
      {
        q: 'Is two days enough for Tagong and Xinduqiao?',
        a: 'Two days means a lot of driving for a short stay at altitude. Three days from Chengdu is the practical minimum for the classic loop; four days is more relaxed and gives a cushion for weather.',
      },
      {
        q: 'Do I need a permit to visit Tagong or Xinduqiao?',
        a: 'Tagong and Xinduqiao are in Ganzi Prefecture, Sichuan, not in the Tibet Autonomous Region. Foreign visitors normally do not need a Tibet Travel Permit for this area, but carry your passport and check current policies before travelling, as rules can change.',
      },
      {
        q: 'What is the altitude at Tagong and Xinduqiao?',
        a: 'Tagong town is around 3,700 metres, Xinduqiao around 3,300–3,500 metres, and the Zheduo Mountain pass on the way is about 4,298 metres. Take the first day slowly and watch for headache, nausea or poor sleep.',
      },
      {
        q: 'When is the best time to photograph Xinduqiao?',
        a: 'Late September to early November is the classic autumn window, when poplars turn gold and skies are often clear. Summer is greener and wetter; winter is cold, clear and snowy. Light is best early and late in the day.',
      },
      {
        q: 'Can I visit Tagong Monastery?',
        a: 'The monastery is an active religious site and generally welcomes respectful visitors when services are not taking place. Dress modestly, remove hats where appropriate, walk clockwise around sacred structures and ask before photographing monks or interiors.',
      },
      {
        q: 'Is Tagong Grassland worth visiting in winter?',
        a: 'Yes if you value solitude, snow and clear mountain views over green pasture. It is cold and windy, some guesthouses close, and roads can be icy, so check conditions and hire an experienced driver.',
      },
    ],
    inquiryLabel: 'Ask about a Tagong & Xinduqiao trip',
  },

  'kangding-gongga': {
    slug: 'kangding-gongga',
    region: 'western-sichuan',
    regionLabel: 'Discover Western Sichuan',
    regionNumber: '03',
    name: 'Kangding & Gongga Travel Guide',
    shortName: 'Kangding & Gongga',
    metaTitle: 'Kangding & Gongga Guide: Gateway to Western Sichuan | Chengdu Journeys',
    metaDescription:
      'Plan a trip to Kangding and the Gongga region: how to get there from Chengdu, Mugecuo, Gongga viewpoints, altitude, where to stay and how many days you need.',
    keywords: [
      'Kangding travel guide',
      'Gongga mountain travel',
      'Kangding from Chengdu',
      'Mugecuo scenic area',
      'Hailuogou Gongga',
      'Kangding itinerary',
    ],
    updated: '2027-01-01',
    heroImage: '/images/gongga.jpg',
    heroImageAlt: 'Gongga mountain rising above clouds in western Sichuan',
    subtitle:
      'Kangding is the mountain town where Western Sichuan really begins — and the eastern gateway to the Gongga range, Sichuan’s highest mountains.',
    intro: [
      'Kangding sits in a narrow river valley at around 2,560 metres, where the eastern edge of the Tibetan plateau meets the Sichuan highlands. The town is a major road junction on the way to Tagong, Xinduqiao, Ganzi and the Tibet Autonomous Region, and has long been a meeting point between Sichuan and Tibetan trading cultures.',
      'Above it lies the Gongga range, crowned by Gongga Shan at 7,556 metres, the highest peak in Sichuan. This guide covers Kangding as a place to stay and acclimatise, the lake scenery at Mugecuo, and the Gongga viewpoints and side valleys that are visited from the town — with the caveat that access to mountain areas changes with weather and park management.',
    ],
    quickFacts: [
      { label: 'Location', value: 'Kangding, Ganzi Prefecture' },
      { label: 'Town altitude', value: 'About 2,560 m' },
      { label: 'From Chengdu', value: 'About 4–6 hours by road' },
      { label: 'Suggested time', value: '3–4 days' },
    ],
    whyVisit: {
      lead:
        'Kangding is both a practical stopping point and a rewarding short stay: it is high enough to feel the plateau, but low enough to acclimatise before Tagong or Xinduqiao, with big mountains close at hand.',
      points: [
        {
          title: 'A mountain town with two cultural worlds',
          text: 'Kangding is a busy, slightly rough-edged town with Tibetan shops and monasteries alongside Sichuan restaurants and Chinese hotels. It feels like a working gateway rather than a resort.',
        },
        {
          title: 'Gongga, the highest mountain in Sichuan',
          text: 'On clear days the Gongga massif dominates the eastern horizon. Viewpoints along the valleys and passes give a sense of its scale even without climbing.',
        },
        {
          title: 'An easy first stop at altitude',
          text: 'At around 2,560 metres, Kangding is lower than Tagong or Xinduqiao. A night here helps your body adjust before you sleep higher.',
        },
        {
          title: 'Access to Zheduo pass and beyond',
          text: 'The road over Zheduo Mountain leaves Kangding toward Xinduqiao and Tagong, making the town the natural starting point for a short highland loop.',
        },
      ],
    },
    attractions: {
      lead:
        'Kangding itself is compact; most of the sightseeing is in the surrounding valleys and passes. Mountain access can be affected by weather, snow and park management, so always check current conditions.',
      groups: [
        {
          id: 'kangding-town',
          title: 'Kangding town',
          items: [
            {
              name: 'The old town and riverfront',
              text: 'The Zheduo River runs through the centre, lined with shops, restaurants and guesthouses. It is lively in the evening and a good place to buy mountain supplies before heading further west.',
            },
            {
              name: 'Monasteries and temples',
              text: 'Several Tibetan Buddhist sites sit in and around town, including Nanwu Temple. They are active places of worship; dress modestly and ask before photographing interiors.',
            },
            {
              name: 'Local markets',
              text: 'The market area is a good place to see highland produce, dried mushrooms, butter and tea — and a reminder that Kangding is a real trading town, not only a tourist stop.',
            },
          ],
        },
        {
          id: 'mugecuo',
          title: 'Mugecuo Scenic Area',
          lead: 'A high mountain lake area about half an hour’s drive from Kangding, often called Mugecuo or “Wild Man Sea” in Chinese.',
          items: [
            {
              name: 'The lake and boardwalks',
              text: 'The main lake sits around 3,700 metres and is surrounded by forested slopes and snow peaks. Boardwalks and short trails connect viewpoints, with a bus bringing visitors up from the entrance.',
              practical: 'Tickets and shuttle buses are separate; check current opening and last-entry times, especially in winter or after heavy snow.',
            },
            {
              name: 'Altitude and weather',
              text: 'At around 3,700 metres, the lake is significantly higher than Kangding. Take the boardwalks slowly, and expect cloud or sudden showers even when the town is sunny.',
            },
          ],
        },
        {
          id: 'gongga',
          title: 'Gongga viewpoints and side valleys',
          items: [
            {
              name: 'Hailuogou and the eastern slopes',
              text: 'Hailuogou is a glacier and forest park on the eastern side of Gongga, reached from Luding. Views of the peak and glacier depend on cloud and on current park operations — check before making it the centrepiece of a trip.',
              practical: 'Access and visitor arrangements have changed in recent years; confirm current operations and tickets locally before travelling.',
            },
            {
              name: 'Roadside viewpoints',
              text: 'On clear mornings, viewpoints on the roads around Kangding and toward Zheduo pass offer wide views of the Gongga range. A driver who knows the weather patterns is useful; clouds often build by midday.',
            },
            {
              name: 'Luding Bridge',
              text: 'A historic iron-chain bridge over the Dadu River in Luding, on the road south of Kangding. It is a short, worthwhile stop with an important place in modern Chinese history.',
            },
          ],
        },
        {
          id: 'zheduo',
          title: 'Zheduo Mountain pass',
          items: [
            {
              name: 'The high pass',
              text: 'The road climbs to roughly 4,298 metres at Zheduo pass, with prayer flags and broad views back toward the eastern ranges. It is the first big high-altitude moment for most travellers heading to Tagong.',
              practical: 'Stop briefly, keep warm and do not rush around. If you feel dizzy or headachy, return to the vehicle and descend.',
            },
          ],
        },
      ],
    },
    bestTime: {
      lead:
        'Kangding sits at the boundary between the Sichuan Basin and the plateau, so the seasons are sharper than in Chengdu. Late spring and autumn are the best windows for clear mountain views.',
      seasons: [
        {
          label: 'May–Jun',
          title: 'Late spring',
          text: 'Green valleys, snow still on the high peaks and more stable weather. Mornings are cold, especially at Mugecuo and Zheduo pass.',
        },
        {
          label: 'Jul–Aug',
          title: 'Summer',
          text: 'The greenest season but also the wettest. Afternoon rain and cloud often hide Gongga; roads to side valleys can be muddy or disrupted.',
        },
        {
          label: 'Sep–Oct',
          title: 'Autumn',
          text: 'The most reliable season for clear skies, with cool days and sharp mountain views. October weekends and the National Day holiday are busy.',
        },
        {
          label: 'Nov–Apr',
          title: 'Winter',
          text: 'Cold, quiet and often bright, with snow on the peaks. Some high areas and passes can be icy or briefly closed; Mugecuo may have limited services.',
        },
      ],
      note:
        'Gongga is frequently hidden by cloud even in the dry season. If seeing the mountain is a priority, allow more than one morning in the area.',
    },
    gettingThere: {
      lead:
        'Kangding is reached by road from Chengdu via Ya’an and Luding. The drive is one of the most convenient ways into the highlands, though traffic, roadworks and weather can all add time.',
      options: [
        {
          mode: 'Private car from Chengdu',
          detail:
            'The drive typically takes four to six hours, using the expressway for much of the route before climbing to Kangding. A private car lets you stop at Luding Bridge, adjust the pace for altitude and continue to Tagong or Xinduqiao without changing vehicles.',
        },
        {
          mode: 'Bus',
          detail:
            'Long-distance buses run from Chengdu to Kangding and are the cheapest option, but timings are fixed and the final approach can be slow. Local travel around Mugecuo and side valleys still needs a car or taxi.',
        },
        {
          mode: 'By air',
          detail:
            'Kangding Airport sits at very high altitude. Flying in can bring on altitude symptoms faster than driving, and flights are weather-dependent. Most travellers prefer the gradual overland approach.',
        },
        {
          mode: 'From Kangding onward',
          detail:
            'Tagong and Xinduqiao are about one to two hours by road over Zheduo pass. Mugecuo is roughly half an hour from town. Allow extra time in winter and on holiday weekends.',
        },
      ],
      note:
        'Our published private tours to Tagong & Xinduqiao pass through Kangding. We do not currently publish a fixed Kangding & Gongga tour; a custom car and driver can be quoted on request.',
    },
    days: {
      lead:
        'Most visitors use Kangding as a one-night acclimatisation stop. Two or three nights let you see Mugecuo and explore the Gongga side of the region.',
      options: [
        {
          label: '1–2 days',
          title: 'Kangding as a gateway stop',
          text: 'Arrive in the afternoon, walk the old town and riverfront, sleep at around 2,560 metres and continue to Tagong or Xinduqiao the next morning. This is the classic acclimatisation night.',
        },
        {
          label: '3 days',
          title: 'Kangding, Mugecuo and the pass',
          text: 'A full day for Mugecuo, another for Zheduo pass and the road toward Tagong or a Gongga viewpoint, and time to enjoy the town. Comfortable and not rushed.',
        },
        {
          label: '4 days',
          title: 'Add a Gongga side trip',
          text: 'Include a night in Luding or at Hailuogou if the park is operating, or explore more of the valleys around Kangding. Check access and conditions before committing.',
        },
        {
          label: 'Day trip from Chengdu',
          title: 'Not recommended',
          text: 'Eight to twelve hours of driving in one day is tiring and leaves little time at altitude. At least one night is much better.',
        },
      ],
    },
    stay: {
      lead:
        'Kangding has the widest range of hotels and restaurants in the region, which makes it a practical base. Choose a hotel with heating and easy parking or vehicle access.',
      areas: [
        {
          name: 'Kangding town centre',
          text: 'Convenient for restaurants, shops and the riverfront, with the largest choice of hotels. Ask for a quieter room away from the main road if you are sensitive to traffic noise.',
        },
        {
          name: 'Near Mugecuo road',
          text: 'Smaller guesthouses on the edge of town can be quieter and convenient for an early start to Mugecuo. Facilities are simpler than in the centre.',
        },
        {
          name: 'Luding or Hailuogou area',
          text: 'Useful if you want to explore the Gongga side first, but access and hotel operations vary. Check current conditions before booking a stay there.',
        },
      ],
      note:
        'Kangding is a popular overnight stop on the way to Tagong and Western Sichuan; rooms fill quickly during autumn weekends and public holidays.',
    },
    eat: {
      lead:
        'Kangding’s food is a mix of Sichuan and Tibetan highland cooking, with a few local specialties that suit the cold climate.',
      dishes: [
        {
          name: 'Yak meat stews and hotpot',
          text: 'Hearty yak beef dishes and hotpot are common, often with potatoes, radish or wild mushrooms. Warming and usually milder than Chongqing-style hotpot.',
        },
        {
          name: 'Butter tea, yoghurt and tsampa',
          text: 'Tibetan staples are easy to find in the town’s Tibetan restaurants: salty butter tea, thick yoghurt and roasted barley flour.',
        },
        {
          name: 'Mountain mushrooms and vegetables',
          text: 'Dried and fresh mushrooms, wild greens and bamboo appear in stir-fries and soups. Autumn is the best time for mushrooms.',
        },
        {
          name: 'Sichuan street food',
          text: 'Noodle shops, dumplings and quick stir-fries are everywhere along the riverfront — convenient before a long drive.',
        },
      ],
      note:
        'Drink bottled or boiled water and take it easy with alcohol on your first night at altitude.',
    },
    tips: {
      lead:
        'Kangding is usually the first highland stop, so the habits you set here matter for the rest of the journey.',
      items: [
        {
          title: 'Use the first night to acclimatise',
          text: 'At around 2,560 metres, Kangding is not extreme, but sleeping here still helps. Drink water, avoid alcohol and do not climb straight to the highest viewpoint on arrival.',
        },
        {
          title: 'Check weather and road conditions before side trips',
          text: 'Gongga views, Mugecuo access and passes over 4,000 metres are weather-dependent. Ask locally and keep a flexible plan.',
        },
        {
          title: 'Respect monasteries and pilgrims',
          text: 'Kangding and its surroundings have active religious communities. Dress modestly, walk clockwise around sacred sites and ask before taking photographs.',
        },
        {
          title: 'Carry layers for rapid changes',
          text: 'Even in summer, mornings and evenings in the valley are cool, and the pass and Mugecuo are colder and windier.',
        },
        {
          title: 'Bring cash and a power bank',
          text: 'Card and mobile payment coverage is generally fine in town but can be unreliable in side valleys and at high viewpoints.',
        },
        {
          title: 'Do not rely on drones or unrestricted photography',
          text: 'Some areas near religious sites and checkpoints restrict photography and drones. Follow local signs and instructions.',
        },
      ],
    },
    itineraries: {
      lead:
        'Kangding works best as a one-stop on a Tagong route or as a short mountain stay in its own right.',
      note:
        'No fixed Kangding & Gongga private tour is currently published. The itineraries below are planning suggestions; a custom car and driver can be quoted on request, and the Tagong tour passes through Kangding.',
      ideas: [
        {
          title: 'Kangding acclimatisation night',
          duration: '1 night / 2 days',
          summary:
            'Drive from Chengdu to Kangding, settle in, walk the old town and continue toward Tagong or Xinduqiao the next morning.',
          stops: ['Chengdu → Luding Bridge → Kangding', 'Evening in the old town and riverfront', 'Morning departure over Zheduo pass'],
          routeSlug: 'tagong-xinduqiao-private-tour',
        },
        {
          title: 'Kangding and Mugecuo weekend',
          duration: '3 days',
          summary:
            'Two nights in Kangding with a full day at Mugecuo and a short look at the Gongga viewpoints if the weather is clear.',
          stops: [
            'Day 1: Chengdu → Kangding',
            'Day 2: Mugecuo Scenic Area',
            'Day 3: Zheduo pass viewpoint → return to Chengdu',
          ],
          bestFor: 'A short first highland trip without long drives',
        },
        {
          title: 'Kangding and the Gongga eastern slopes',
          duration: '4 days',
          summary:
            'Continue south toward Luding and Hailuogou after time in Kangding; confirmed only when current park access is known.',
          stops: [
            'Day 1: Chengdu → Kangding',
            'Day 2: Mugecuo',
            'Day 3: Kangding → Luding / Hailuogou area',
            'Day 4: Return to Chengdu',
          ],
          bestFor: 'Travellers with more time and a flexible schedule',
        },
      ],
    },
    relatedDestinations: [
      {
        slug: 'tagong-xinduqiao',
        note: 'The most common next stop: Tagong Grassland, Tagong Monastery and Xinduqiao, reached over Zheduo pass.',
      },
      {
        slug: 'mount-siguniang',
        note: 'Another highland gateway, with valleys below the Four Sisters peaks.',
      },
      {
        slug: 'chengdu',
        note: 'The base for the drive in and the place to prepare before climbing.',
      },
    ],
    relatedTours: [
      {
        routeSlug: 'tagong-xinduqiao-private-tour',
        name: 'Tagong & Xinduqiao Private Tour',
        note: 'A three- to four-day private tour from Chengdu that passes through Kangding and crosses Zheduo pass.',
      },
    ],
    notices: [
      'No fixed Kangding & Gongga private tour is currently published. This guide is free planning information; any private arrangement is quoted on request.',
      'Access to Mugecuo, Hailuogou and side valleys can change with weather, maintenance or park management. Check current conditions before travelling.',
    ],
    faq: [
      {
        q: 'How do I get from Chengdu to Kangding?',
        a: 'The drive via Ya’an and Luding usually takes four to six hours, depending on traffic, roadworks and weather. Long-distance buses run the same route but have fixed schedules; local transport around Mugecuo and the side valleys will still need a car or taxi.',
      },
      {
        q: 'Is Kangding a good place to acclimatise?',
        a: 'Yes. At around 2,560 metres it is high enough to start adjusting but lower than Tagong or Xinduqiao, where many travellers sleep next. A night in Kangding before continuing west is a sensible way to reduce altitude risk.',
      },
      {
        q: 'Is Mugecuo worth visiting?',
        a: 'If you like alpine lakes and short boardwalks, yes. It sits around 3,700 metres and is about half an hour from Kangding, so it makes an easy half-day or full-day outing. Check opening and shuttle times, especially in winter.',
      },
      {
        q: 'Can I see Gongga mountain from Kangding?',
        a: 'On clear mornings, viewpoints around the region can show the Gongga range, but cloud often hides the summit. Hailuogou on the eastern slopes gives closer views when it is operating, though access and visitor arrangements can change.',
      },
      {
        q: 'Do I need a permit to visit Kangding and Gongga?',
        a: 'Kangding is in Ganzi Prefecture, Sichuan, and foreign visitors normally travel there on their passport without a Tibet Travel Permit. The Tibet Autonomous Region has separate permit rules. Always carry your passport and check current policies before travelling.',
      },
      {
        q: 'Can I combine Kangding with Tagong and Xinduqiao?',
        a: 'Yes, and most people do. Kangding is the natural first night before crossing Zheduo pass to Tagong and Xinduqiao; our Tagong & Xinduqiao Private Tour follows that route.',
      },
    ],
    inquiryLabel: 'Ask about a Kangding & Gongga plan',
  },

  'aba-northern-sichuan': {
    slug: 'aba-northern-sichuan',
    region: 'western-sichuan',
    regionLabel: 'Discover Western Sichuan',
    regionNumber: '03',
    name: 'Aba & Northern Sichuan Travel Guide',
    shortName: 'Aba & Northern Sichuan',
    metaTitle: 'Aba & Northern Sichuan Guide: Bipenggou, Guergou | Chengdu Journeys',
    metaDescription:
      'A guide to Aba and northern Sichuan: Bipenggou, Guergou hot springs, Miyaluo, Ruoergai and Hongyuan grasslands, seasons, altitude, driving times and practical tips.',
    keywords: [
      'Aba travel guide',
      'Bipenggou travel guide',
      'Guergou hot springs',
      'Miyaluo autumn',
      'Ruoergai grassland',
      'Northern Sichuan Tibetan area',
    ],
    updated: '2027-01-01',
    heroImage: '/images/bipenggou-valley.jpg',
    heroImageAlt: 'Bipenggou valley with forest, snowy peaks and a lake in Aba Prefecture',
    subtitle:
      'Hot springs, alpine valleys and the wide grasslands of Ruoergai and Hongyuan — Aba’s highlands are the northern half of Western Sichuan.',
    intro: [
      'Aba Tibetan and Qiang Autonomous Prefecture covers the northern part of Western Sichuan, from the mountains north of Chengdu to the high grasslands along the upper Yellow River. It is a region of deep valleys, alpine lakes, hot springs and Tibetan and Qiang villages, with a travel season that rewards an early start.',
      'For visitors, Aba is the most accessible highland region after Siguniang: Bipenggou and Guergou are only a few hours from Chengdu, while Ruoergai and Hongyuan need several days and a different pace. This guide explains the main places and how to combine them realistically.',
    ],
    quickFacts: [
      { label: 'Location', value: 'Aba Prefecture, northern Sichuan' },
      { label: 'Typical altitude', value: '2,000–3,700 m' },
      { label: 'From Chengdu', value: '3–4 hours to Bipenggou; 8+ hours to Ruoergai' },
      { label: 'Suggested time', value: '2–6 days' },
    ],
    whyVisit: {
      lead:
        'Aba combines high mountains, forested valleys, hot springs and open grasslands without the extreme remoteness of the far west. It is easy to reach for a short highland break and large enough for a week-long journey.',
      points: [
        {
          title: 'Bipenggou’s valleys and lakes',
          text: 'A scenic valley with snow peaks, forests, lakes and boardwalks, reached by a sightseeing bus. It is one of the most accessible mountain landscapes in Sichuan.',
        },
        {
          title: 'Guergou’s hot springs',
          text: 'An overnight at Guergou, near Bipenggou, is a comfortable way to combine mountain scenery with a hot-spring soak — especially in cooler months.',
        },
        {
          title: 'Autumn colours at Miyaluo',
          text: 'In late October and early November the valleys around Miyaluo turn red and gold, drawing photographers from across Sichuan.',
        },
        {
          title: 'The grasslands of Ruoergai and Hongyuan',
          text: 'The far north opens into wide pasture and wetland along the upper Yellow River. In summer it is one of the most expansive landscapes in Sichuan.',
        },
      ],
    },
    attractions: {
      lead:
        'Aba stretches hundreds of kilometres from south to north. Bipenggou and Guergou are a compact two- or three-day trip; Miyaluo and the northern grasslands need more days.',
      groups: [
        {
          id: 'bipenggou',
          title: 'Bipenggou',
          items: [
            {
              name: 'The valley and lakes',
              text: 'Bipenggou is a long valley that climbs from around 2,000 metres at the entrance to above 3,500 metres at its upper stops. A sightseeing bus runs between viewpoints, and boardwalks connect lakes, forests and seriously dramatic peaks.',
              practical: 'Allow 3–5 hours. The upper stops are high and cold; take it slowly on arrival from Chengdu.',
            },
            {
              name: 'Autumn and winter',
              text: 'Autumn brings red and gold foliage and clear light; winter turns the valley white and icy, with a quieter atmosphere if facilities are open. Spring is still cold and often wet.',
            },
            {
              name: 'Practical note',
              text: 'Bipenggou sits in a mountain valley with its own weather. Check current opening, tickets and shuttle arrangements before travelling.',
            },
          ],
        },
        {
          id: 'guergou',
          title: 'Guergou hot springs',
          items: [
            {
              name: 'Hot-spring hotels',
              text: 'Guergou is a small settlement along the same valley system as Bipenggou, known for hot-spring hotels that feed natural mineral water into pools. It is the standard overnight stop for our two-day Bipenggou tour.',
              practical: 'Hotels range from simple to comfortable; hot-spring pools are often open to day visitors for a fee, but check at your hotel.',
            },
            {
              name: 'A slower evening at altitude',
              text: 'After a day in the valley, a soak and an early dinner are the right pace. Avoid long hot soaks on your first night at altitude if you feel light-headed.',
            },
          ],
        },
        {
          id: 'miyaluo',
          title: 'Miyaluo and the southern valleys',
          items: [
            {
              name: 'Autumn foliage',
              text: 'Miyaluo is a mountain valley area known for autumn colours, usually peaking in late October to early November. The exact timing depends on the year and altitude.',
              practical: 'Expect crowds at weekends during the colour season; a weekday visit or an early start is much more pleasant.',
            },
            {
              name: 'Tibetan and Qiang villages',
              text: 'Villages in the surrounding valleys have distinctive stone-and-timber architecture. These are working communities — ask before photographing people or entering courtyards.',
            },
          ],
        },
        {
          id: 'grasslands',
          title: 'Ruoergai and Hongyuan grasslands',
          items: [
            {
              name: 'Ruoergai (Zoige) wetland and pasture',
              text: 'The northern plateau spreads into wide grassland and wetland, with the upper Yellow River winding through. Summer is green and full of water; winter is frozen and very cold.',
              practical: 'Ruoergai is a long drive from Chengdu — often eight or more hours — and best visited as part of a multi-day trip rather than a rushed overnight.',
            },
            {
              name: 'Hongyuan and the Yellow River meander',
              text: 'Hongyuan is another high grassland county, near the first great bend of the Yellow River at Tangke. The landscape is best from June to August, when the grass is green and the days are long.',
            },
          ],
        },
      ],
    },
    bestTime: {
      lead:
        'Aba has two distinct best seasons: late autumn for Bipenggou and Miyaluo, and summer for the northern grasslands. Spring is cold and often wet; winter is quiet but icy.',
      seasons: [
        {
          label: 'May–Jun',
          title: 'Late spring',
          text: 'Valleys turn green and the high peaks still hold snow. Conditions are more stable than mid-summer, though nights are cold.',
        },
        {
          label: 'Jul–Aug',
          title: 'Summer',
          text: 'Best for Ruoergai and Hongyuan, when the grasslands are lush. It is also the rainy season, with muddy trails and occasional road disruption.',
        },
        {
          label: 'Sep–Nov',
          title: 'Autumn',
          text: 'The most popular window: clear air, golden larch and the red leaves around Miyaluo, usually late October to early November. Weekends and National Day are busy.',
        },
        {
          label: 'Dec–Mar',
          title: 'Winter',
          text: 'Snow and hot springs have real appeal, especially at Guergou, but roads and high passes can be icy and some valley facilities reduce services.',
        },
      ],
      note:
        'The grasslands are only green for a relatively short summer window; outside it they are brown and much colder. Plan Ruoergai and Hongyuan around July–August if green pasture matters.',
    },
    gettingThere: {
      lead:
        'Bipenggou and Guergou are reached by road from Chengdu in about three to four hours. The northern grasslands are much further and should be treated as a multi-day destination.',
      options: [
        {
          mode: 'Private car to Bipenggou',
          detail:
            'The drive from Chengdu to Bipenggou takes roughly three to four hours, depending on traffic. A private car is the easiest way to combine Bipenggou and Guergou in a two-day trip.',
        },
        {
          mode: 'Public transport',
          detail:
            'Buses run toward Li County and nearby towns, but they do not connect the valley entrances conveniently. A private vehicle saves a lot of local transfer time.',
        },
        {
          mode: 'To Ruoergai and Hongyuan',
          detail:
            'Expect eight or more hours of driving from Chengdu on a long day, or break the journey with a night in the Aba valleys. Roads are paved but mountain passes and weather slow things down.',
        },
        {
          mode: 'Inside Bipenggou',
          detail:
            'Private cars do not drive through the scenic valley; visitors take the sightseeing bus between stops and walk on boardwalks. Check the current last bus time before heading to the upper stops.',
        },
      ],
      note:
        'Drivers are not tour guides. If you want help understanding the local culture or landscapes, a guide can be arranged separately and confirmed before booking.',
    },
    days: {
      lead:
        'Two days covers Bipenggou and Guergou. Add more days for Miyaluo, the northern grasslands or a slower pace.',
      options: [
        {
          label: '2 days',
          title: 'Bipenggou and Guergou hot springs',
          text: 'The classic short break: drive to Guergou, soak in the hot springs and continue to Bipenggou on day two before returning to Chengdu. This is our published Guergou & Bipenggou private tour.',
        },
        {
          label: '3 days',
          title: 'Add Miyaluo or a slower valley day',
          text: 'Spend a day exploring the valleys and villages around Miyaluo in autumn, or return to Bipenggou at a slower pace. Good for photographers.',
        },
        {
          label: '5–6 days',
          title: 'Aba and the northern grasslands',
          text: 'Continue to Ruoergai and Hongyuan for summer grassland scenery, with an overnight on the plateau to break the long drive.',
        },
        {
          label: '1 day',
          title: 'Bipenggou only',
          text: 'A very long day from Chengdu with six to eight hours of driving. Better to stay one night at Guergou and enjoy it properly.',
        },
      ],
    },
    stay: {
      lead:
        'Guergou is the main overnight base for Bipenggou, with hot-spring hotels dotted along the valley. The northern grasslands have simpler guesthouses and small hotels.',
      areas: [
        {
          name: 'Guergou',
          text: 'Hot-spring hotels of varying quality, convenient for Bipenggou the next morning. Ask whether the hot-spring water is natural and whether the pool is included in your room rate.',
        },
        {
          name: 'Bipenggou entrance area',
          text: 'A smaller number of guesthouses close to the scenic area entrance, useful for an early start. Dining options are limited; most guests eat at their hotel.',
        },
        {
          name: 'Li County / Miyaluo',
          text: 'More local restaurants and basic hotels, good for an autumn photography trip when Bipenggou and Guergou are busy.',
        },
        {
          name: 'Ruoergai and Hongyuan',
          text: 'Small hotels and Tibetan guesthouses, basic by city standards. Nights are cold even in summer; confirm heating and hot water.',
        },
      ],
      note:
        'Weekends during autumn colour season are the busiest time. Book hot-spring hotels well ahead and check heating for winter visits.',
    },
    eat: {
      lead:
        'Aba’s food combines Sichuan cooking with Tibetan and Qiang highland dishes: yak meat, potatoes, mushrooms and butter tea are common.',
      dishes: [
        {
          name: 'Yak beef hotpot and stews',
          text: 'Rich and warming, often with potatoes, radish or mushrooms. A good choice after a cold day in Bipenggou.',
        },
        {
          name: 'Wild mushrooms',
          text: 'Autumn mushrooms are a local specialty, served stir-fried with meat, eggs or vegetables. Ask what is fresh.',
        },
        {
          name: 'Tibetan and Qiang home dishes',
          text: 'Butter tea, tsampa, cured pork, mountain vegetables and corn-based staples appear on village and guesthouse tables.',
        },
        {
          name: 'Sichuan staples',
          text: 'Noodle soups, fried rice and simple stir-fries are available at the hotels and small restaurants around Guergou and Li County.',
        },
      ],
      note:
        'Food options at high grassland guesthouses are limited; bring snacks for long drives. Tell your host about dietary needs in advance.',
    },
    tips: {
      lead:
        'Aba is easier to reach than the far west, but altitude and weather still deserve attention.',
      items: [
        {
          title: 'Take the first day slowly',
          text: 'Bipenggou’s upper stops are above 3,500 metres and Guergou is already high. Move slowly, hydrate and avoid long hot soaks or alcohol if you feel light-headed.',
        },
        {
          title: 'Check what is open',
          text: 'Scenic-area buses, hot-spring hotels and mountain roads can change with season and weather. Confirm before driving a long way.',
        },
        {
          title: 'Pack for cold nights',
          text: 'Even in summer, highland nights are cold. A warm layer, rain jacket, sun protection and sturdy shoes cover most needs.',
        },
        {
          title: 'Respect village life',
          text: 'Do not enter homes or courtyards uninvited, ask before photographing people, and stay on marked paths through farmland.',
        },
        {
          title: 'Carry cash',
          text: 'Mobile payment works in larger hotels, but small village shops, toilets and hot-spring pools may prefer cash.',
        },
      ],
    },
    itineraries: {
      lead:
        'The two-day trip below is our published Guergou & Bipenggou itinerary. The longer shapes are planning suggestions for the rest of Aba.',
      note:
        'The itinerary is a suggested plan; final route and inclusions are confirmed before booking. Tickets, shuttles and meals are separate unless your quote states otherwise.',
      ideas: [
        {
          title: 'Guergou hot springs and Bipenggou',
          duration: '2 days',
          summary:
            'Drive from Chengdu to Guergou, spend the afternoon in the hot springs, then explore Bipenggou’s valley on day two before returning.',
          stops: [
            'Day 1: Chengdu → Guergou, hot springs and overnight',
            'Day 2: Bipenggou Valley → return to Chengdu',
          ],
          bestFor: 'A short highland break with mountain scenery and hot springs',
          routeSlug: 'guergou-hot-springs-bipenggou-private-tour',
        },
        {
          title: 'Bipenggou, Guergou and Miyaluo in autumn',
          duration: '3 days',
          summary:
            'Add a day in the Miyaluo valleys at the peak of the foliage season.',
          stops: [
            'Day 1: Chengdu → Guergou',
            'Day 2: Bipenggou Valley',
            'Day 3: Miyaluo valleys → Chengdu',
          ],
          bestFor: 'Autumn photography trips',
        },
        {
          title: 'Northern grasslands: Ruoergai and Hongyuan',
          duration: '5–6 days',
          summary:
            'A longer loop from Bipenggou and Guergou up to the summer grasslands of Ruoergai and Hongyuan.',
          stops: [
            'Days 1–2: Bipenggou and Guergou',
            'Days 3–4: Ruoergai grassland and wetland',
            'Day 5: Hongyuan and the Yellow River meander',
            'Day 6: Return toward Chengdu',
          ],
          bestFor: 'Travellers with a week and an interest in wide open landscapes',
        },
      ],
    },
    relatedDestinations: [
      {
        slug: 'mount-siguniang',
        note: 'Another accessible highland valley, south of Aba but often combined on a multi-day loop.',
      },
      {
        slug: 'danba',
        note: 'Tibetan villages and watchtowers, a good continuation from the Aba valleys.',
      },
      {
        slug: 'tagong-xinduqiao',
        note: 'Grasslands and monastery country further west in Ganzi.',
      },
      {
        slug: 'chengdu',
        note: 'The starting point for every Aba road trip.',
      },
    ],
    relatedTours: [
      {
        routeSlug: 'guergou-hot-springs-bipenggou-private-tour',
        name: 'Guergou Hot Springs & Bipenggou 2-Day Private Tour',
        note: 'A two-day private trip with an overnight at Guergou’s hot springs and a day in Bipenggou, quoted on request.',
      },
    ],
    alsoRelevant: [
      {
        routeSlug: 'tibetan-nomad',
        name: 'Nomad Between Earth & Sky · 3% Nomad Family',
        note: 'A small-group stay on the Zoige–Hongyuan grasslands with a nomad family; dates and availability are confirmed individually.',
      },
    ],
    notices: [
      'Scenic area access, shuttle buses, hot-spring hotels and mountain roads in Aba can change with weather and season. Check current conditions before travelling.',
      'Ruoergai and Hongyuan are high, remote and a long drive from Chengdu; allow enough days and do not attempt them as a rushed overnight.',
    ],
    faq: [
      {
        q: 'How long does it take to reach Bipenggou from Chengdu?',
        a: 'Roughly three to four hours by road, depending on traffic and conditions. It is much more comfortable as an overnight trip with Guergou than a day return.',
      },
      {
        q: 'Is two days enough for Bipenggou and Guergou?',
        a: 'Yes. Most visitors drive out on day one, stay at Guergou and visit Bipenggou on day two before returning. It is our standard two-day Aba itinerary.',
      },
      {
        q: 'When is the best time to visit Aba?',
        a: 'Autumn (October to early November) for Bipenggou and Miyaluo’s colours, and July to August for the green grasslands of Ruoergai and Hongyuan. Winter is good for hot springs if you accept snow and ice.',
      },
      {
        q: 'Is altitude a concern in Aba?',
        a: 'Yes. Guergou and Bipenggou are high, and upper viewpoints exceed 3,500 metres. Go slowly, hydrate and do not overdo the hot springs or alcohol on your first night.',
      },
      {
        q: 'Can I visit Ruoergai and Hongyuan as a day trip from Chengdu?',
        a: 'No, the drive is too long for a day trip. They are best as part of a five- to six-day itinerary, usually combined with Bipenggou and Guergou or approached from the north.',
      },
      {
        q: 'Are there fixed private tours for the Aba grasslands?',
        a: 'The only published private product in Aba at present is the two-day Guergou & Bipenggou tour. For Ruoergai, Hongyuan or longer Aba routes, contact us with your dates and we will confirm what can be arranged. Our Zoige–Hongyuan nomad experience is a separate small-group trip.',
      },
    ],
    inquiryLabel: 'Ask about an Aba itinerary',
  },

  'ganzi-tibetan-plateau': {
    slug: 'ganzi-tibetan-plateau',
    region: 'western-sichuan',
    regionLabel: 'Discover Western Sichuan',
    regionNumber: '03',
    name: 'Ganzi & Tibetan Plateau Travel Guide',
    shortName: 'Ganzi & Tibetan Plateau',
    metaTitle: 'Ganzi & Tibetan Plateau Guide: Seda, Litang, Yading | Chengdu Journeys',
    metaDescription:
      'A guide to the far west of Sichuan: Seda and Larung Gar access rules, Litang, Daofu, Luhuo and Daocheng Yading, with realistic driving times, altitude and permit notes.',
    keywords: [
      'Ganzi travel guide',
      'Seda Larung Gar access',
      'Litang travel guide',
      'Daocheng Yading travel guide',
      'Sichuan Tibetan plateau',
      'Ganzi road trip',
    ],
    updated: '2027-01-01',
    heroImage: '/images/serta-larung-gar.jpg',
    heroImageAlt: 'Monastery buildings filling a high valley at Larung Gar in Ganzi, western Sichuan',
    subtitle:
      'The high, remote west — monastery valleys, high plateau towns and the three sacred peaks of Daocheng Yading. Go slowly, plan generously and check access before you commit.',
    intro: [
      'Ganzi Tibetan Autonomous Prefecture covers the far west of Sichuan, a vast high plateau of grassland, deep river valleys and mountains that rises toward the Tibet Autonomous Region. It includes Tagong and Xinduqiao in the east, Kangding at the gateway, and the remote west: Seda, Luhuo, Daofu, Litang and Daocheng Yading.',
      'This is the part of Sichuan where travel is most rewarding and most subject to change. Distances are long, towns sit above 3,000 metres, and some sites — particularly Seda / Larung Gar — have rules for foreign visitors that can change. This guide is deliberately careful: it explains what is worth seeing and what needs confirming before you go.',
    ],
    quickFacts: [
      { label: 'Location', value: 'Ganzi Prefecture, far western Sichuan' },
      { label: 'Typical altitude', value: '3,000–4,000 m; passes above 4,500 m' },
      { label: 'From Chengdu', value: '10+ hours to Seda or Litang; multi-day drive' },
      { label: 'Suggested time', value: '7–10 days' },
    ],
    whyVisit: {
      lead:
        'The Ganzi plateau is for travellers who have already had a first taste of the highlands and want the bigger, emptier, more remote version: long drives, high passes, monastery towns and sacred mountains.',
      points: [
        {
          title: 'Monastery culture at scale',
          text: 'Seda and Larung Gar form one of the most striking religious landscapes in the Tibetan world — thousands of small dwellings packed into a high valley. Access is conditional, but the imagery and the culture are extraordinary.',
        },
        {
          title: 'High plateau towns',
          text: 'Litang and Daofu sit on the open plateau, with Tibetan houses, monasteries and a sense of altitude and distance that the eastern edge of Sichuan does not prepare you for.',
        },
        {
          title: 'Daocheng Yading',
          text: 'Three sacred peaks above 5,900 metres, forested valleys, pasture and the turquoise lakes of Milk Lake and Five Colour Lake. It is one of China’s great mountain destinations, and it requires time and acclimatisation.',
        },
        {
          title: 'A road trip in the truest sense',
          text: 'The drive itself is the experience: long valleys, prayer flags on passes, yak herds and weather moving across the plateau.',
        },
      ],
    },
    attractions: {
      lead:
        'The six areas of Western Sichuan are covered by separate guides; this page focuses on the far west. Distances between these places are long, so a typical trip combines two or three of them rather than all.',
      groups: [
        {
          id: 'seda',
          title: 'Seda and Larung Gar',
          items: [
            {
              name: 'Larung Gar Buddhist academy',
              text: 'A vast monastic settlement built into a high valley, with thousands of small timber dwellings surrounding the main halls. It is an active religious institution, not a tourist attraction in the conventional sense, and visitor access is controlled.',
              practical: 'Foreign visitor access is subject to current regulations and can change. Entry is not guaranteed; confirm before making it the reason for your trip.',
            },
            {
              name: 'Seda town',
              text: 'A small highland town above 3,800 metres with basic hotels and restaurants. The altitude and long drive make a slow approach essential.',
            },
          ],
        },
        {
          id: 'litang',
          title: 'Litang and the central plateau',
          items: [
            {
              name: 'Litang town',
              text: 'A high, windswept town on the G318 at around 4,000 metres, with a long history as a trading and monastic centre. The surrounding grassland and distant snow peaks give it a distinctly different feel from Kangding.',
              practical: 'Sleep low if you can: a night at 4,000 metres is demanding. Keep activity light on arrival.',
            },
            {
              name: 'Litang Monastery',
              text: 'A large and important Gelug monastery in the town, with an active community of monks. Visitors should follow monastery rules on dress and photography.',
            },
          ],
        },
        {
          id: 'daocheng-yading',
          title: 'Daocheng Yading',
          items: [
            {
              name: 'The three sacred mountains',
              text: 'Xiannairi, Yangmaiyong and Xiaruoduoji rise above 5,900 metres and are central to the reserve’s identity. Their names, stories and scenery are inseparable from Tibetan Buddhist tradition.',
            },
            {
              name: 'Lakes and valleys',
              text: 'From the entrance, buses and boardwalks reach the main valley; higher trails lead to Milk Lake and Five Colour Lake. Walking at 4,000 metres is demanding, and the best viewpoints require a full day and good weather.',
              practical: 'The reserve may use timed-entry reservations and visitor limits at peak times. Check current arrangements and altitude advice before planning.',
            },
            {
              name: 'Daocheng town',
              text: 'The nearest town, around 3,700 metres, with hotels and services. Allow at least two nights so you can acclimatise and have a buffer for weather.',
            },
          ],
        },
        {
          id: 'daofu-luhuo',
          title: 'Daofu, Luhuo and the eastern plateau',
          items: [
            {
              name: 'Tibetan houses and monasteries',
              text: 'The route east of Seda passes through Daofu and Luhuo, with distinctive Tibetan architecture, small monasteries and farmland in high valleys. It is quieter than the main tourist routes.',
            },
            {
              name: 'A realistic route',
              text: 'These towns can be a stop on the long drive between Kangding and Seda, breaking up a demanding journey.',
            },
          ],
        },
      ],
    },
    bestTime: {
      lead:
        'The far west has a short summer and autumn season. Winter is very cold at these altitudes, and some roads and sites are affected by snow.',
      seasons: [
        {
          label: 'May–Jun',
          title: 'Late spring',
          text: 'Snow still closes some trails, but roads generally open up. Grassland begins to green and days are longer; nights remain below freezing in places.',
        },
        {
          label: 'Jul–Aug',
          title: 'Summer',
          text: 'The main travel season: green grassland, open roads and the best conditions for Yading. It is also the rainiest period, with cloud on peaks and occasional road disruption.',
        },
        {
          label: 'Sep–Oct',
          title: 'Autumn',
          text: 'The best all-round window: clear skies, golden colours and stable roads. October is busy, especially around National Day, and Yading may limit visitor numbers.',
        },
        {
          label: 'Nov–Apr',
          title: 'Winter and early spring',
          text: 'Very cold, quiet and unpredictable. High passes can close, some guesthouses shut and Yading trails may be icy. Only for experienced winter travellers with flexible plans.',
        },
      ],
      note:
        'Because this region is so high and remote, always hold a spare day for weather or road delays. Do not book a tight onward flight straight after a return from the far west.',
    },
    gettingThere: {
      lead:
        'The far west is reached by long overland drives from Chengdu. There is no quick way to do it — and that is part of the point. Plan for multi-day travel with overnight stops.',
      options: [
        {
          mode: 'Private car or private tour',
          detail:
            'The most practical way to cover long distances and remote valleys. A private car lets you stop at altitude, adjust the schedule and avoid relying on infrequent buses. Our Seda route is inquiry-only and our longer routes can be shaped around Ganzi.',
        },
        {
          mode: 'Bus',
          detail:
            'Long-distance buses connect Chengdu with Kangding, Daocheng and other western towns, but journeys are long, schedules limited and local sightseeing often needs additional transport.',
        },
        {
          mode: 'Flying to Daocheng Yading Airport',
          detail:
            'Daocheng Yading Airport is one of the highest in the world. Flying in saves driving time but puts you at 4,400 metres almost immediately, which is hard on acclimatisation. Most travellers with time prefer to drive in stages.',
        },
        {
          mode: 'Time needed',
          detail:
            'Seda is roughly 10–12 hours from Chengdu by road, usually split over two days. Litang and Daocheng/Yading are similar or longer. A round trip covering Seda and Yading needs at least eight to ten days.',
        },
      ],
      note:
        'This page does not promise access to any specific site. Seda / Larung Gar, Yading reservations and other local rules should be confirmed before you set out.',
    },
    days: {
      lead:
        'The far west needs a generous itinerary. Fewer places with more time in each works better than a long list of stops.',
      options: [
        {
          label: '7–8 days',
          title: 'Seda or Yading, not both',
          text: 'A focused trip to one area — either Seda/Larung Gar (if access is confirmed) or Daocheng Yading — with a slow approach and acclimatisation days.',
        },
        {
          label: '9–11 days',
          title: 'The western plateau loop',
          text: 'Combine Seda, Daofu/Luhuo, Litang and Daocheng Yading with time in Tagong and Xinduqiao on the way in or out. This is a serious road trip with long driving days.',
        },
        {
          label: '10–14 days',
          title: 'Add Yading walking days',
          text: 'Spend two full days in Yading for the valley and the higher lakes, with rest days around Daocheng to manage altitude.',
        },
        {
          label: '5 days or fewer',
          title: 'Not enough for the far west',
          text: 'Stay east and visit Siguniang, Danba or Tagong instead. Rushing to Seda or Yading in five days means almost all your time is spent in a vehicle.',
        },
      ],
    },
    stay: {
      lead:
        'Accommodation gets simpler and colder as you go west. Towns above 3,700 metres are demanding nights; warming, hydration and rest matter more than hotel style.',
      areas: [
        {
          name: 'Kangding or Xinduqiao (approach)',
          text: 'Lower and better served, these make sensible stops on the way into the far west. Xinduqiao is around 3,300–3,500 metres and has guesthouses for the night before continuing.',
        },
        {
          name: 'Seda town',
          text: 'Basic hotels and guesthouses at around 3,800 metres. Heating and hot water can be unreliable; check before booking and do not overexert yourself.',
        },
        {
          name: 'Litang',
          text: 'Hotels and guesthouses at around 4,000 metres. The altitude is the main challenge; choose a room with heating and take it easy on arrival.',
        },
        {
          name: 'Daocheng / Yading',
          text: 'Guesthouses near the Yading entrance and hotels in Daocheng town. Staying near the entrance helps with early starts, but acclimatisation is better if you spend the first night lower.',
        },
      ],
      note:
        'Some guesthouses are seasonal and close in winter. Confirm heating, hot water and oxygen availability if needed, and allow for power cuts or weak mobile signal.',
    },
    eat: {
      lead:
        'This is Tibetan plateau cooking: yak meat, dairy, barley and noodles, with Sichuan dishes in the towns. Vegetables and fruit are limited by altitude and distance.',
      dishes: [
        {
          name: 'Yak beef and yoghurt',
          text: 'Yak appears in stews, hotpot and dried snacks; yak yoghurt is thick and tangy. Both are staples of the plateau diet.',
        },
        {
          name: 'Tsampa and butter tea',
          text: 'Roasted barley flour mixed with butter tea is the traditional staple and a warming option in cold highland towns.',
        },
        {
          name: 'Tibetan noodles and dumplings',
          text: 'Noodle soups, steamed dumplings and stewed dishes are the most common restaurant meals along the route.',
        },
        {
          name: 'Sichuan food in towns',
          text: 'In Kangding, Litang and Daocheng you will find Sichuan restaurants alongside Tibetan ones — useful if you want vegetables, rice or milder dishes.',
        },
      ],
      note:
        'At high altitude, eat lightly on arrival and drink plenty of water. Vegetarian options become scarce in small towns, so bring snacks if needed.',
    },
    tips: {
      lead:
        'This is the most demanding region in Sichuan for altitude, distance and access rules. Prepare more carefully than for Siguniang or Tagong.',
      items: [
        {
          title: 'Confirm access before you commit',
          text: 'Seda / Larung Gar, Yading reservations and other sites can have restrictions or sudden changes. Do not build a trip around a place until its current status is confirmed.',
        },
        {
          title: 'Ascend in stages',
          text: 'Spend a night at a lower altitude (Kangding, Xinduqiao or Daocheng) before sleeping above 3,700 metres. Avoid alcohol and strenuous activity for the first 24 hours at each new high.',
        },
        {
          title: 'Know the signs of altitude sickness',
          text: 'Headache, nausea, dizziness and poor sleep are common; breathlessness at rest or confusion are warning signs that need descent and medical help. Read our altitude guide before travelling.',
        },
        {
          title: 'Build buffer days',
          text: 'Road closures, snow, landslides and permit checks can add delays. Never schedule a long drive on the same day as an international flight.',
        },
        {
          title: 'Carry cash and supplies',
          text: 'ATMs and mobile payment are sparse in small western towns. Bring enough cash, a power bank, snacks, medicine and warm clothing.',
        },
        {
          title: 'Respect religious sites and local people',
          text: 'Monasteries at Seda, Litang and across the plateau have rules about dress, photography and behaviour. Follow them strictly; when in doubt, ask before acting.',
        },
      ],
    },
    itineraries: {
      lead:
        'A trip to the far west is a long overland journey. These shapes are realistic starting points — the eight- to ten-day versions need a private vehicle and a carefully paced route.',
      note:
        'Seda / Larung Gar access is inquiry-only and cannot be guaranteed. Yading reservations and other local conditions must be checked before a route is confirmed.',
      ideas: [
        {
          title: 'Seda inquiry route',
          duration: '4–5 days',
          summary:
            'A focused attempt to visit Seda and Larung Gar, with a slow approach via Xinduqiao and Tagong. Access and routing depend on current regulations.',
          stops: [
            'Day 1: Chengdu → Kangding or Xinduqiao',
            'Day 2: Xinduqiao → Tagong → Daofu/Luhuo',
            'Day 3: Luhuo → Seda',
            'Day 4: Seda / Larung Gar, subject to access',
            'Day 5+: Return toward Chengdu with stops',
          ],
          bestFor: 'Travellers specifically interested in Seda and able to be flexible',
          routeSlug: 'seda-larung-gar-private-tour',
        },
        {
          title: 'Daocheng Yading mountain trip',
          duration: '7–8 days',
          summary:
            'A slower trip to Yading with visits to Tagong, Xinduqiao and Litang along the way, two nights near Daocheng and a full day on the reserve trails.',
          stops: [
            'Days 1–2: Chengdu → Xinduqiao → Tagong',
            'Days 3–4: Tagong → Litang → Daocheng',
            'Days 5–6: Daocheng Yading reserve',
            'Days 7–8: Return toward Chengdu',
          ],
          bestFor: 'Travellers with two weeks who can prioritise one deep destination',
        },
        {
          title: 'The full Ganzi plateau loop',
          duration: '10–12 days',
          summary:
            'A comprehensive journey linking Siguniang, Danba, Tagong, Xinduqiao, Litang and Daocheng Yading, subject to conditions and access rules.',
          stops: [
            'Siguniang and Danba',
            'Tagong and Xinduqiao',
            'Litang and Daofu',
            'Daocheng Yading',
            'Return to Chengdu over several days',
          ],
          bestFor: 'Experienced road-trippers with time',
          routeSlug: 'longer-western-sichuan-private-tour',
        },
      ],
    },
    relatedDestinations: [
      {
        slug: 'tagong-xinduqiao',
        note: 'The gateway and acclimatisation zone on the way into the far west.',
      },
      {
        slug: 'kangding-gongga',
        note: 'The eastern approach, with Kangding as the first highland town.',
      },
      {
        slug: 'mount-siguniang',
        note: 'A gentler first taste of highland Sichuan, often combined with Ganzi on a long loop.',
      },
      {
        slug: 'danba',
        note: 'Tibetan villages and watchtowers on the north-western edge of the route.',
      },
    ],
    relatedTours: [
      {
        routeSlug: 'seda-larung-gar-private-tour',
        name: 'Seda / Larung Gar Private Tour',
        note: 'Inquiry-only private route to Seda and Larung Gar. Foreign visitor access is subject to current regulations and cannot be guaranteed.',
      },
      {
        routeSlug: 'longer-western-sichuan-private-tour',
        name: 'Longer Western Sichuan Routes',
        note: 'Four-plus-day private routes that can be shaped around Siguniang, Danba, Tagong and onward highland legs.',
      },
    ],
    notices: [
      'Access for foreign visitors to Seda / Larung Gar is subject to current regulations and cannot be guaranteed. Confirm before planning a trip around it.',
      'Travel conditions, road access, reserve reservation systems and opening rules across Ganzi can change. Yading, Litang and high passes require current checks and generous time buffers.',
      'This region is mostly above 3,000 metres, with towns at 3,700–4,000 metres and passes higher. Do not attempt it without a gradual ascent and flexible days.',
    ],
    faq: [
      {
        q: 'Can foreigners visit Seda / Larung Gar?',
        a: 'Access is subject to current regulations and can change. It is not guaranteed, and we list the Seda / Larung Gar Private Tour as inquiry-only for that reason. Confirm the current situation before building a trip around it.',
      },
      {
        q: 'How long does it take to reach Ganzi’s far west from Chengdu?',
        a: 'Seda is roughly 10–12 hours of driving from Chengdu, usually split over two days. Daocheng Yading and Litang are similar or longer. A realistic round trip needs at least eight to ten days if you want to see more than one area.',
      },
      {
        q: 'Is Daocheng Yading worth the long journey?',
        a: 'If you have the time and are comfortable at altitude, yes — the three sacred peaks and high lakes are a genuinely extraordinary landscape. If you have less than a week, Siguniang, Danba or Tagong give a strong highland experience with much less driving.',
      },
      {
        q: 'Do I need a permit for Litang or Daocheng Yading?',
        a: 'These areas are in Ganzi Prefecture, Sichuan, and foreign visitors normally travel there on their passport without a Tibet Travel Permit. The Tibet Autonomous Region has separate permit rules. Yading may have its own reservation or visitor-limit system; check current policies before travelling.',
      },
      {
        q: 'What is the biggest risk on a Ganzi plateau trip?',
        a: 'Altitude and distance. Towns sit at 3,700–4,000 metres and driving days are long. Ascend gradually, take rest days, watch for altitude sickness and leave buffer days for weather or road delays.',
      },
      {
        q: 'Is there a fixed private tour to Daocheng Yading?',
        a: 'We do not currently publish a fixed Daocheng Yading private tour. Our related products are the inquiry-only Seda / Larung Gar route and longer custom Western Sichuan routes. Contact us with your dates and we will tell you honestly what can be arranged.',
      },
    ],
    inquiryLabel: 'Ask about a Ganzi plateau trip',
  },
};
