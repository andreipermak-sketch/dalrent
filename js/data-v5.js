// Каталог DALRENT. Чтобы добавить инструмент — скопируйте любой объект и поменяйте поля.
// price — цена за сутки (₽), stock — сколько единиц в наличии,
// tasks — для каких работ подходит (ключи из TASKS), image — путь к фото (необязательно).

window.SITE_CONFIG = {
  city: 'Владивосток',
  phone: '+7 924 242-52-02',
  phoneRaw: '+79242425202',
  email: 'DalRent@yandex.ru',
  address: 'г. Владивосток, ул. Невельского, 19, первый этаж',
  hours: 'Понедельник — суббота\n09:00–19:00\n\nВоскресенье\n10:00–17:00',
  deliveryPrice: 0,
  outsideDeliveryPrice: 450,
  // Приём заявок собственным сервером DALRENT.
  formEndpoint: 'https://link.dalrent.ru/api/booking',
};

window.CATEGORIES = [
  { id: 'perforators', name: 'Перфораторы и отбойники', icon: 'hammer' },
  { id: 'drills', name: 'Дрели, шуруповёрты, миксеры', icon: 'drill' },
  { id: 'cutting', name: 'Резка и пилы', icon: 'saw' },
  { id: 'grinding', name: 'Шлифовка', icon: 'grinder' },
  { id: 'measure', name: 'Измерительный инструмент', icon: 'laser' },
  { id: 'cleaning', name: 'Уборка и мойка', icon: 'vacuum' },
  { id: 'construction', name: 'Строительное оборудование', icon: 'mixer' },
  { id: 'climate', name: 'Прогрев и осушение', icon: 'heat' },
  { id: 'power', name: 'Генераторы и сварка', icon: 'bolt' },
  { id: 'garden', name: 'Сад и участок', icon: 'leaf' },
];

window.TASKS = [
  { id: 'demolition', name: 'Демонтаж' },
  { id: 'drilling', name: 'Сверление и бурение' },
  { id: 'electric', name: 'Электрика' },
  { id: 'tile', name: 'Плитка' },
  { id: 'walls', name: 'Стены и покраска' },
  { id: 'floor', name: 'Полы и стяжка' },
  { id: 'wood', name: 'Дерево и мебель' },
  { id: 'concrete', name: 'Бетон и фундамент' },
  { id: 'heat', name: 'Прогрев и сушка' },
  { id: 'garden', name: 'Участок' },
];

