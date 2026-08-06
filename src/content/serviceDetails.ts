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
    septic:
      "Bioloģiskais septiķis pieņem sadzīves notekūdeņus no tualetes, dušas un virtuves un attīra tos ar mikroorganismu palīdzību. Tas ir autonoms risinājums objektiem bez centralizētās kanalizācijas, kas jāizvēlas pēc iedzīvotāju skaita, slodzes un grunts apstākļiem.",
    sewerage:
      "Ārējā kanalizācija savieno ēkas izvadu ar bioloģisko septiķi, uzkrāšanas tvertni vai centralizēto tīklu. Drošai sistēmas darbībai nepieciešams pareizs cauruļu slīpums, dziļums, kontrolaku izvietojums un pārdomāta notekūdeņu novadīšana.",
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
    septic:
      "Биологический септик принимает бытовые стоки от туалета, душа и кухни и очищает их с помощью микроорганизмов. В отличие от простой накопительной ёмкости или биотуалета, это полноценная автономная система для объектов без центральной канализации.",
    sewerage:
      "Наружная канализация соединяет выпуск из здания с биологическим септиком, накопительной ёмкостью или центральной сетью. Надёжная работа зависит от правильного уклона и глубины труб, расположения колодцев и выбранного способа отвода стоков.",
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
    septic:
      "A biological septic system receives wastewater from toilets, showers and kitchens and treats it through biological processes. Unlike a simple holding tank or portable toilet, it provides an autonomous wastewater solution for properties without a public sewer.",
    sewerage:
      "External sewerage connects the building outlet to a biological treatment unit, holding tank or public sewer. Reliable operation depends on correct pipe gradients and depth, inspection chamber placement and a suitable discharge arrangement.",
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

