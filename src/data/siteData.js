import logo from '../components/LOGO Laminor Uz  Jpg (2).jpg'
import heroInterior from '../components/Mesa de trabajo 3.jpg'
import aboutInterior from '../components/Mesa de trabajo 2.jpg'
import classicOne from '../components/1/1.jpg'
import classicTwo from '../components/2/2.jpg'
import classicThree from '../components/3/3.png'
import classicFour from '../components/4/4.jpg'
import comfortOne from '../components/5/5.jpg'
import comfortTwo from '../components/6/6.jpg'
import comfortThree from '../components/7/15.jpg'
import comfortFour from '../components/8/8.jpg'
import comfortFive from '../components/9/9.jpg'
import grandOne from '../components/10/10.jpg'
import grandTwo from '../components/11/11.jpg'
import grandThree from '../components/12/12.jpg'
import grandFour from '../components/13/16.jpg'
import grandFive from '../components/14/14.jpg'

export const brandAssets = {
  logo,
  heroInterior,
  aboutInterior,
}

export const primaryNavItems = [
  { to: '/', label: 'Bosh sahifa' },
  { to: '/catalog', label: 'Katalog' },
  { to: '/favorites', label: 'Saqlanganlar' },
  { to: '/about', label: 'Biz haqimizda' },
  { to: '/laminat-haqida', label: 'Laminat Haqida' },
  { to: '/laminat-texnologiyalari', label: 'Texnologiyalar' },
  { to: '/contact', label: 'Aloqa' },
]

export const mobileNavItems = [...primaryNavItems, { to: '/dashboard', label: 'Dashboard' }]

export const whyUs = [
  {
    icon: '01',
    title: '13+ yillik tajriba',
    description: 'Bozorda shakllangan tajriba va mijozlar ishonchi asosida premium pol qoplamalarini taqdim etamiz.',
  },
  {
    icon: '02',
    title: 'Xalqaro standart',
    description: "Mahsulotlar qat'iy nazoratdan o'tadi va AC5 / 33 klass kabi mustahkamlik ko'rsatkichlariga ega.",
  },
  {
    icon: '03',
    title: 'Namlikka chidamli himoya',
    description: 'Heat-resistant va waterproof super wax texnologiyalari kundalik foydalanishda barqarorlik beradi.',
  },
  {
    icon: '04',
    title: 'Premium estetika',
    description: "EIR sinhron surface va U-Groove yechimlari real yog'och hissini va hashamatli ko'rinishni yaratadi.",
  },
]