window.TOOLS = [
  {"id": "ballu-bkr3", "slug": "elektricheskaya-teplovaya-pushka-ballu-bkr3", "page": true, "technicalOnly": true, "cat": "climate", "name": "Тепловая пушка Ballu BKR-3", "brand": "Ballu", "price": 450, "rates": {"2": 350, "7": 300}, "stock": null, "tasks": ["heat"], "short": "", "specs": {"Мощность": "2 кВт", "Площадь обогрева": "до 25 м²", "Напряжение питания": "220 В", "Тип нагрева": "Электрический", "Вес": "1,4 кг"}, "kit": [], "image": "img/catalog/ballu-bkr3.png", "images": ["img/catalog/ballu-bkr3.png"], "imageAlts": ["Тепловая пушка Ballu BKR-3 — общий вид"]},
  {"id": "uni-t-ut300a-plus", "slug": "pirometr-uni-t-ut300a-plus", "page": true, "technicalOnly": true, "cat": "measure", "name": "Пирометр / лазерный измеритель температуры UNI-T UT300A+", "brand": "UNI-T", "price": 450, "rates": {"3": 350, "7": 280}, "stock": null, "tasks": ["heat"], "short": "", "specs": {"Диапазон измерения температуры": "−20…+400 °C", "Вес": "148 г", "Точность измерения": "±2 °C"}, "kit": [], "image": "img/catalog/uni-t-ut300a-plus.png", "images": ["img/catalog/uni-t-ut300a-plus.png"], "imageAlts": ["Пирометр UNI-T UT300A+ — общий вид"]},
  {"id": "aspro-2000e", "slug": "okrasochnyy-apparat-aspro-2000e", "page": true, "technicalOnly": true, "cat": "construction", "name": "Окрасочный аппарат Aspro 2000E", "brand": "Aspro", "price": 3500, "rates": {"3": 2500, "7": 1800}, "stock": null, "tasks": ["walls"], "short": "", "specs": {"Тип насоса": "Поршневой", "Тип привода": "Электрический", "Напряжение": "220 В", "Мощность": "900 Вт", "Производительность": "0,126 м³/ч (2,1 л/мин)", "Максимальное рабочее давление": "200 бар", "Длина шланга": "15 м", "Вес": "15,5 кг"}, "kit": [], "image": "img/catalog/aspro-2000e-1.webp", "images": ["img/catalog/aspro-2000e-1.webp", "img/catalog/aspro-2000e-2.webp"], "imageAlts": ["Aspro 2000E — вид сбоку", "Aspro 2000E — вид спереди"]},
  { id: 'zubr-zsh30', slug: 'shtroborez-zubr-zsh30', page: true, cat: 'cutting', name: 'Штроборез ЗУБР МАСТЕР ЗШ-30-1200', brand: 'ЗУБР',
    price: 800, rates: { 3: 700, 7: 600 }, stock: null, featured: true,
    image: 'img/zubr-zsh30-01.webp',
    images: ['img/zubr-zsh30-01.webp', 'img/zubr-zsh30-02.webp', 'img/zubr-zsh30-03.webp'],
    imageAlts: ['ЗУБР МАСТЕР ЗШ-30-1200 — общий вид', 'ЗУБР МАСТЕР ЗШ-30-1200 — вид сзади', 'ЗУБР МАСТЕР ЗШ-30-1200 — крупный план'],
    tasks: ['electric'], short: 'Компактный штроборез для канавок под проводку. Вес — 4,6 кг, диски — 125 мм.',
    specs: { 'Мощность': '1 200 Вт', 'Диаметр диска': '125 мм', 'Глубина штробления': 'до 30–35 мм', 'Ширина штробы': '3–30 мм', 'Вес': '4,6 кг' },
    kit: ['Штроборез', 'Два алмазных диска 125 мм — оплачиваются отдельно и остаются у клиента'],
    consumables: { name: 'Диски 125 мм', qty: 2, unitPrice: 500 },
    related: 'vactool-b12m20', combo: 'zubr-zsh30-vactool-combo' },
  { id: 'zubr-zsh30-vactool-combo', offerOnly: true, parent: 'zubr-zsh30', cat: 'cutting',
    name: 'Комплект: штроборез ЗУБР МАСТЕР ЗШ-30-1200 + пылесос Vactool', brand: 'ЗУБР + Vactool',
    price: 1400, rates: { 3: 1200, 7: 1000 }, stock: null,
    priceNote: 'Ориентировочные тарифы. Итоговую стоимость подтвердит менеджер.',
    image: 'img/zubr-zsh30-01.webp', components: ['zubr-zsh30', 'vactool-b12m20'], tasks: ['electric'],
    short: 'Компактный штроборез ЗУБР МАСТЕР ЗШ-30-1200 с пылесосом Vactool B12M20.',
    specs: {}, kit: ['Штроборез ЗУБР МАСТЕР', 'Пылесос Vactool B12M20', 'Два алмазных диска 125 мм — оплачиваются отдельно и остаются у клиента'],
    consumables: { name: 'Диски 125 мм', qty: 2, unitPrice: 500 } },
  { id: 'zubr-zsh-p45', slug: 'shtroborez-zubr-zsh-p45', page: true, cat: 'cutting', name: 'Штроборез ЗУБР ПРОФЕССИОНАЛ ЗШ-П45-2100 ПВТК', brand: 'ЗУБР',
    price: 1000, rates: { 3: 850, 7: 700 }, stock: null, featured: true,
    image: 'img/zubr-zsh-p45.webp',
    images: ['img/zubr-zsh-p45.webp', 'img/zubr-zsh-p45-dimensions.webp', 'img/zubr-zsh-p45-case.webp'],
    tasks: ['electric'], short: 'Штробы под проводку и трубы. Подключается к строительному пылесосу.',
    specs: { 'Мощность': '2 200 Вт', 'Диаметр диска': '180 мм', 'Глубина штробления': 'до 45 мм', 'Ширина штробы': '4–35 мм', 'Вес': '8 кг', 'Подключение пылесоса': 'Да' },
    kit: ['Штроборез', 'Кейс', 'Два диска — оплачиваются отдельно и остаются у клиента'],
    consumables: { name: 'Два диска', qty: 2, unitPrice: 700 },
    related: 'vactool-b12m20', combo: 'zubr-vactool-combo' },
  { id: 'vactool-b12m20', slug: 'stroitelnyy-pylesos-vactool-b12m20', page: true, cat: 'cleaning', name: 'Строительный пылесос Vactool B12M20', brand: 'Vactool',
    price: 900, rates: { 3: 900, 7: 900 }, stock: null, featured: true,
    image: 'img/vactool-b12m20-01.jpg',
    images: ['img/vactool-b12m20-01.jpg', 'img/vactool-b12m20-02.jpg', 'img/vactool-b12m20-03.jpg'],
    imageAlts: ['Пылесос Vactool B12M20 — общий вид', 'Пылесос Vactool B12M20 в работе', 'Пылесос Vactool B12M20 и комплектующие'],
    tasks: ['electric', 'walls', 'demolition'], short: 'Совместим со штроборезом ЗУБР ЗШ-П45-2100 ПВТК. Можно арендовать отдельно или в комбо.',
    specs: { 'Мощность': '1 200 Вт', 'Совместимость': 'ЗУБР ЗШ-П45-2100 ПВТК' },
    kit: [], combo: 'zubr-vactool-combo' },
  { id: 'zubr-vactool-combo', offerOnly: true, parent: 'zubr-zsh-p45', cat: 'cutting', name: 'Комбо: штроборез ЗУБР + пылесос Vactool', brand: 'ЗУБР + Vactool',
    price: 1600, rates: { 3: 1300, 7: 1100 }, stock: null, featured: true,
    image: 'img/zubr-zsh-p45.webp', images: ['img/zubr-zsh-p45.webp', 'img/zubr-zsh-p45-case.webp'],
    components: ['zubr-zsh-p45', 'vactool-b12m20'], tasks: ['electric'],
    short: 'Штроборез ЗУБР ЗШ-П45-2100 ПВТК и совместимый пылесос Vactool B12M20. Выгоднее вместе.',
    specs: { 'Штроборез': 'ЗУБР ЗШ-П45-2100 ПВТК', 'Мощность штробореза': '2 200 Вт', 'Диск': '180 мм', 'Глубина / ширина': 'до 45 мм / 4–35 мм', 'Вес штробореза': '8 кг', 'Пылесос': 'Vactool B12M20, 1 200 Вт' },
    kit: ['Штроборез в кейсе', 'Строительный пылесос Vactool B12M20', 'Два диска — оплачиваются отдельно и остаются у клиента'],
    consumables: { name: 'Два диска', qty: 2, unitPrice: 700 } },

  { id: 'makita-hr2470', slug: 'perforator-makita-hr2470', page: true, technicalOnly: true, image: 'img/catalog/makita-hr2470-1.jpg', images: ["img/catalog/makita-hr2470-1.jpg", "img/catalog/makita-hr2470-2.jpg"], cat: 'perforators', name: 'Перфоратор Makita HR2470', brand: 'Makita', price: 600, rates: { 2: 450, 7: 380 }, stock: 6, popular: true,
    tasks: ['demolition', 'drilling', 'electric'],
    short: 'Универсальный перфоратор для квартиры: сверление, бурение, лёгкий демонтаж.',
    specs: {"Мощность": "780 Вт", "Патрон": "SDS-plus", "Энергия удара": "2,4 Дж", "Бурение бетона": "до 24 мм", "Режимы": "3", "Частота ударов": "0–4500 уд/мин", "Вес": "2,6 кг", "Длина кабеля": "4 м"},
    kit: ['Кейс', 'Боковая рукоятка', 'Набор буров 6–12 мм'] },
  { id: 'bosch-gbh540', slug: 'perforator-bosch-gbh540', page: true, technicalOnly: true, image: 'img/catalog/bosch-gbh540-1.jpg', images: ["img/catalog/bosch-gbh540-1.jpg", "img/catalog/bosch-gbh540-2.jpg"], cat: 'perforators', name: 'Перфоратор Bosch GBH 5-40 DCE', brand: 'Bosch', price: 1100, rates: { 2: 900, 7: 810 }, stock: 3,
    tasks: ['demolition', 'drilling'],
    short: 'Мощный перфоратор SDS-max для бурения и долбления бетона.',
    specs: {"Мощность": "1150 Вт", "Патрон": "SDS-max", "Энергия удара": "8,8 Дж", "Режимы": "2", "Виброзащита": "Есть", "Вес": "6,8 кг", "Длина кабеля": "3 м"},
    kit: ['Кейс', 'Пика', 'Зубило'] },
  { id: 'makita-hm1307', slug: 'otboynyy-molotok-makita-hm1307', page: true, technicalOnly: true, image: 'img/catalog/makita-hm1307-1.jpg', images: ["img/catalog/makita-hm1307-1.jpg", "img/catalog/makita-hm1307-2.jpg"], cat: 'perforators', name: 'Отбойный молоток Makita HM1307C', brand: 'Makita', price: 1500, rates: { 2: 1300, 7: 1170 }, stock: 2, popular: true,
    tasks: ['demolition'],
    short: '1510 Вт · HEX 30 мм · 25,5 Дж · 15,3 кг',
    specs: { 'Мощность': '1510 Вт', 'Энергия удара': '25,5 Дж', 'Патрон': 'HEX, 30 мм', 'Частота ударов': '730–1450 уд/мин', 'Регулировка частоты ударов': 'Есть', 'Плавный пуск': 'Есть', 'Вес': '15,3 кг', 'Длина кабеля': '5 м' },
    kit: [] },

  { id: 'makita-ddf485', slug: 'akkumulyatornyy-shurupovert-makita-ddf485', page: true, technicalOnly: true, image: 'img/catalog/makita-ddf485-1.jpg', images: ["img/catalog/makita-ddf485-1.jpg", "img/catalog/makita-ddf485-2.jpg"], cat: 'drills', name: 'Аккумуляторный шуруповёрт Makita DDF485', brand: 'Makita', price: 800, rates: { 2: 600, 7: 540 }, stock: 8,
    tasks: ['wood', 'drilling'],
    short: 'Бесщёточный шуруповёрт 18 В для сборки мебели и монтажа ГКЛ.',
    specs: {"Напряжение": "18 В", "Тип двигателя": "Бесщёточный", "Крутящий момент": "50 Н·м", "Патрон": "Быстрозажимной, 1,5–13 мм", "Скорости": "2", "Обороты": "0–500 / 0–1900 об/мин", "Сверление дерева": "до 38 мм", "Сверление металла": "до 13 мм"},
    kit: ['2 аккумулятора', 'Зарядное устройство', 'Набор бит'] },
  { id: 'bosch-grw18', slug: 'stroitelnyy-mikser-bosch-grw18', page: true, technicalOnly: true, image: 'img/catalog/bosch-grw18-1.jpg', images: ["img/catalog/bosch-grw18-1.jpg", "img/catalog/bosch-grw18-2.jpg"], cat: 'drills', name: 'Строительный миксер Bosch GRW 18-2 E', brand: 'Bosch', price: 1000, rates: { 2: 800, 7: 720 }, stock: 4,
    tasks: ['walls', 'floor', 'tile'],
    short: 'Замес клея, штукатурки, наливного пола до 90 кг.',
    specs: {"Мощность": "1800 Вт", "Патрон": "М14", "Скорости": "2", "Обороты": "0–450 / 0–1050 об/мин", "Диаметр насадки": "до 160 мм", "Вес": "7,2 кг", "Длина кабеля": "4 м"},
    kit: ['Венчик 140 мм'] },
  { id: 'hilti-dd150', slug: 'ustanovka-almaznogo-bureniya-hilti-dd150', page: true, technicalOnly: true, image: 'img/catalog/hilti-dd150-1.jpg', images: ["img/catalog/hilti-dd150-1.jpg", "img/catalog/hilti-dd150-2.jpg"], cat: 'drills', name: 'Установка алмазного бурения Hilti DD 150-U', brand: 'Hilti', price: 2500, stock: 1,
    tasks: ['drilling'],
    short: 'Отверстия под вентиляцию, канализацию и трубы в бетоне и кирпиче.',
    specs: {"Мощность": "2200 Вт", "Диаметр сверления": "до 162 мм", "Режим сверления": "Мокрое и сухое", "Скорости": "3", "Обороты": "840 / 1640 / 3070 об/мин", "Защитная муфта": "Есть", "Вес": "8,35 кг"},
    kit: ['Стойка', 'Коронки 52, 72, 112, 132 мм', 'Водяной бачок'] },

  { id: 'makita-ga9020', slug: 'bolgarka-ushm-makita-ga9020', page: true, technicalOnly: true, image: 'img/catalog/makita-ga9020-1.jpg', images: ["img/catalog/makita-ga9020-1.jpg", "img/catalog/makita-ga9020-2.jpg"], cat: 'cutting', name: 'Болгарка (УШМ) Makita GA9020', brand: 'Makita', price: 850, rates: { 2: 650, 7: 585 }, stock: 5,
    tasks: ['demolition', 'tile'],
    short: 'Резка металла, камня и плитки диском 230 мм.',
    specs: {"Мощность": "2200 Вт", "Диаметр диска": "230 мм", "Посадочный диаметр": "22,2 мм", "Обороты": "6600 об/мин", "Подключение пылесоса": "Нет", "Плавный пуск": "Нет", "Вес": "5,9 кг"},
    kit: ['Защитный кожух', 'Ключ'] },
  { id: 'makita-ls1018', slug: 'tortsovochnaya-pila-makita-ls1018', page: true, technicalOnly: true, image: 'img/catalog/makita-ls1018-1.jpg', images: ["img/catalog/makita-ls1018-1.jpg", "img/catalog/makita-ls1018-2.jpg"], cat: 'cutting', name: 'Торцовочная пила Makita LS1018L', brand: 'Makita', price: 1200, rates: { 2: 1000, 7: 900 }, stock: 2,
    tasks: ['wood', 'floor'],
    short: 'Точный рез плинтуса, ламината, бруса под любым углом.',
    specs: {"Мощность": "1430 Вт", "Диаметр диска": "260 мм", "Посадочный диаметр": "30 мм", "Ширина пропила 90°": "до 310 мм", "Глубина пропила 90°": "до 91 мм", "Протяжка": "Есть", "Подключение пылесоса": "Есть", "Вес": "19,9 кг"},
    kit: ['Пильный диск', 'Пылесборник'] },
  { id: 'bosch-gst150', slug: 'lobzik-bosch-gst150', page: true, technicalOnly: true, image: 'img/catalog/bosch-gst150-1.jpg', images: ["img/catalog/bosch-gst150-1.jpg", "img/catalog/bosch-gst150-2.jpg"], cat: 'cutting', name: 'Лобзик Bosch GST 150 CE', brand: 'Bosch', price: 400, stock: 5,
    tasks: ['wood'],
    short: 'Фигурный рез дерева, ЛДСП, пластика и металла.',
    specs: {"Мощность": "780 Вт", "Пропил по дереву": "до 150 мм", "Пропил по металлу": "до 20 мм", "Ход пилки": "26 мм", "Частота хода": "500–3100 ход/мин", "Подключение пылесоса": "Есть", "Вес": "2,6 кг"},
    kit: ['Набор пилок'] },

  { id: 'fubag-wall', cat: 'grinding', name: 'Шлифовальная машина с подсветкой «Жираф» ASPRO-С10', brand: 'ASPRO', page: true, slug: 'shlifovalnaya-mashina-aspro-c10', image: 'img/catalog/aspro-c10-white.png', images: ['img/catalog/aspro-c10-white.png'], imageAlts: ['ASPRO-С10 с кейсом на белом фоне'], price: 1150, rates: { 3: 950, 7: 850 }, stock: 3, popular: true,
    tasks: ['walls'],
    short: 'Шлифовка шпаклёвки на стенах и потолках без лесов.',
    specs: { 'Вид инструмента': 'Электрический', 'Подсветка': 'Двойная светодиодная', 'Напряжение': '220 В', 'Обороты шлифовального круга': '1300–2000 об/мин', 'Диаметр шлифовального круга': '225 мм', 'Длина телескопической ручки': '110–180 см', 'Вес': '6,5 кг' },
    kit: ['10 шлифкругов P120/P180', 'Шланг'] },
  { id: 'makita-9565', image: 'img/catalog/makita-pc5010c-1.webp', images: ['img/catalog/makita-pc5010c-1.webp', 'img/catalog/makita-pc5010c-2.webp'], imageAlts: ['Makita PC5010C с кейсом', 'Makita PC5010C — дополнительный вид'], page: true, slug: 'shlifmashina-po-betonu-makita-pc5010c', wearPricePerMm: 290, cat: 'grinding', name: 'Шлифмашина по бетону Makita PC5010C', brand: 'Makita', price: 800, rates: { 3: 600, 7: 520 }, stock: 1,
    tasks: ['floor', 'concrete'],
    short: 'Выравнивание бетона и снятие старых покрытий.',
    specs: { 'Тип': 'Сетевая шлифовальная машина по бетону', 'Тип шлифования': 'Сухое', 'Диаметр посадочного отверстия': '22,23 мм', 'Длина сетевого кабеля': '2 м', 'Вес': '9,35 кг' },
    kit: ['Алмазная чашка'] },

  { id: 'bosch-gll380', slug: 'lazernyy-nivelir-bosch-gll380', page: true, technicalOnly: true, image: 'img/catalog/bosch-gll380-1.jpg', images: ["img/catalog/bosch-gll380-1.jpg", "img/catalog/bosch-gll380-2.jpg"], cat: 'measure', name: 'Лазерный нивелир Bosch GLL 3-80', brand: 'Bosch', price: 750, rates: { 2: 550, 7: 495 }, stock: 4, popular: true,
    tasks: ['walls', 'floor', 'tile', 'electric'],
    short: 'Три плоскости 360° — разметка стен, полов, потолков.',
    specs: {"Плоскости": "3 × 360°", "Дальность без приёмника": "до 30 м", "Дальность с приёмником": "до 120 м", "Точность": "±0,2 мм/м", "Самовыравнивание": "±4°", "Цвет луча": "Красный", "Защита": "IP54"},
    kit: ['Штатив', 'Мишень', 'Кейс'] },
  { id: 'bosch-glm50', page: true, slug: 'lazernyy-dalnomer-bosch-glm50', image: 'img/catalog/bosch-glm50-vi.jpg', images: ['img/catalog/bosch-glm50-vi.jpg'], cat: 'measure', name: 'Лазерный дальномер Bosch GLM 50', brand: 'Bosch', price: 450, rates: { 3: 300, 7: 250 }, stock: 5,
    tasks: ['walls', 'floor'],
    short: 'Замер помещений, площади и объёма за секунды.',
    specs: { 'Дальность': 'до 50 м', 'Точность': '±1,5 мм' },
    kit: ['Чехол'] },

  { id: 'mixer-180', image: 'img/catalog/mixer180-1.webp', images: ['img/catalog/mixer180-1.webp'], imageAlts: ['Бетономешалка 180 л — общий вид'], page: true, slug: 'betonomeshalka-180-l', cat: 'construction', name: 'Бетономешалка 180 л', brand: 'Lebedyan', price: 750, rates: { 3: 600, 7: 500 }, stock: 3,
    tasks: ['concrete'],
    short: 'Приготовление бетона и раствора для фундамента и стяжки.',
    specs: { 'Тип двигателя': 'Электрический', 'Мощность двигателя': '800 Вт', 'Объём барабана': '180 л', 'Объём готового раствора': '130 л', 'Напряжение питания': '220 В', 'Вес': 'Около 43–47 кг' },
    kit: [] },
  { id: 'champion-pc1645', slug: 'vibroplita-champion-pc1645', page: true, technicalOnly: true, image: 'img/catalog/champion-pc1645-1.jpg', images: ["img/catalog/champion-pc1645-1.jpg", "img/catalog/champion-pc1645-2.jpg"], cat: 'construction', name: 'Виброплита Champion PC1645RH', brand: 'Champion', price: 1800, stock: 1,
    tasks: ['concrete', 'garden'],
    short: 'Уплотнение грунта, песка и щебня под плитку и фундамент.',
    specs: {"Двигатель": "Honda GX270, бензиновый", "Мощность": "6,6 кВт / 9 л.с.", "Глубина уплотнения": "до 500 мм", "Центробежная сила": "30,5 кН", "Реверс": "Есть", "Объём двигателя": "270 см³", "Вес": "161 кг"},
    kit: [] },
  { id: 'wagner-w590', slug: 'kraskopult-wagner-w590', page: true, technicalOnly: true, image: 'img/catalog/wagner-w590-1.jpg', images: ["img/catalog/wagner-w590-1.jpg", "img/catalog/wagner-w590-2.jpg"], cat: 'construction', name: 'Краскопульт Wagner W 590 FLEXiO', brand: 'Wagner', price: 700, stock: 2,
    tasks: ['walls'],
    short: 'Быстрая покраска стен, потолков и заборов.',
    specs: {"Мощность": "630 Вт", "Производительность": "0,5 л/мин", "Объём бачка": "0,8 л", "Диаметр сопла": "2,5 мм", "Система распыления": "HVLP", "Максимальная вязкость": "170 DIN", "Вес": "1,9 кг"},
    kit: ['Насадка для стен', 'Насадка для деталей'] },

  { id: 'ballu-20', image: 'img/catalog/ballu-bhdp20-1.webp', images: ['img/catalog/ballu-bhdp20-1.webp', 'img/catalog/ballu-bhdp20-2.webp'], imageAlts: ['Дизельная тепловая пушка Ballu — общий вид', 'Ballu — вид сзади и топливный бак'], page: true, slug: 'dizelnaya-teplovaya-pushka-ballu-20-kvt', cat: 'climate', name: 'Дизельная тепловая пушка Ballu 20 кВт', brand: 'Ballu', price: 1050, rates: { 3: 850, 7: 750 }, stock: 3,
    tasks: ['heat', 'concrete'],
    short: 'Прогрев объекта зимой и ускорение высыхания.',
    specs: { 'Мощность при обогреве': '20 кВт', 'Максимальная площадь обогрева': '200 м²', 'Расход топлива': '1,904 л/ч', 'Топливо': 'Дизельное' },
    kit: [] },

  { id: 'huter-dy6500', slug: 'benzogenerator-huter-dy6500', page: true, technicalOnly: true, image: 'img/catalog/huter-dy6500-1.jpg', images: ["img/catalog/huter-dy6500-1.jpg", "img/catalog/huter-dy6500-2.jpg"], cat: 'power', name: 'Бензогенератор Huter DY6500L 5,5 кВт', brand: 'Huter', price: 1300, rates: { 2: 1100, 7: 990 }, stock: 2,
    tasks: ['concrete', 'garden'],
    short: 'Электричество на участке и объекте без подключения к сети.',
    specs: {"Номинальная мощность": "5 кВт", "Максимальная мощность": "5,5 кВт", "Напряжение": "220 В", "Стартер": "Ручной", "Двигатель": "Четырёхтактный, бензиновый", "Топливный бак": "22 л", "Вес": "74,5 кг"},
    kit: [] },
  { id: 'resanta-220', slug: 'svarochnyy-invertor-resanta-220', page: true, technicalOnly: true, image: 'img/catalog/resanta-250pn-1.jpg', images: ["img/catalog/resanta-250pn-1.jpg", "img/catalog/resanta-250pn-2.jpg"], cat: 'power', name: 'Сварочный инвертор Ресанта САИ 250 ПН', brand: 'Ресанта', price: 800, rates: { 3: 600, 7: 540 }, stock: 3,
    tasks: ['concrete'],
    short: 'Сварка металлоконструкций, заборов, арматуры.',
    specs: {"Напряжение": "220 В", "Минимальное входное напряжение": "140 В", "Максимальная мощность": "8,5 кВт", "Сварочный ток": "20–250 А", "Диаметр электрода": "2–5 мм", "Продолжительность включения": "70%", "Форсаж дуги": "Регулируемый", "Горячий старт": "Регулируемый", "Антизалипание": "Есть", "Степень защиты": "IP21", "Габариты": "365 × 140 × 230 мм", "Вес": "7 кг"},
    kit: [] },

  { id: 'stihl-fs250', slug: 'benzokosa-stihl-fs250', page: true, technicalOnly: true, image: 'img/catalog/stihl-fs250-1.jpg', images: ["img/catalog/stihl-fs250-1.jpg", "img/catalog/stihl-fs250-2.jpg"], cat: 'garden', name: 'Бензокоса Stihl FS 250', brand: 'Stihl', price: 1400, rates: { 2: 1200, 7: 1080 }, stock: 3,
    tasks: ['garden'],
    short: 'Покос травы и кустарника на участке.',
    specs: {"Мощность": "1,6 кВт / 2,2 л.с.", "Двигатель": "Двухтактный, бензиновый", "Объём двигателя": "40,2 см³", "Режущий элемент": "Нож", "Диаметр ножа": "255 мм", "Топливный бак": "0,64 л", "Антивибрационная система": "Есть", "Вес": "6,3 кг"},
    kit: ['Леска', 'Нож', 'Ремень'] },
  { id: 'stihl-ms250', slug: 'benzopila-stihl-ms250', page: true, technicalOnly: true, image: 'img/catalog/stihl-ms250-1.jpg', images: ["img/catalog/stihl-ms250-1.jpg", "img/catalog/stihl-ms250-2.jpg"], cat: 'garden', name: 'Бензопила Stihl MS 250', brand: 'Stihl', price: 1300, rates: { 2: 1100, 7: 990 }, stock: 2,
    tasks: ['garden', 'wood'],
    short: 'Распил брёвен, спил деревьев, заготовка дров.',
    specs: {"Мощность": "2,3 кВт / 3,1 л.с.", "Двигатель": "Двухтактный, бензиновый", "Объём двигателя": "45,4 см³", "Длина шины": "40 см", "Топливный бак": "0,47 л", "Масляный бак": "0,2 л", "Вес": "4,6 кг"},
    kit: ['Цепь', 'Чехол шины'] },
];