const wastewaterDetails: Record<Locale, Record<string, Omit<ServiceDetails, "intro" | "photoSlots">>> = {
  lv: {
    septic: {
      suitable: [
        "Privātmājām bez centralizētās kanalizācijas",
        "Viesu namiem un nelieliem komercobjektiem",
        "Esošas uzkrāšanas tvertnes vai kanalizācijas pārbūvei",
      ],
      tasks: [
        "Aprēķināt iekārtas jaudu pēc cilvēku skaita un notekūdeņu apjoma",
        "Izvēlēties attīrītā ūdens novadīšanas risinājumu",
        "Uzstādīt, pieslēgt un palaist bioloģisko attīrīšanas iekārtu",
      ],
      technology: [
        "Objekta, reljefa un grunts apstākļu izvērtēšana",
        "Iekārtas un cauruļvadu izvietojuma saskaņošana",
        "Būvbedres sagatavošana, montāža un pieslēgumi",
        "Sistēmas palaišana un apkopes nosacījumu izskaidrošana",
      ],
      factors: [
        "Pastāvīgo lietotāju skaits un diennakts slodze",
        "Grunts, gruntsūdens līmenis un vietas reljefs",
        "Attīrītā ūdens novadīšanas veids",
        "Piebraukšana tehnikai, elektrības un cauruļvadu pieslēgumi",
      ],
      documents: [
        "Zemesgabala plāns un ēkas kanalizācijas izvada vieta",
        "Pastāvīgo lietotāju skaits un objekta izmantošanas režīms",
        "Informācija par elektrības pieslēgumu un iespējamo novadīšanas vietu",
      ],
      faq: [
        {
          question: "Ar ko bioloģiskais septiķis atšķiras no biotualetes vai uzkrāšanas tvertnes?",
          answer:
            "Biotualete vai hermētiska tvertne galvenokārt uzkrāj saturu regulārai izvešanai. Bioloģiskā iekārta pieņem visus sadzīves notekūdeņus un tos attīra ar mikroorganismu palīdzību.",
        },
        {
          question: "Vai bioloģiskajam septiķim nepieciešama elektrība un apkope?",
          answer:
            "Lielākajai daļai aktīvās attīrīšanas iekārtu nepieciešama nepārtraukta elektrība. Periodiski jāpārbauda iekārtas darbība un jāizved liekās dūņas saskaņā ar ražotāja prasībām.",
        },
      ],
    },
    sewerage: {
      suitable: [
        "Privātmāju un komercobjektu ārējai kanalizācijai",
        "Pieslēgumam pie bioloģiskā septiķa vai centralizētā tīkla",
        "Jaunbūvei un esošas sistēmas rekonstrukcijai",
      ],
      tasks: [
        "Izplānot cauruļu trasi, slīpumu un nepieciešamo dziļumu",
        "Izbūvēt cauruļvadus, kontrolakas un pieslēguma mezglus",
        "Pārbaudīt sistēmas plūsmu un sagatavot to ekspluatācijai",
      ],
      technology: [
        "Ēkas izvada un pieslēguma punkta apsekošana",
        "Trases, augstuma atzīmju un materiālu saskaņošana",
        "Rakšana, pamatnes sagatavošana un cauruļu montāža",
        "Pārbaude, aizbēršana un teritorijas sakārtošana",
      ],
      factors: [
        "Trases garums, dziļums un cauruļu diametrs",
        "Grunts, reljefs un gruntsūdens līmenis",
        "Kontrolaku, pieslēgumu un sūkņu nepieciešamība",
        "Piekļuve tehnikai un seguma atjaunošanas apjoms",
      ],
      documents: [
        "Zemesgabala plāns ar ēkas un pieslēguma vietu",
        "Ēkas kanalizācijas izvada dziļums un diametrs",
        "Informācija par septiķi, tvertni vai centrālās kanalizācijas pieslēgumu",
      ],
      faq: [
        {
          question: "Kāpēc kanalizācijas cauruļu slīpums ir svarīgs?",
          answer:
            "Pārāk mazs slīpums kavē plūsmu, bet pārmērīgs slīpums var atdalīt ūdeni no cietajām daļiņām. Trasi izbūvē pēc aprēķinātām augstuma atzīmēm.",
        },
        {
          question: "Vai kanalizāciju var pieslēgt bioloģiskajam septiķim?",
          answer:
            "Jā. Ārējā kanalizācija nogādā notekūdeņus no ēkas līdz attīrīšanas iekārtai; abi risinājumi jāplāno kā viena sistēma.",
        },
      ],
    },
  },
  ru: {
    septic: {
      suitable: [
        "Для частных домов без центральной канализации",
        "Для гостевых домов и небольших коммерческих объектов",
        "Для замены выгребной ямы или накопительной ёмкости",
      ],
      tasks: [
        "Рассчитать производительность по числу пользователей и объёму стоков",
        "Выбрать способ отвода очищенной воды",
        "Смонтировать, подключить и запустить станцию биологической очистки",
      ],
      technology: [
        "Оценка участка, рельефа и грунтовых условий",
        "Согласование модели, размещения и трубопроводов",
        "Подготовка котлована, монтаж и подключение",
        "Пуск системы и инструктаж по обслуживанию",
      ],
      factors: [
        "Количество постоянных пользователей и суточная нагрузка",
        "Грунт, уровень грунтовых вод и рельеф",
        "Способ отвода очищенной воды",
        "Доступ техники, электричество и длина подключений",
      ],
      documents: [
        "План участка и место выхода канализации из здания",
        "Количество пользователей и режим эксплуатации объекта",
        "Информация об электричестве и возможном месте отвода воды",
      ],
      faq: [
        {
          question: "Чем биологический септик отличается от биотуалета или накопительной ёмкости?",
          answer:
            "Биотуалет и герметичная ёмкость в основном накапливают отходы для последующего вывоза. Биологическая станция принимает стоки от туалета, душа и кухни и очищает их микроорганизмами.",
        },
        {
          question: "Нужны ли электричество и обслуживание?",
          answer:
            "Большинству станций активной биологической очистки требуется постоянное питание. Систему нужно периодически проверять и удалять избыточный ил по инструкции производителя.",
        },
      ],
    },
    sewerage: {
      suitable: [
        "Для наружной канализации частных и коммерческих объектов",
        "Для подключения к биологическому септику или городской сети",
        "Для нового строительства и реконструкции",
      ],
      tasks: [
        "Рассчитать трассу, уклон и глубину труб",
        "Смонтировать трубопроводы, ревизионные колодцы и подключения",
        "Проверить свободный проход стоков и подготовить систему к эксплуатации",
      ],
      technology: [
        "Осмотр выпуска из здания и точки подключения",
        "Согласование трассы, отметок и материалов",
        "Земляные работы, подготовка основания и укладка труб",
        "Проверка, обратная засыпка и восстановление участка",
      ],
      factors: [
        "Длина, глубина и диаметр трубопровода",
        "Грунт, рельеф и уровень грунтовых вод",
        "Количество колодцев, подключений и необходимость насоса",
        "Доступ техники и объём восстановления покрытий",
      ],
      documents: [
        "План участка с домом и точкой подключения",
        "Глубина и диаметр канализационного выпуска",
        "Данные септика, накопительной ёмкости или центральной сети",
      ],
      faq: [
        {
          question: "Почему важен правильный уклон канализационной трубы?",
          answer:
            "Недостаточный уклон замедляет стоки, а чрезмерный может отделять воду от твёрдых частиц. Поэтому трассу укладывают по рассчитанным высотным отметкам.",
        },
        {
          question: "Можно ли соединить канализацию с биологическим септиком?",
          answer:
            "Да. Наружная канализация доставляет стоки от здания к очистной станции, поэтому трубы и септик проектируются как одна система.",
        },
      ],
    },
  },
  en: {
    septic: {
      suitable: [
        "Homes without access to a public sewer",
        "Guest houses and small commercial properties",
        "Replacement of a cesspit or holding tank",
      ],
      tasks: [
        "Size the unit for users and expected wastewater flow",
        "Select a suitable treated-water discharge arrangement",
        "Install, connect and commission the biological treatment unit",
      ],
      technology: [
        "Site, levels and ground-condition assessment",
        "Agreement of unit type, position and pipe routes",
        "Excavation, installation and service connections",
        "Commissioning and maintenance briefing",
      ],
      factors: [
        "Number of users and daily wastewater load",
        "Ground conditions, groundwater and site levels",
        "Treated-water discharge method",
        "Equipment access, power and connection lengths",
      ],
      documents: [
        "Site plan and building sewer outlet location",
        "Number of users and occupancy pattern",
        "Power availability and proposed discharge location",
      ],
      faq: [
        {
          question: "How is a biological septic system different from a portable toilet or holding tank?",
          answer:
            "Portable toilets and sealed tanks mainly store waste for removal. A biological unit receives wastewater from toilets, showers and kitchens and treats it using microorganisms.",
        },
        {
          question: "Does the system require power and maintenance?",
          answer:
            "Most active biological treatment units require continuous power. Operation should be checked periodically and excess sludge removed according to the manufacturer’s instructions.",
        },
      ],
    },
    sewerage: {
      suitable: [
        "External drainage for homes and commercial properties",
        "Connections to a biological unit or public sewer",
        "New construction and system replacement",
      ],
      tasks: [
        "Set out the route, gradient and installation depth",
        "Install pipes, inspection chambers and connections",
        "Test wastewater flow and prepare the system for use",
      ],
      technology: [
        "Survey of the building outlet and connection point",
        "Agreement of route, levels and materials",
        "Excavation, bedding preparation and pipe installation",
        "Testing, backfilling and reinstatement",
      ],
      factors: [
        "Pipe length, depth and diameter",
        "Ground conditions, levels and groundwater",
        "Inspection chambers, connections and pumping requirements",
        "Equipment access and reinstatement scope",
      ],
      documents: [
        "Site plan with building and connection point",
        "Building outlet depth and diameter",
        "Treatment-unit, holding-tank or public-sewer information",
      ],
      faq: [
        {
          question: "Why does sewer pipe gradient matter?",
          answer:
            "Too little gradient slows the flow, while excessive gradient can separate water from solids. Pipework is therefore installed to calculated level marks.",
        },
        {
          question: "Can the sewerage connect to a biological septic system?",
          answer:
            "Yes. External sewerage carries wastewater from the building to the treatment unit, so both parts should be designed and installed as one system.",
        },
      ],
    },
  },
};

const photoSubjects: Record<Locale, Record<string, string[]>> = {
  lv: {
    geo: ["Speciālists veic grunts izpēti objektā", "Grunts paraugi un ģeoloģiskais griezums"],
    water: ["Ūdens dziļurbuma urbšana ar uzņēmuma tehniku", "Gatavs urbuma mezgls objektā"],
    pump: ["Iegremdējamā sūkņa un urbuma galvas montāža", "Hidroakumulators un vadības automātika"],
    septic: [
      "Bioloģiskā septiķa montāža sagatavotā būvbedrē",
      "Attīrīšanas iekārtas pieslēgumi un palaišana",
    ],
    sewerage: [
      "Ārējo kanalizācijas cauruļu izbūve objektā",
      "Kontrolaka un pieslēgums pie attīrīšanas iekārtas",
    ],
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
  const specific = wastewaterDetails[locale][service.id];
  return {
    intro: introductions[locale][service.id],
    ...(specific ?? labels[locale]),
    photoSlots: photoSubjects[locale][service.id],
  };
}