export const products = [
  {
    id: 1,
    category: 'Classic',
    name: 'Natural Oak 161',
    dims: '1220×240×8 mm',
    thickness: '8 mm',
    price: 118000,
    image: classicOne,
    density: 'HDF / 860 kg/m3',
    rating: 'AC5 / 33 klass',
    summary: "Yengil va universal interyerlar uchun toza chiziqli, tabiiy ko'rinishdagi yechim.",
    tags: ['Waterproof', 'Heat-resistant'],
    colors: ['#d8c3a7', '#b99e7f'],
    stock: 26,
    badge: 'new',
  },
  {
    id: 2,
    category: 'Classic',
    name: 'Soft Beige 165',
    dims: '1220×240×8 mm',
    thickness: '8 mm',
    price: 121000,
    image: classicTwo,
    images: [classicTwo, classicThree, classicFour],
    density: 'HDF / 860 kg/m3',
    rating: 'AC5 / 33 klass',
    summary: 'Bej ohangli premium tekstura, kvartira va showroomlar uchun juda mos.',
    tags: ['EIR Surface', 'U-Groove'],
    colors: ['#cab090', '#ede1cf'],
    stock: 14,
    badge: 'hot',
  },
  {
    id: 3,
    category: 'Classic',
    name: 'Modern Grain 163',
    dims: '1220×240×8 mm',
    thickness: '8 mm',
    price: 124000,
    image: classicThree,
    density: 'HDF / 860 kg/m3',
    rating: 'AC5 / 33 klass',
    summary: "Klassik yog'och fakturasini zamonaviy ko'rinish bilan birlashtirgan model.",
    tags: ['Waterproof', 'Durable'],
    colors: ['#8d7252', '#b09272'],
    stock: 18,
    badge: 'eco',
  },
  {
    id: 4,
    category: 'Classic',
    name: 'Light Harmony 1610',
    dims: '1220×240×8 mm',
    thickness: '8 mm',
    price: 119000,
    image: classicFour,
    density: 'HDF / 860 kg/m3',
    rating: 'AC5 / 33 klass',
    summary: "Yorug' interyerlar uchun nafis, tinch va sotuvda oson tavsiya qilinadigan rang.",
    tags: ['Wax Coating', 'Easy Care'],
    colors: ['#b79a80', '#dbc3b0'],
    stock: 31,
    badge: 'sale',
  },
  {
    id: 5,
    category: 'Comfort',
    name: 'Warm Cedar 063',
    dims: '1220×240×10 mm',
    thickness: '10 mm',
    price: 143000,
    image: comfortOne,
    density: 'HDF / 860 kg/m3',
    rating: 'AC5 / 33 klass',
    summary: "Qalinroq struktura va issiq rang bilan uy interyeriga boyroq hissiyot beradi.",
    tags: ['Heat-resistant', 'Waterproof'],
    colors: ['#7d5e43', '#aa8665'],
    stock: 22,
    badge: 'new',
  },
  {
    id: 6,
    category: 'Comfort',
    name: 'Nordic Sand 062',
    dims: '1220×240×10 mm',
    thickness: '10 mm',
    price: 145000,
    image: comfortTwo,
    images: [comfortTwo, comfortThree, comfortFour, comfortFive, comfortOne],
    density: 'HDF / 860 kg/m3',
    rating: 'AC5 / 33 klass',
    summary: "Minimalist va premium ko'rinish uchun skandinav uslubidagi rang balansi.",
    tags: ['EIR Surface', 'Premium Touch'],
    colors: ['#99816d', '#cfb79f'],
    stock: 19,
    badge: 'eco',
  },
  {
    id: 7,
    category: 'Comfort',
    name: 'French Chevron 1262',
    dims: '1220×240×10 mm',
    thickness: '10 mm',
    price: 151000,
    image: comfortThree,
    density: 'HDF / 860 kg/m3',
    rating: 'AC5 / 33 klass',
    summary: "Naqshli premium joylar va dizayn loyihalari uchun kuchli vizual aksent.",
    tags: ['Designer', 'U-Groove'],
    colors: ['#8f6f54', '#c9b095'],
    stock: 11,
    badge: 'hot',
  },
  {
    id: 8,
    category: 'Comfort',
    name: 'Woodline 060',
    dims: '1220×240×10 mm',
    thickness: '10 mm',
    price: 148000,
    image: comfortFour,
    density: 'HDF / 860 kg/m3',
    rating: 'AC5 / 33 klass',
    summary: "Sotuv uchun ishonchli, ko'p interyer bilan mos tushadigan tijoriy model.",
    tags: ['Waterproof', 'Heat-resistant'],
    colors: ['#7a6558', '#bba89a'],
    stock: 27,
    badge: 'sale',
  },
  {
    id: 9,
    category: 'Comfort',
    name: 'Graph Oak 164',
    dims: '1220×240×10 mm',
    thickness: '10 mm',
    price: 149000,
    image: comfortFive,
    density: 'HDF / 860 kg/m3',
    rating: 'AC5 / 33 klass',
    summary: "To'qroq va boy fakturali yechim, premium kabinet va ofislar uchun mos.",
    tags: ['Sync Surface', 'Luxury'],
    colors: ['#927865', '#d7c0ad'],
    stock: 17,
    badge: 'new',
  },
  {
    id: 10,
    category: 'Grand',
    name: 'Prime Line 285',
    dims: '1220×400×12 mm',
    thickness: '12 mm',
    price: 168000,
    image: grandOne,
    density: 'Green Core / 860 kg/m3',
    rating: 'AC5 / 33 klass',
    summary: 'Keng format va green core bilan flagship segment uchun maxsus yechim.',
    tags: ['Green Core', 'Waterproof'],
    colors: ['#92734f', '#c4a179'],
    stock: 20,
    badge: 'eco',
  },
  {
    id: 11,
    category: 'Grand',
    name: 'Urban Oak 2811',
    dims: '1220×400×12 mm',
    thickness: '12 mm',
    price: 171000,
    image: grandTwo,
    images: [grandTwo, grandThree, grandFour, grandFive],
    density: 'Green Core / 860 kg/m3',
    rating: 'AC5 / 33 klass',
    summary: "Keng xonalarda kuchli premium effekt beradigan urban uslubidagi kolleksiya.",
    tags: ['Wide Format', 'EIR Surface'],
    colors: ['#7f6653', '#b89f8b'],
    stock: 13,
    badge: 'hot',
  },
  {
    id: 12,
    category: 'Grand',
    name: 'Grand Beige 281',
    dims: '1220×400×12 mm',
    thickness: '12 mm',
    price: 172000,
    image: grandThree,
    density: 'Green Core / 860 kg/m3',
    rating: 'AC5 / 33 klass',
    summary: "Yirik formatdagi yorug' premium model, mehmonxona va villa loyihalari uchun ideal.",
    tags: ['Heat-resistant', 'Luxury'],
    colors: ['#b39475', '#d7b89a'],
    stock: 12,
    badge: 'sale',
  },
  {
    id: 13,
    category: 'Grand',
    name: 'Chevron Luxe 1268',
    dims: '1220×240×12 mm',
    thickness: '12 mm',
    price: 175000,
    image: grandFour,
    density: 'Green Core / 860 kg/m3',
    rating: 'AC5 / 33 klass',
    summary: "Naqshli yuqori segment modeli, hashamatli interyerlar uchun o'tkir ko'rinish beradi.",
    tags: ['French Pattern', 'Premium'],
    colors: ['#8b6c4e', '#cab093'],
    stock: 9,
    badge: 'new',
  },
  {
    id: 14,
    category: 'Grand',
    name: 'Heritage 2810',
    dims: '1220×400×12 mm',
    thickness: '12 mm',
    price: 176000,
    image: grandFive,
    density: 'Green Core / 860 kg/m3',
    rating: 'AC5 / 33 klass',
    summary: "Eng kuchli va premium taqdimot uchun mo'ljallangan flagship kolleksiya.",
    tags: ['Green Core', 'Flagship'],
    colors: ['#6c553e', '#a78968'],
    stock: 16,
    badge: 'eco',
  },
]