// Ассортимент из ведомости: 37 новых позиций. Цены аренды предварительные.
window.CATEGORIES.push({id:"lighting",name:"Освещение и удлинители",icon:"bolt"});
window.TOOLS.push(...[
  {
    "id": "makita-dhr202",
    "slug": "akkumulyatornyy-perforator-makita-dhr202",
    "image": "img/catalog/makita-dhr202-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "perforators",
    "name": "Аккумуляторный перфоратор Makita DHR202Z",
    "brand": "Makita",
    "price": 700,
    "priceEstimated": true,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "Makita",
      "Модель": "DHR202Z"
    },
    "kit": [],
    "images": ["img/catalog/makita-dhr202-vi.jpg"],
    "sourceRow": 1
  },
  {
    "id": "makita-hm0870",
    "slug": "otboynyy-molotok-makita-hm0870",
    "image": "img/catalog/makita-hm0870-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "perforators",
    "name": "Отбойный молоток Makita HM0870C",
    "brand": "Makita",
    "price": 1000,
    "priceEstimated": true,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "Makita",
      "Модель": "HM0870C"
    },
    "kit": [],
    "images": ["img/catalog/makita-hm0870-vi.jpg"],
    "sourceRow": 3
  },
  {
    "id": "karcher-wd3p",
    "slug": "khozyaystvennyy-pylesos-karcher-wd3p",
    "image": "img/catalog/karcher-wd3p-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "cleaning",
    "name": "Хозяйственный пылесос Kärcher WD 3 P Workshop",
    "brand": "Kärcher",
    "price": 500,
    "priceEstimated": true,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "Kärcher",
      "Модель": "WD 3 P V-17/4/20 Workshop 1.628-175.0",
      "Объём бака": "17 л"
    },
    "kit": [],
    "images": ["img/catalog/karcher-wd3p-vi.jpg"],
    "sourceRow": 4
  },
  {
    "id": "ballu-bhpm24",
    "slug": "elektricheskaya-teplovaya-pushka-ballu-bhpm24",
    "image": "img/catalog/ballu-bhpm24-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "climate",
    "name": "Электрическая тепловая пушка Ballu BHP-M-24",
    "brand": "Ballu",
    "price": 1100,
    "rates": {"2": 900, "7": 810},
    "priceEstimated": false,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "Ballu",
      "Модель": "BHP-M-24 НС-1035064",
      "Тепловая мощность": "24 кВт",
      "Площадь обогрева": "до 250 м²"
    },
    "kit": [],
    "images": ["img/catalog/ballu-bhpm24-vi.jpg"],
    "sourceRow": 6
  },
  {
    "id": "makita-sg1251",
    "slug": "shtroborez-makita-sg1251",
    "image": "img/catalog/makita-sg1251-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "cutting",
    "name": "Штроборез Makita SG1251J",
    "brand": "Makita",
    "price": 1000,
    "rates": {"2": 800, "7": 720},
    "priceEstimated": false,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "Makita",
      "Модель": "SG-1251J"
    },
    "kit": [],
    "images": ["img/catalog/makita-sg1251-vi.jpg"],
    "sourceRow": 7
  },
  {
    "id": "makita-dhp484",
    "slug": "akkumulyatornaya-udarnaya-drel-shurupovert-makita-dhp484",
    "image": "img/catalog/makita-dhp484-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "drills",
    "name": "Аккумуляторная ударная дрель-шуруповёрт Makita DHP484Z",
    "brand": "Makita",
    "price": 600,
    "priceEstimated": true,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "Makita",
      "Модель": "DHP484Z",
      "Напряжение": "18 В",
      "Обороты": "до 2000 об/мин"
    },
    "kit": [],
    "images": ["img/catalog/makita-dhp484-vi.jpg"],
    "sourceRow": 8
  },
  {
    "id": "makita-td110",
    "slug": "akkumulyatornyy-udarnyy-shurupovert-makita-td110",
    "image": "img/catalog/makita-td110-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "drills",
    "name": "Аккумуляторный ударный шуруповёрт Makita TD110DZ",
    "brand": "Makita",
    "price": 500,
    "priceEstimated": true,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "Makita",
      "Модель": "CXT TD110DZ",
      "Напряжение": "12 В",
      "Крутящий момент": "110 Н·м"
    },
    "kit": [],
    "images": ["img/catalog/makita-td110-vi.jpg"],
    "sourceRow": 9
  },
  {
    "id": "messer-ecf350",
    "slug": "benzinovyy-betonorez-messer-ecf350",
    "image": "img/catalog/messer-ecf350-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "cutting",
    "name": "Бензиновый бетонорез MESSER ECF350",
    "brand": "MESSER",
    "price": 1800,
    "priceEstimated": true,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "MESSER",
      "Модель": "ECF350 10-44-351"
    },
    "kit": [],
    "images": ["img/catalog/messer-ecf350-vi.jpg"],
    "sourceRow": 10
  },
  {
    "id": "messer-6831",
    "slug": "elektricheskiy-betonorez-messer-6831",
    "image": "img/catalog/messer-6831-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "cutting",
    "name": "Электрический бетонорез MESSER 6831",
    "brand": "MESSER",
    "price": 1900,
    "rates": {"2": 1700, "7": 1530},
    "priceEstimated": false,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "MESSER",
      "Модель": "6831 10-46-831",
      "Глубина реза": "до 130 мм",
      "Диаметр диска": "300 мм"
    },
    "kit": [],
    "images": ["img/catalog/messer-6831-vi.jpg"],
    "sourceRow": 11
  },
  {
    "id": "makita-ga5030r",
    "slug": "uglovaya-shlifmashina-makita-ga5030r",
    "image": "img/catalog/makita-ga5030r-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "cutting",
    "name": "Угловая шлифмашина Makita GA5030R",
    "brand": "Makita",
    "price": 550,
    "rates": {"2": 350, "7": 315},
    "priceEstimated": false,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "Makita",
      "Модель": "GA5030R",
      "Мощность": "720 Вт",
      "Диаметр диска": "125 мм",
      "Обороты": "11000 об/мин"
    },
    "kit": [],
    "images": ["img/catalog/makita-ga5030r-vi.jpg"],
    "sourceRow": 12
  },
  {
    "id": "gigant-80080",
    "slug": "silovoy-udlinitel-gigant-80080",
    "image": "img/catalog/gigant-80080-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "lighting",
    "name": "Силовой удлинитель Gigant 80080, 50 м",
    "brand": "Gigant",
    "price": 300,
    "priceEstimated": true,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "Gigant",
      "Модель": "80080",
      "Длина кабеля": "50 м",
      "Кабель": "КГ 3 × 2,5 мм²",
      "Катушка": "Металлическая"
    },
    "kit": [],
    "images": ["img/catalog/gigant-80080-vi.jpg"],
    "sourceRow": 14
  },
  {
    "id": "gigant-80079",
    "slug": "silovoy-udlinitel-gigant-80079",
    "image": "img/catalog/gigant-80079-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "lighting",
    "name": "Силовой удлинитель Gigant 80079, 30 м",
    "brand": "Gigant",
    "price": 250,
    "priceEstimated": true,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "Gigant",
      "Модель": "80079",
      "Длина кабеля": "30 м",
      "Кабель": "КГ 3 × 2,5 мм²",
      "Катушка": "Металлическая"
    },
    "kit": [],
    "images": ["img/catalog/gigant-80079-vi.jpg"],
    "sourceRow": 15
  },
  {
    "id": "ken-6110b",
    "slug": "sverlilnaya-mashina-ken-6110b",
    "image": "img/catalog/ken-6110b-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "drills",
    "name": "Сверлильная машина KEN 6110B",
    "brand": "KEN",
    "price": 1000,
    "rates": {"2": 800, "7": 720},
    "priceEstimated": false,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
  "Тип сверления": "Мокрое",
  "Напряжение": "220 В",
  "Максимальный диаметр сверла": "110 мм",
  "Число скоростей": "1",
  "Частота вращения шпинделя": "100–2000 об/мин",
  "Вес нетто": "4,5 кг"
},
    "kit": [],
    "images": ["img/catalog/ken-6110b-vi.jpg", "img/catalog/ken-6110b-2.jpg"],
    "sourceRow": 16
  },
  {
    "id": "ballu-bdi80l",
    "slug": "promyshlennyy-osushitel-ballu-bdi80l",
    "image": "img/catalog/ballu-bdi80l-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "climate",
    "name": "Промышленный осушитель Ballu BDI-80L",
    "brand": "Ballu",
    "price": 1500,
    "rates": {"2": 1300, "7": 1170, "14": 1060},
    "priceEstimated": false,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "Ballu",
      "Модель": "BDI-80L НС-1307732",
      "Площадь помещения": "до 115 м²"
    },
    "kit": [],
    "images": ["img/catalog/ballu-bdi80l-vi.jpg"],
    "sourceRow": 17
  },
  {
    "id": "lt-l12360a",
    "slug": "lazernyy-uroven-lt-l12360a",
    "image": "img/catalog/lt-l12360a-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "measure",
    "name": "Лазерный уровень LT L12-360A",
    "brand": "LT",
    "price": 400,
    "priceEstimated": true,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "LT",
      "Модель": "L12-360A",
      "Угол развёртки": "360°"
    },
    "kit": [],
    "images": ["img/catalog/lt-l12360a-vi.jpg"],
    "sourceRow": 18
  },
  {
    "id": "gigant-mig200s",
    "slug": "svarochnyy-poluavtomat-invertor-gigant-mig200s",
    "image": "img/catalog/gigant-mig200s-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "power",
    "name": "Сварочный полуавтомат-инвертор Gigant MIG-200S",
    "brand": "Gigant",
    "price": 1000,
    "priceEstimated": true,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "Gigant",
      "Модель": "MIG-200S",
      "Максимальный ток": "200 А",
      "Разъём горелки": "EURO",
      "Синергетическое управление": "Есть",
      "Продолжительность включения": "40%"
    },
    "kit": [],
    "images": ["img/catalog/gigant-mig200s-vi.jpg"],
    "sourceRow": 19
  },
  {
    "id": "gigant-gtms100",
    "slug": "prozhektory-na-shtative-gigant-gtms100",
    "image": "img/catalog/gigant-gtms100-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "lighting",
    "name": "Прожекторы на штативе Gigant GTMS-100",
    "brand": "Gigant",
    "price": 850,
    "rates": { "3": 700, "7": 550 },
    "priceEstimated": false,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Способ установки": "На треноге",
      "Тип лампы": "Светодиоды",
      "Мощность светильника": "100 Вт",
      "Степень защиты": "IP65"
    },
    "kit": [],
    "images": ["img/catalog/gigant-gtms100-vi.jpg"],
    "sourceRow": 20
  },
  {
    "id": "inforce-051317",
    "slug": "relsovyy-plitkorez-inforce-051317",
    "image": "img/catalog/inforce-051317-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "cutting",
    "name": "Рельсовый плиткорез Inforce 05-13-17",
    "brand": "Inforce",
    "price": 600,
    "priceEstimated": true,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "Inforce",
      "Модель": "05-13-17",
      "Длина реза": "до 1000 мм"
    },
    "kit": [],
    "images": ["img/catalog/inforce-051317-vi.jpg"],
    "sourceRow": 21
  },
  {
    "id": "inforce-bcx100l",
    "slug": "remennoy-kompressor-inforce-bcx100l",
    "image": "img/catalog/inforce-bcx100l-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "construction",
    "name": "Ременной компрессор Inforce BCX-100L",
    "brand": "Inforce",
    "price": 1000,
    "priceEstimated": true,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "Inforce",
      "Модель": "BCX-100L 04-06-31",
      "Ресивер": "100 л",
      "Давление": "10 бар",
      "Производительность": "510 л/мин"
    },
    "kit": [],
    "images": ["img/catalog/inforce-bcx100l-vi.jpg"],
    "sourceRow": 22
  },
  {
    "id": "toua-gsn40e",
    "slug": "gvozdezabivnoy-instrument-po-betonu-toua-gsn40e",
    "image": "img/catalog/toua-gsn40e-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "drills",
    "name": "Гвоздезабивной инструмент по бетону TOUA GSN40E",
    "brand": "TOUA",
    "price": 1200,
    "priceEstimated": true,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "TOUA",
      "Модель": "GSN40E"
    },
    "kit": [],
    "images": ["img/catalog/toua-gsn40e-vi.jpg"],
    "sourceRow": 23
  },
  {
    "id": "norsu-rs50l",
    "slug": "benzinovaya-vibroplita-norsu-rs50l",
    "image": "img/catalog/norsu-rs50l-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "construction",
    "name": "Бензиновая виброплита NORSU RS-50L",
    "brand": "NORSU",
    "price": 1500,
    "priceEstimated": true,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "NORSU",
      "Модель": "RS-50L",
      "Тип": "Прямоходная"
    },
    "kit": [],
    "images": ["img/catalog/norsu-rs50l-vi.jpg"],
    "sourceRow": 24
  },
  {
    "id": "makita-dub184",
    "slug": "akkumulyatornaya-vozdukhoduvka-makita-dub184",
    "image": "img/catalog/makita-dub184-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "garden",
    "name": "Аккумуляторная воздуходувка Makita DUB184Z",
    "brand": "Makita",
    "price": 700,
    "rates": { "3": 600, "7": 450 },
    "priceEstimated": false,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Тип": "Аккумуляторный",
      "Регулировка скорости воздушного потока": "Есть",
      "Вес нетто": "3,1 кг"
    },
    "kit": [],
    "images": ["img/catalog/makita-dub184-vi.jpg"],
    "sourceRow": 25
  },
  {
    "id": "verton-bw480",
    "slug": "benzinovaya-vozdukhoduvka-verton-bw480",
    "image": "img/catalog/verton-bw480-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "garden",
    "name": "Бензиновая воздуходувка VERTON BW-4/80",
    "brand": "VERTON",
    "price": 1200,
    "rates": {"2": 1000, "7": 900},
    "priceEstimated": false,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "VERTON",
      "Модель": "BW-4/80"
    },
    "kit": [],
    "images": ["img/catalog/verton-bw480-vi.jpg"],
    "sourceRow": 26
  },
  {
    "id": "makita-dtw700",
    "slug": "akkumulyatornyy-gaykovert-makita-dtw700",
    "image": "img/catalog/makita-dtw700-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "drills",
    "name": "Аккумуляторный гайковёрт Makita DTW700RF1J",
    "brand": "Makita",
    "price": 1000,
    "rates": {"2": 800, "7": 720},
    "priceEstimated": false,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "Makita",
      "Модель": "DTW700RF1J LXT",
      "Напряжение": "18 В"
    },
    "kit": [],
    "images": ["img/catalog/makita-dtw700-vi.jpg"],
    "sourceRow": 27
  },
  {
    "id": "bosch-gol32d",
    "slug": "opticheskiy-nivelir-bosch-gol32d",
    "image": "img/catalog/bosch-gol32d-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "measure",
    "name": "Оптический нивелир Bosch GOL 32 D Professional",
    "brand": "Bosch",
    "price": 1200,
    "rates": {"2": 1000, "7": 900},
    "priceEstimated": false,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "Bosch",
      "Модель": "GOL 32 D Professional"
    },
    "kit": [],
    "images": ["img/catalog/bosch-gol32d-vi.jpg"],
    "sourceRow": 28
  },
  {
    "id": "condtrol-wheelpro",
    "slug": "izmeritelnoe-koleso-condtrol-wheelpro",
    "image": "img/catalog/condtrol-wheelpro-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "measure",
    "name": "Измерительное колесо Condtrol Wheel Pro",
    "brand": "Condtrol",
    "price": 300,
    "priceEstimated": true,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "Condtrol",
      "Модель": "Wheel Pro",
      "Тип": "Механическое"
    },
    "kit": [],
    "images": ["img/catalog/condtrol-wheelpro-vi.jpg"],
    "sourceRow": 29
  },
  {
    "id": "makita-ut1400",
    "slug": "stroitelnyy-mikser-makita-ut1400",
    "image": "img/catalog/makita-ut1400-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "drills",
    "name": "Строительный миксер Makita UT1400",
    "brand": "Makita",
    "price": 800,
    "rates": {"2": 600, "7": 540},
    "priceEstimated": false,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "Makita",
      "Модель": "UT1400"
    },
    "kit": [],
    "images": ["img/catalog/makita-ut1400-vi.jpg"],
    "sourceRow": 30
  },
  {
    "id": "giks-pt600h",
    "slug": "zatirochnaya-mashina-giks-pt600h",
    "image": "img/catalog/giks-pt600h-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "construction",
    "name": "Затирочная машина Giks PT600H",
    "brand": "Giks",
    "price": 2200,
    "rates": {"2": 2000, "7": 1800},
    "priceEstimated": false,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "Giks",
      "Модель": "PT600H"
    },
    "kit": [],
    "images": ["img/catalog/giks-pt600h-vi.jpg"],
    "sourceRow": 31
  },
  {
    "id": "karcher-hd515",
    "slug": "moyka-vysokogo-davleniya-karcher-hd515",
    "image": "img/catalog/karcher-hd515-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "cleaning",
    "name": "Мойка высокого давления Kärcher HD 5/15",
    "brand": "Kärcher",
    "price": 1200,
    "priceEstimated": true,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "Kärcher",
      "Модель": "HD 5/15"
    },
    "kit": [],
    "images": ["img/catalog/karcher-hd515-vi.jpg"],
    "sourceRow": 32
  },
  {
    "id": "makita-uc4051",
    "slug": "elektricheskaya-tsepnaya-pila-makita-uc4051",
    "image": "img/catalog/makita-uc4051-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "cutting",
    "name": "Электрическая цепная пила Makita UC4051A-5M",
    "brand": "Makita",
    "price": 900,
    "rates": {"2": 700, "7": 630},
    "priceEstimated": false,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "Makita",
      "Модель": "UC4051A-5M"
    },
    "kit": [],
    "images": ["img/catalog/makita-uc4051-vi.jpg"],
    "sourceRow": 33
  },
  {
    "id": "makita-hs7611",
    "slug": "diskovaya-pila-makita-hs7611",
    "image": "img/catalog/makita-hs7611-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "cutting",
    "name": "Дисковая пила Makita HS7611K",
    "brand": "Makita",
    "price": 650,
    "rates": {"2": 450, "7": 405},
    "priceEstimated": false,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "Makita",
      "Модель": "HS7611K"
    },
    "kit": [],
    "images": ["img/catalog/makita-hs7611-vi.jpg"],
    "sourceRow": 35
  },
  {
    "id": "makita-9237cb",
    "slug": "polirovalnaya-mashina-makita-9237cb",
    "image": "img/catalog/makita-9237cb-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "grinding",
    "name": "Полировальная машина Makita 9237CB",
    "brand": "Makita",
    "price": 750,
    "rates": {"2": 550, "7": 495},
    "priceEstimated": false,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "Makita",
      "Модель": "9237CB"
    },
    "kit": [],
    "images": ["img/catalog/makita-9237cb-vi.jpg"],
    "sourceRow": 36
  },
  {
    "id": "makita-hg6530",
    "slug": "stroitelnyy-fen-makita-hg6530",
    "image": "img/catalog/makita-hg6530-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "climate",
    "name": "Строительный фен Makita HG6530VK",
    "brand": "Makita",
    "price": 550,
    "rates": {"2": 350, "7": 315},
    "priceEstimated": false,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "Makita",
      "Модель": "HG6530VK"
    },
    "kit": [],
    "images": ["img/catalog/makita-hg6530-vi.jpg"],
    "sourceRow": 37
  },
  {
    "id": "karcher-puzzi81",
    "slug": "moyushchiy-pylesos-karcher-puzzi81",
    "image": "img/catalog/karcher-puzzi81-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "cleaning",
    "name": "Моющий пылесос Kärcher Puzzi 8/1",
    "brand": "Kärcher",
    "price": 1600,
    "rates": {"2": 1400, "7": 1260},
    "priceEstimated": false,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "Kärcher",
      "Модель": "Puzzi 8/1"
    },
    "kit": [],
    "images": ["img/catalog/karcher-puzzi81-vi.jpg"],
    "sourceRow": 38
  },
  {
    "id": "ada-grounddrill2",
    "slug": "benzobur-ada-grounddrill2",
    "image": "img/catalog/ada-grounddrill2-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "garden",
    "name": "Бензобур ADA Ground Drill-2",
    "brand": "ADA",
    "price": 1200,
    "rates": {"2": 1000, "7": 900},
    "priceEstimated": false,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "ADA",
      "Модель": "Ground Drill-2"
    },
    "kit": [],
    "images": ["img/catalog/ada-grounddrill2-vi.jpg"],
    "sourceRow": 39
  },
  {
    "id": "ballu-bdi70lp",
    "slug": "osushitel-vozdukha-ballu-bdi70lp",
    "image": "img/catalog/ballu-bdi70lp-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "climate",
    "name": "Осушитель воздуха Ballu BDI 70LP",
    "brand": "Ballu",
    "price": 1500,
    "priceEstimated": true,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "Ballu",
      "Модель": "BDI 70LP"
    },
    "kit": [],
    "images": ["img/catalog/ballu-bdi70lp-vi.jpg"],
    "sourceRow": 40
  },
  {
    "id": "ballu-bdi100l",
    "slug": "osushitel-vozdukha-ballu-bdi100l",
    "image": "img/catalog/ballu-bdi100l-vi.jpg",
    "page": true,
    "technicalOnly": true,
    "cat": "climate",
    "name": "Осушитель воздуха Ballu BDI 100L",
    "brand": "Ballu",
    "price": 2200,
    "priceEstimated": true,
    "stock": null,
    "tasks": [],
    "short": "",
    "specs": {
      "Марка": "Ballu",
      "Модель": "BDI 100L"
    },
    "kit": [],
    "images": ["img/catalog/ballu-bdi100l-vi.jpg"],
    "sourceRow": 41
  }
]);


