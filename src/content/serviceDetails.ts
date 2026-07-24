import type { Faq, Locale, Service } from "@/src/types/content";

export type ServiceDetails = {
  intro: string;
  suitable: string[];
  tasks: string[];
  technology: string[];
  factors: string[];
  documents: string[];
  faq: Faq[];
  photoSlots: string[];
};

const introductions: Record<Locale, Record<string, string>> = {
  lv: {
    geo: "Inženierģeoloģiskā izpēte palīdz noskaidrot grunts uzbūvi un īpašības pirms projektēšanas vai būvniecības. Darbu apjomu pielāgo būves iecerei un projektētāja uzdevumam.",
    water:
      "Ūdens ieguves urbuma risinājums sākas ar objekta un ģeoloģisko apstākļu izvērtēšanu. Urbšana, nostiprināšana un turpmāka aprīkošana tiek skatīta kā viena ūdensapgādes sistēma.",
    pump: "Jau izurbta dziļurbuma aprīkošana nodrošina ūdens padevi, aizsargā urbuma galvu un rada apstākļus drošai iekārtu ekspluatācijai un apkopei.",
    spice:
      "Ūdens spice ir sekls ūdens ieguves risinājums, ko var izmantot tikai piemērotos grunts un gruntsūdens apstākļos. Pirms ierīkošanas jāizvērtē vieta un paredzētais patēriņš.",
    thermal:
      "Ģeotermālā sistēma izmanto zemē uzkrāto siltumu. Vertikālais zemes kontūrs, siltumsūknis un ēkas apkures sistēma jāprojektē kā savstarpēji saistīts risinājums.",
    irrigation:
      "Automātiskā apūdeņošana ļauj vienmērīgi piegādāt ūdeni dārziem, parkiem, sporta laukumiem, siltumnīcām un lauksaimniecības teritorijām.",
    "geothermal-drilling":
      "Ģeotermālie urbumi paredzēti vertikālo zemes siltuma zondu ievietošanai. Urbumu skaitu, izvietojumu un dziļumu nosaka sistēmas projekts un objekta apstākļi.",
    "heat-pumps":
      "Siltumsūknis pārnes apkārtējā vidē uzkrāto siltumu uz ēkas apkures un karstā ūdens sistēmu. Iekārtas veidu un jaudu izvēlas pēc aprēķina.",
  },
  ru: {
    geo: "Инженерно-геологические изыскания помогают определить строение и свойства грунтов до проектирования или строительства. Объём работ подбирается под будущий объект и задание проектировщика.",
    water:
      "Решение для водяной скважины начинается с оценки участка и геологических условий. Бурение, крепление и дальнейшее обустройство рассматриваются как единая система водоснабжения.",
    pump: "Обустройство готовой скважины обеспечивает подачу воды, защищает устье и создаёт условия для безопасной эксплуатации и обслуживания оборудования.",
    spice:
      "Водяная игла — неглубокий источник, применимый только при подходящих грунтовых и гидрогеологических условиях. До монтажа оцениваются место и планируемый расход воды.",
    thermal:
      "Геотермальная система использует тепло грунта. Вертикальный контур, тепловой насос и отопление здания проектируются как взаимосвязанный комплекс.",
    irrigation:
      "Автоматический полив обеспечивает равномерную подачу воды для садов, парков, спортивных площадок, теплиц и сельскохозяйственных территорий.",
    "geothermal-drilling":
      "Геотермальные скважины создаются для вертикальных грунтовых зондов. Их количество, расположение и глубина определяются проектом системы и условиями участка.",
    "heat-pumps":
      "Тепловой насос передаёт тепло окружающей среды в систему отопления и горячего водоснабжения. Тип и мощность оборудования выбираются расчётом.",
  },
  en: {
    geo: "Engineering geological investigation establishes ground structure and properties before design or construction. The scope follows the proposed building and the designer’s brief.",
    water:
      "A water-well solution starts with a review of the site and geological conditions. Drilling, casing and completion are treated as one water-supply system.",
    pump: "Well completion provides water delivery, protects the wellhead and creates safe conditions for operating and maintaining the equipment.",
    spice:
      "A shallow driven well is suitable only where ground and groundwater conditions permit. The location and expected water demand must be reviewed first.",
    thermal:
      "A geothermal system uses heat stored in the ground. The vertical ground loop, heat pump and building heating system must be designed as one integrated solution.",
    irrigation:
      "Automatic irrigation distributes water evenly across gardens, parks, sports grounds, greenhouses and agricultural areas.",
    "geothermal-drilling":
      "Geothermal boreholes receive vertical ground loops. Their number, position and depth follow the system design and actual site conditions.",
    "heat-pumps":
      "A heat pump transfers ambient heat into the building heating and hot-water system. Equipment type and capacity are selected through calculation.",
  },
};

