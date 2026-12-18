// Content of the homepage: only facts from veon/client.json (ids in comments).
export const WA_NUMBER = "380503822883"; // company.contacts.messengers[0]
export const wa = (text: string): string => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

export const contacts = {
  phoneMain: { label: "+38 (044) 455 78 33", href: "tel:+380444557833" }, // company.contacts.phones[3] (блог)
  phones: [
    { label: "+38 (044) 455 78 33", href: "tel:+380444557833" },
    { label: "+38 (044) 423-05-21", href: "tel:+380444230521" },
    { label: "+380 44 423 82 29", href: "tel:+380444238229" },
    { label: "+380 50 304 67 26", href: "tel:+380503046726" },
  ],
  whatsapp: { label: "+380 50 382 2883" },
  email: "sales@mehbud.com.ua", // company.contacts.emails[0]
  address: "03142, Київ, вул. Академіка Кримського, 4а", // company.contacts.addresses[0]
  addressNote: "біля ст. м. «Академмістечко»",
  map: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Київ, вул. Академіка Кримського, 4а"),
  hours: "Пн–Чт 09:00–18:00, Пт 09:00–17:00", // company.contacts.hours[0]
};

export const socials = [ // socials, confirmed only
  { name: "Facebook", href: "https://www.facebook.com/ZavodMehbud/" },
  { name: "Instagram", href: "https://www.instagram.com/mehbud1/" },
  { name: "YouTube", href: "https://www.youtube.com/c/MehbudUa" },
];

export const waGeneral = wa("Добрий день! Хочу прорахунок. Напрям: … Розміри: … Місто: …");

export type Dir = {
  id: string; key: string; name: string; short: string; ral: string; ralName: string;
  items: string; guides: string[]; cta: string; wa: string; tone: "dark" | "light";
};

// business_lines + назви статей блогу (seo/data/crawl.json)
export const directions: Dir[] = [
  {
    id: "dir-parkany", key: "parkany", name: "Паркани та огорожі", short: "Паркани", ral: "RAL 7016", ralName: "антрацитово-сірий",
    items: "Паркан-жалюзі, ворота, хвіртки, алюмінієві огорожі, стовпи.",
    guides: ["Вибір матеріалу для паркану: переваги та недоліки", "Глухі та провітрювані паркани: порівняння і вибір", "Високі паркани: конструкції, висота та критерії вибору"],
    cta: "Порахувати паркан у WhatsApp", wa: wa("Добрий день! Хочу прорахунок паркану. Довжина: … Висота: … Місто: …"), tone: "dark",
  },
  {
    id: "dir-fasady", key: "fasady", name: "Фасадні системи", short: "Фасади", ral: "RAL 9006", ralName: "біле алюмінієве",
    items: "Навісні вентильовані фасади, фасадні касети.",
    guides: ["Касетний фасад: сучасність та солідність", "Чому два однакових кольори RAL з різних партій можуть відрізнятися на сонці"],
    cta: "Порахувати фасад у WhatsApp", wa: wa("Добрий день! Хочу прорахунок фасаду. Об'єкт: … Площа: … Місто: …"), tone: "light",
  },
  {
    id: "dir-steli", key: "steli", name: "Стельові системи", short: "Стелі", ral: "RAL 8017", ralName: "шоколадно-коричневий",
    items: "Кубоподібні, рейкові, касетні та Т-подібні стелі.",
    guides: ["Підвісні стелі для офісних та адміністративних будівель", "Металеві стелі у вестибюлях готелів"],
    cta: "Порахувати стелю у WhatsApp", wa: wa("Добрий день! Хочу прорахунок стелі. Тип: … Площа: … Місто: …"), tone: "dark",
  },
  {
    id: "dir-sad", key: "sad", name: "Сад та город", short: "Сад", ral: "RAL 6005", ralName: "мохово-зелений",
    items: "Металеві вироби для саду та городу.",
    guides: ["Високі грядки: оптимальне рішення для вашого городу", "Високі грядки. Користь. Краса. Зручність."],
    cta: "Порахувати сад у WhatsApp", wa: wa("Добрий день! Хочу прорахунок для саду. Що потрібно: … Розміри: … Місто: …"), tone: "dark",
  },
];