export const team = [
  {
    initials: 'AK',
    name: 'Akbar Karimov',
    role: 'Bosh direktor',
    description: "13 yillik tajriba bilan kompaniyani rivojlantiradi. Ustuvor yo'nalish: sifat va mijoz mamnuniyati.",
    tone: 'bg-[var(--color-blue)]',
  },
  {
    initials: 'MU',
    name: 'Malika Umarova',
    role: "Savdo bo'limi boshlig'i",
    description: "Mijozlar bilan ishlash, hamkorlik va savdo strategiyasini boshqaradi. Har bir loyiha uchun alohida yondashuv beradi.",
    tone: 'bg-[var(--color-orange)]',
  },
  {
    initials: 'SR',
    name: 'Sardor Raximov',
    role: 'Texnik mutaxassis',
    description: "Mahsulot sifati nazorati, HDF texnologiyasi va texnik tavsiyalar bo'yicha jamoaning asosiy eksperti.",
    tone: 'bg-[var(--color-green)]',
  },
]

export const badgeMap = {
  hot: 'badge-hot',
  new: 'badge-new',
  sale: 'badge-sale',
  eco: 'badge-eco',
}

export const badgeLabel = {
  hot: 'Hit',
  new: 'New',
  sale: 'Sale',
  eco: 'Eco',
}