const labels = {
  lv: {
    suitable: ["Privātmājām", "Komerciāliem objektiem", "Jaunbūvei vai esošas sistēmas pārbūvei"],
    tasks: [
      "Izvērtēt objekta apstākļus",
      "Izvēlēties tehniski pamatotu risinājumu",
      "Sagatavot rezultātu turpmākai projektēšanai vai ekspluatācijai",
    ],
    technology: [
      "Sākotnējā informācija un objekta analīze",
      "Darbu apjoma un tehnoloģijas saskaņošana",
      "Lauka darbi, montāža vai urbšana",
      "Pārbaude un rezultāta nodošana",
    ],
    factors: [
      "Objekta atrašanās vieta un piekļuve tehnikai",
      "Grunts un hidroģeoloģiskie apstākļi",
      "Darbu apjoms, dziļums un izvēlētās iekārtas",
      "Papildu montāžas un inženiertehniskie darbi",
    ],
    documents: [
      "Objekta adrese vai kadastra apzīmējums",
      "Zemesgabala plāns",
      "Īss ieceres un vajadzīgā rezultāta apraksts",
    ],
    faq: [
      {
        question: "Vai cenu var noteikt bez objekta datiem?",
        answer:
          "Tikai ļoti aptuveni. Piedāvājumam nepieciešama vismaz atrašanās vieta, uzdevums un informācija par piekļuvi.",
      },
      {
        question: "Kad būs zināms precīzs darbu apjoms?",
        answer:
          "Pēc sākotnējās informācijas izvērtēšanas un, ja vajadzīgs, objekta apsekošanas vai papildu izpētes.",
      },
    ],
  },
  ru: {
    suitable: [
      "Для частных домов",
      "Для коммерческих объектов",
      "Для нового строительства или реконструкции системы",
    ],
    tasks: [
      "Оценить условия объекта",
      "Выбрать технически обоснованное решение",
      "Подготовить результат для проектирования или эксплуатации",
    ],
    technology: [
      "Сбор данных и анализ объекта",
      "Согласование объёма и технологии",
      "Изыскания, бурение или монтаж",
      "Проверка и передача результата",
    ],
    factors: [
      "Местоположение и доступ техники",
      "Грунтовые и гидрогеологические условия",
      "Объём, глубина и выбранное оборудование",
      "Дополнительные монтажные и инженерные работы",
    ],
    documents: [
      "Адрес или кадастровое обозначение",
      "План земельного участка",
      "Краткое описание задачи и ожидаемого результата",
    ],
    faq: [
      {
        question: "Можно ли назвать цену без данных объекта?",
        answer:
          "Только ориентировочно. Для предложения нужны хотя бы местоположение, задача и информация о доступе.",
      },
      {
        question: "Когда станет известен точный объём работ?",
        answer:
          "После оценки исходных данных и, при необходимости, осмотра участка или дополнительного исследования.",
      },
    ],
  },
  en: {
    suitable: ["Private homes", "Commercial properties", "New construction or an existing-system upgrade"],
    tasks: [
      "Assess actual site conditions",
      "Select a technically justified solution",
      "Deliver an outcome ready for design or operation",
    ],
    technology: [
      "Initial information and site review",
      "Agreement of scope and method",
      "Investigation, drilling or installation",
      "Testing and handover",
    ],
    factors: [
      "Location and equipment access",
      "Ground and hydrogeological conditions",
      "Scope, depth and selected equipment",
      "Additional installation and engineering work",
    ],
    documents: ["Site address or cadastral reference", "Plot plan", "Short brief and required outcome"],
    faq: [
      {
        question: "Can the price be set without site data?",
        answer:
          "Only as a rough indication. A proposal needs at least the location, brief and access information.",
      },
      {
        question: "When is the exact scope known?",
        answer:
          "After the initial information is reviewed and, where needed, after a site visit or additional investigation.",
      },
    ],
  },
} satisfies Record<Locale, Omit<ServiceDetails, "intro" | "photoSlots">>;

const photoSubjects: Record<Locale, Record<string, string[]>> = {
  lv: {
    geo: ["Speciālists veic grunts izpēti objektā", "Grunts paraugi un ģeoloģiskais griezums"],
    water: ["Ūdens dziļurbuma urbšana ar uzņēmuma tehniku", "Gatavs urbuma mezgls objektā"],
    pump: ["Iegremdējamā sūkņa un urbuma galvas montāža", "Hidroakumulators un vadības automātika"],
    spice: ["Ūdens spices ierīkošana objektā", "Sūkņa pieslēgums pie gatavas spices"],
    thermal: ["Vertikālā zemes siltuma zondes izbūve", "Siltumsūknis tehniskajā telpā"],
    irrigation: ["Automātiskās laistīšanas montāža dārzā", "Darbojošies laistītāji gatavā objektā"],
    "geothermal-drilling": [
      "Maza izmēra urbšanas iekārta ģeotermālajā objektā",
      "Zondes ievietošana sagatavotā urbumā",
    ],
    "heat-pumps": ["Uzstādīts siltumsūknis tehniskajā telpā", "Meistars iestata siltumsūkņa vadību"],
  },
  ru: {},
  en: {},
};

photoSubjects.ru = Object.fromEntries(
  Object.keys(photoSubjects.lv).map((id) => [
    id,
    [
      `Реальная фотография компании: ${introductions.ru[id].split(".")[0].toLowerCase()}`,
      "Крупный план оборудования или результата на объекте",
    ],
  ]),
);
photoSubjects.en = Object.fromEntries(
  Object.keys(photoSubjects.lv).map((id) => [
    id,
    [
      `Company project photo: ${introductions.en[id].split(".")[0].toLowerCase()}`,
      "Close view of the installed equipment or completed result",
    ],
  ]),
);

export function getServiceDetails(locale: Locale, service: Service): ServiceDetails {
  return {
    intro: introductions[locale][service.id],
    ...labels[locale],
    photoSlots: photoSubjects[locale][service.id],
  };
}