export const custom = {
  id: "dir-eskiz", name: "Індивідуальні вироби з металу за ескізом",
  text: "Надішліть ескіз, фото або креслення — завод виготовить виріб під ваші розміри.",
  cta: "Надіслати ескіз у WhatsApp",
  wa: wa("Добрий день! Хочу виріб з металу за ескізом. Ескіз або фото додаю. Розміри: … Місто: …"),
};

export type Guide = { title: string; dir: string; date?: string };
export const guides: Guide[] = [
  { title: "Накривки для стовпів огорожі: матеріали, розміри й монтаж", dir: "parkany", date: "18.12.2026" }, // S-F004
  { title: "Вибір матеріалу для паркану: переваги та недоліки", dir: "parkany" },
  { title: "Касетний фасад: сучасність та солідність", dir: "fasady" },
  { title: "Глухі та провітрювані паркани: порівняння і вибір", dir: "parkany" },
  { title: "Підвісні стелі для офісних та адміністративних будівель", dir: "steli" },
  { title: "Чому два однакових кольори RAL з різних партій можуть відрізнятися на сонці", dir: "fasady" },
  { title: "Високі паркани: конструкції, висота та критерії вибору", dir: "parkany" },
  { title: "Металеві стелі у вестибюлях готелів: створення ефекту преміальності", dir: "steli" },
  { title: "Чим кріпити тонколистовий метал: способи з’єднання деталей", dir: "fasady" },
  { title: "Високі грядки: оптимальне рішення для вашого городу", dir: "sad" },
  { title: "Психологія сприйняття висоти та прозорості огорож", dir: "parkany" },
  { title: "Високі грядки. Користь. Краса. Зручність.", dir: "sad" },
];

export const steps = [ // products_services[0..1]
  { name: "Гільйотинна різка", text: "Листовий метал ріжемо в розмір на власному обладнанні." },
  { name: "Гнуття на пресах", text: "Профіль, касету, планку гнемо на гідравлічних пресах." },
  { name: "Контроль якості", text: "Перевіряємо кожну партію перед відвантаженням." },
  { name: "Порошкове фарбування RAL", text: "Фарбуємо в колір за каталогом RAL.", paint: true },
  { name: "Доставка", text: "Відвантажуємо на об'єкт по всій Україні." },
];

export const people = [ // S-F011
  { name: "Іван Жиленков", role: "стельові системи" },
  { name: "Олександр Гук", role: "паркани та огорожі" },
  { name: "Анна Васильченко", role: "керівник відділу продажів і маркетингу" },
];

export const proServices = [ // products_services[2]
  "Технічна консультація та розробка вузлів",
  "Підбір систем під бюджет об'єкта",
  "Допомога з документацією і кресленнями",
  "Оперативний прорахунок",
  "Зразки для мудбордів",
  "Супровід проєкту до шеф-монтажу",
];

export const mailPro = `mailto:sales@mehbud.com.ua?subject=${encodeURIComponent("Запит на прорахунок — фасад / стеля")}&body=${encodeURIComponent("Добрий день!\n\nОб'єкт: …\nНапрям (фасад, стеля, паркан): …\nПлоща або довжина: …\nМісто: …\n\nКреслення — у вкладенні.")}`;
export const mailDealer = `mailto:sales@mehbud.com.ua?subject=${encodeURIComponent("Дилерська програма — партнерство")}&body=${encodeURIComponent("Добрий день!\n\nКомпанія: …\nМісто / регіон: …\nЩо цікавить: …")}`;
export const FUTURE = "Розділ у розробці";