export const defaultFilters = {
  categories: ['Classic', 'Comfort', 'Grand'],
  thicknesses: ['8 mm', '10 mm', '12 mm'],
  tags: [],
}

export const sortOptions = [
  { value: 'popular', label: 'Ommabop' },
  { value: 'cheap', label: 'Arzonroq' },
  { value: 'premium', label: 'Qimmatroq' },
  { value: 'stock', label: "Omborda ko'p" },
]

export const contactGoals = [
  { value: "Mahsulot haqida so'rov", label: "Mahsulot haqida so'rov" },
  { value: "Narx haqida ma'lumot", label: "Narx haqida ma'lumot" },
  { value: 'Yetkazib berish', label: 'Yetkazib berish' },
  { value: "Buyurtma berish", label: "Buyurtma berish" },
  { value: 'Hamkorlik', label: 'Hamkorlik' },
  { value: 'Boshqa', label: 'Boshqa' },
]

export const formatPrice = (price) => `${price.toLocaleString('ru-RU')} so'm`

export const aboutLaminate = {
  uz: {
    title: 'Laminat nima?',
    description: 'Laminat - bu shaxmatni zamonaviy va amaliy pol qoplamasidir. U g\'ov xonalarda, ofislarda va savdo markazlarida keng foydalaniladihi polga almashtiriladi.',
    sections: [
      {
        title: 'Laminatning tuzilishi',
        content: 'Laminat bir nechta qatlamlardan iborat: asosiy HDF plita, dekorativ qog\'oz va yuqori qatlamda shufffuzi olmashni namoy qiladi. Yuqori "`qat`" overlay flenka korinishi va mustahkamligini beradi.'
      },
      {
        title: 'Afzalliklari',
        content: [
          '✓ Yuqori mustahkamlik - har kuni foydalanishga bardosh beradi',
          '✓ Oson qoralash - xona tozalash uchun sodda',
          '✓ Estetik ko\'rinish - haqiqiy yog\'och kabi ko\'rinadi',
          '✓ Arzon narx - tabiiy yog\'ochdan kamroq',
          '✓ Oson o\'rnatish - maxsus kichik blokirovka sistemalari',
          '✓ Uzun muddatli barqarorlik - 10-15 yil va undan ko\'p'
        ]
      },
      {
        title: 'Foydalanish joylari',
        content: [
          '• Yashash xonalari',
          '• Oshxonalar',
          '• Ofislar',
          '• Do\'konlar',
          '• Kafelar va restoranlar',
          '• Mehmonxonalar'
        ]
      }
    ]
  },
  ru: {
    title: 'Что такое ламинат?',
    description: 'Ламинат - это современное и практичное напольное покрытие, которое широко используется в жилых помещениях, офисах и торговых центрах как доступная альтернатива натуральному дереву.',
    sections: [
      {
        title: 'Структура ламината',
        content: 'Ламинат состоит из нескольких слоев: основная плита HDF, декоративная бумага с рисунком и верхний защитный слой overlay. Верхний слой обеспечивает внешний вид и прочность покрытия.'
      },
      {
        title: 'Преимущества',
        content: [
          '✓ Высокая прочность - выдерживает ежедневные нагрузки',
          '✓ Легкость в уходе - простая уборка помещения',
          '✓ Эстетичный внешний вид - выглядит как натуральное дерево',
          '✓ Доступная цена - дешевле натурального дерева',
          '✓ Легкая установка - специальные замковые системы',
          '✓ Долговечность - служит 10-15 лет и более'
        ]
      },
      {
        title: 'Места применения',
        content: [
          '• Жилые комнаты',
          '• Кухни',
          '• Офисы',
          '• Магазины',
          '• Кафе и рестораны',
          '• Гостиницы'
        ]
      }
    ]
  }
}