window.TOOLS.filter(t => t.sourceRow).forEach(t => {t.tasks = ({"perforators": ["demolition", "drilling"], "drills": ["drilling"], "cutting": ["concrete"], "cleaning": ["walls", "floor"], "climate": ["heat"], "lighting": ["electric"], "measure": ["drilling"], "power": ["electric"], "construction": ["concrete"], "garden": ["garden"], "grinding": ["floor"]})[t.cat] || [];});

// Краткие параметры вместо рекламных описаний.
window.TOOLS.forEach(tool => {
  if (tool.offerOnly) return;
  tool.technicalOnly = true;
  tool.short = Object.entries(tool.specs).slice(0, 3).map(([key, value]) => key + ": " + value).join(" · ");
  if (tool.images) tool.images = tool.images.slice(0, 2);
});

window.CATEGORIES.push({id:'ladders', name:'Лестницы и стремянки', icon:'hammer'});
window.TOOLS.push({
  "id": "ladders",
  "slug": "lestnitsy-i-stremyanki",
  "name": "Лестницы и стремянки",
  "cat": "ladders",
  "brand": "3 варианта",
  "page": true,
  "technicalOnly": true,
  "price": 330,
  "rates": {
    "2": 280,
    "7": 250
  },
  "short": "Стремянка 1 м · Трансформер 2 м · Телескопическая лестница 6 м",
  "stock": null,
  "specs": {},
  "tasks": [],
  "kit": [],
  "image": "img/catalog/ladders.png",
  "images": [
    "img/catalog/ladders.png"
  ],
  "imageAlts": [
    "Лестницы и стремянки"
  ],
  "variants": [
    {
      "id": "ladder-1m",
      "label": "Стремянка",
      "height": "1 м",
      "name": "Алюминиевая двусторонняя стремянка 1 м",
      "price": 330,
      "rates": {
        "2": 280,
        "7": 250
      },
      "specs": {
        "Высота": "1 м",
        "Материал": "Алюминий",
        "Подъём": "Двусторонний",
        "Ограничители": "Есть",
        "Конструкция": "Складная"
      }
    },
    {
      "id": "ladder-2m",
      "label": "Трансформер",
      "height": "2 м",
      "name": "Алюминиевая стремянка-трансформер 2 м",
      "price": 750,
      "rates": {
        "2": 620,
        "7": 480
      },
      "specs": {
        "Высота в разложенном виде": "2 м",
        "Максимальная высота": "4 м",
        "Материал": "Алюминий",
        "Количество секций": "4",
        "Конструкция": "Шарнирная",
        "Опорные планки": "2",
        "Конфигурация": "Изменяемая",
        "В сложенном виде": "Компактная"
      }
    },
    {
      "id": "ladder-6m",
      "label": "Лестница",
      "height": "6 м",
      "name": "Стальная телескопическая лестница 6 м",
      "price": 700,
      "rates": {
        "2": 600,
        "7": 500
      },
      "specs": {
        "Максимальная высота": "6 м",
        "Материал": "Сталь",
        "Тип лестницы": "Приставная",
        "Высота": "Регулируемая",
        "Секции": "Телескопические, выдвижные",
        "Опорная планка": "Есть"
      }
    }
  ]
});