export const laminateTechnologies = [
  {
    id: 'green-core',
    titleUz: 'Green Core Texnologiyasi',
    titleRu: 'Технология Green Core',
    descriptionUz: 'Влагостойкая HDF-плита намликка чидамли ва узун muddatli barqarorlik',
    descriptionRu: 'Влагостойкая HDF-плита. Снижает риск разбухания пола, защищает замковую систему',
    benefits: [
      {
        titleUz: 'Повышенная влагостойкость',
        titleRu: 'Повышенная влагостойкость',
        descriptionUz: 'Махсус қўшимча модда бўлган HDF-плита намдан сустроқ сўрилади',
        descriptionRu: 'Благодаря специальным добавкам HDF-плита медленнее впитывает влагу'
      },
      {
        titleUz: 'Шаклини сақлаш',
        titleRu: 'Сохраняет свою форму',
        descriptionUz: 'Намда ўзгариши вақтида деформация хатари анча паст',
        descriptionRu: 'Вероятность деформации при изменении уровня влажности значительно ниже'
      },
      {
        titleUz: 'Барқарор қулфли система',
        titleRu: 'Более долговечная замковая система',
        descriptionUz: 'Намнинг таъсири камайгани сабабли қулф уйғунлиги хатари камайади',
        descriptionRu: 'За счёт уменьшенного воздействия влаги снижается риск расшатывания замков'
      }
    ]
  },
  {
    id: 'overlay',
    titleUz: 'Overlay (Оверлей) Плеңкасы',
    titleRu: 'Плёнка Overlay (Оверлей)',
    descriptionUz: 'Юқори ќўводи ўзаро таъсир кўрсатувчи ҳимояланадиган қватлар',
    descriptionRu: 'Самый верхний, прозрачный защитный слой ламината',
    benefits: [
      {
        titleUz: 'Ишлаш ҳимояси',
        titleRu: 'Защита от износа',
        descriptionUz: 'Карам ва қириллиғидан ҳимояланиш',
        descriptionRu: 'Ударопрочность и устойчивость к истиранию'
      }
    ],
    acClasses: [
      {
        class: 'AC3',
        designation: '31 класс',
        wearResistance: '< 2000 / обр.',
        apartmentLife: '3-5 лет',
        officeLife: '1-2 лет'
      },
      {
        class: 'AC4',
        designation: '32 класс',
        wearResistance: '< 4000 / обр.',
        apartmentLife: '7-10 лет',
        officeLife: '5-7 лет'
      },
      {
        class: 'AC5',
        designation: '33 класс',
        wearResistance: '< 6500 / обр.',
        apartmentLife: '10-15 лет',
        officeLife: '7-10 лет'
      }
    ]
  },
  {
    id: 'eir-surface',
    titleUz: 'EIR Surface (Embossed In Register)',
    titleRu: 'EIR Surface (Embossed In Register)',
    descriptionUz: 'Юзадаги рельеф таъмирлашдан ўтувчи шаклдаги ёғоч тавсифи',
    descriptionRu: 'Современная технология производства ламината с точным совпадением рельефа и рисунка',
    benefits: [
      {
        titleUz: 'Ҳақиқий ёғочни кўриниши',
        titleRu: 'Максимально реалистичный внешний вид натурального дерева',
        descriptionUz: 'Толалар, сучкилар ва текстура аёра кўринишида ҳам туйилади',
        descriptionRu: 'Волокна, сучки и текстура видны и ощущаются при прикосновении'
      },
      {
        titleUz: 'Премиум кўриниш',
        titleRu: 'Премиальный внешний вид',
        descriptionUz: 'Оддий ламинатга нисбатан анча қимматли ва табиий кўринади',
        descriptionRu: 'По сравнению с обычным ламинатом выглядит значительно более дорого'
      },
      {
        titleUz: 'Тактил таъсир',
        titleRu: 'Тактильный эффект',
        descriptionUz: 'Пол орасида юрганда чинакий ёғоч пол туйғусини вояга етади',
        descriptionRu: 'При ходьбе создаётся ощущение настоящего деревянного покрытия'
      },
      {
        titleUz: 'Чинорчи қириллик камариш',
        titleRu: 'Меньшая заметность мелких царапин',
        descriptionUz: 'Рельефли юза сабабли жарохатлар сотиқ пиллари кам кўринади',
        descriptionRu: 'Мелкие повреждения менее заметны благодаря рельефной поверхности'
      }
    ]
  },
  {
    id: 'uniclic',
    titleUz: 'Uniclic Замковая Система',
    titleRu: 'Uniclic Замковая система',
    descriptionUz: 'Бельгиялик Unilin ширкати томонидан ишлаб чиқилган ишончли қулфли система',
    descriptionRu: 'Запатентованная замковая система бельгийской компании Unilin',
    benefits: [
      {
        titleUz: 'Тез ҳамда мустаҳкам уйғуни',
        titleRu: 'Быстрое и прочное соединение',
        descriptionUz: 'Панеллари бир щелчком жамбас қилиш мумкин бўлади, чўлини керак емас',
        descriptionRu: 'Панели соединяются одним щелчком без использования клея'
      },
      {
        titleUz: 'Намликка чидамлы уйғунликлар',
        titleRu: 'Влагостойкость стыков',
        descriptionUz: 'Қўллаш жойлари намдан ҳимояланади',
        descriptionRu: 'Стыки обеспечивают влагостойкость'
      },
      {
        titleUz: 'Ўз қўллари билан қўллаш мумкин',
        titleRu: 'Укладка своими руками',
        descriptionUz: 'Махсус кўригилардан фойдаланиб дастабандча қўллаш мумкин',
        descriptionRu: 'Возможность укладки без специалистов'
      }
    ]
  },
  {
    id: 'hdf-density',
    titleUz: 'ХДФ (HDF) Плотность',
    titleRu: 'ХДФ (HDF, High Density Fiberboard)',
    descriptionUz: 'Ламинат плотлиги - бу HDF плитасининг физик хусусияти (кг/м³)',
    descriptionRu: 'Плотность ламината - физическая характеристика плиты-основы (кг/м³)',
    densityRanges: [
      {
        minDensity: 830,
        maxDensity: 1000,
        unit: 'кг/м³'
      }
    ],
    benefits: [
      {
        titleUz: 'Қулфларнинг мустаҳкамлиги',
        titleRu: 'Прочность замков',
        descriptionUz: 'Юқори плотлик замоклар йўйилишинга ҳам тўл сабаб бўлади, жарохатлар узун муддат давом этади',
        descriptionRu: 'Высокая плотность предотвращает расшатывание замков и появление скрипов'
      },
      {
        titleUz: 'Жиддий таъсирга чидамлилик',
        titleRu: 'Ударопрочность',
        descriptionUz: 'Плотли ламинат оғур нарсалар тушиши, мебель ойоқлари, каблук урилишиларини чидайди',
        descriptionRu: 'Плотный ламинат выдерживает падение тяжелых предметов без вмятин'
      },
      {
        titleUz: 'Намликка чидамлилик',
        titleRu: 'Влагостойкость',
        descriptionUz: 'Плотлик ортса, сўрдириш камайади, ошов ёки суви тушиши вақтида ишончли ҳимояланади',
        descriptionRu: 'Чем плотнее плита, тем медленнее впитывает воду и меньше разбухает'
      }
    ]
  }
]