window.CATEGORIES.push({id:'presses', name:'Гидравлические прессы', icon:'hammer'});
window.TOOLS.push({
  "id": "presses",
  "slug": "gidravlicheskie-pressy-kvt",
  "name": "Гидравлические прессы КВТ",
  "cat": "presses",
  "brand": "КВТ",
  "page": true,
  "technicalOnly": true,
  "price": 500,
  "rates": {
    "2": 380,
    "7": 300
  },
  "short": "ПГР-70 · ПГР-300 · Для опрессовки кабельных наконечников",
  "stock": null,
  "specs": {},
  "tasks": [
    "electric"
  ],
  "kit": [],
  "image": "img/catalog/kvt-pgr.png",
  "images": [
    "img/catalog/kvt-pgr.png"
  ],
  "imageAlts": [
    "Гидравлические прессы КВТ"
  ],
  "variants": [
    {
      "id": "kvt-pgr-70",
      "label": "4–70 мм²",
      "height": "ПГР-70",
      "name": "Ручной гидравлический пресс КВТ ПГР-70",
      "price": 500,
      "rates": {
        "2": 380,
        "7": 300
      },
      "specs": {
        "Диапазон сечений": "4–70 мм²",
        "Максимальное усилие": "5 т",
        "Вес": "4,5 кг",
        "Сменные матрицы": "Набор",
        "Кейс для транспортировки": "Есть"
      }
    },
    {
      "id": "kvt-pgr-300",
      "label": "10–300 мм²",
      "height": "ПГР-300",
      "name": "Ручной гидравлический пресс КВТ ПГР-300",
      "price": 600,
      "rates": {
        "2": 480,
        "7": 400
      },
      "specs": {
        "Диапазон сечений": "10–300 мм²",
        "Максимальное усилие": "12 т",
        "Вес": "10 кг",
        "Сменные матрицы": "Набор",
        "Кейс для транспортировки": "Есть"
      }
    }
  ]
});

// Порядок при открытии каталога и подтверждённое владельцем наличие.
window.TOOLS.forEach(tool => {
  const order = ["zubr-zsh30", "vactool-b12m20", "zubr-zsh-p45", "aspro-2000e", "resanta-220", "uni-t-ut300a-plus", "makita-hm0870", "ballu-bkr3", "ladders", "presses"];
  const index = order.indexOf(tool.id);
  if (index >= 0) { tool.catalogPriority = order.length - index; tool.confirmedAvailable = true; }
});
