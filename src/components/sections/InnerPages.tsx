import Link from "next/link";
import {
  ArrowRight,
  Check,
  CircleDollarSign,
  ClipboardList,
  Droplets,
  FileCheck2,
  Leaf,
  Mail,
  MapPin,
  Mountain,
  Phone,
  Recycle,
  Settings2,
} from "lucide-react";
import { QuoteForm } from "@/src/components/forms/QuoteForm";
import { ProjectGrid } from "@/src/components/sections/ProjectGrid";
import { getServiceDetails } from "@/src/content/serviceDetails";
import { Breadcrumbs } from "@/src/components/ui/Breadcrumbs";
import { FAQAccordion } from "@/src/components/ui/FAQAccordion";
import { PhotoPlaceholder } from "@/src/components/ui/PhotoPlaceholder";
import { localizedHref, serviceHref } from "@/src/lib/i18n";
import type { Project, Service, SiteContent } from "@/src/types/content";

function InnerHero({
  c,
  eyebrow,
  title,
  lead,
}: {
  c: SiteContent;
  eyebrow: string;
  title: string;
  lead: string;
}) {
  return (
    <section className="inner-hero">
      <div className="container">
        <Breadcrumbs
          items={[{ label: c.nav.home, href: localizedHref(c.locale, "home") }, { label: eyebrow }]}
        />
        <div className="eyebrow eyebrow--light">
          <span />
          {eyebrow}
        </div>
        <h1>{title}</h1>
        <p>{lead}</p>
      </div>
    </section>
  );
}

export function ServicesPage({ c }: { c: SiteContent }) {
  const titles =
    c.locale === "lv"
      ? [
          "Ģeoloģija un izpēte",
          "Ūdensapgāde un urbumi",
          "Kanalizācija un notekūdeņu attīrīšana",
          "Ģeotermālā apkure un enerģija",
          "Apūdeņošana",
        ]
      : c.locale === "ru"
        ? [
            "Геология и изыскания",
            "Водоснабжение и скважины",
            "Канализация и очистка стоков",
            "Геотермальное отопление и энергия",
            "Системы полива",
          ]
        : [
            "Geology and investigation",
            "Water supply and wells",
            "Sewerage and wastewater treatment",
            "Geothermal energy",
            "Irrigation",
          ];
  const grouped = [
    [c.services[0]],
    [c.services[1], c.services[2]],
    [c.services[3], c.services[4]],
    [c.services[5], c.services[7], c.services[8]],
    [c.services[6]],
  ];
  return (
    <>
      <InnerHero
        c={c}
        eyebrow={c.nav.services}
        title={
          c.locale === "lv"
            ? "Zemes dzīļu kompetence vienuviet"
            : c.locale === "ru"
              ? "Все компетенции по работе с грунтом — в одной команде"
              : "Subsurface expertise in one place"
        }
        lead={c.directions.lead}
      />
      <section className="section">
        <div className="container service-categories">
          {grouped.map((services, i) => (
            <article key={titles[i]} className={`category category--${i}`}>
              <div className="category__head">
                <span>0{i + 1}</span>
                {i === 0 ? (
                  <Mountain />
                ) : i === 1 ? (
                  <Droplets />
                ) : i === 2 ? (
                  <Recycle />
                ) : i === 3 ? (
                  <Leaf />
                ) : (
                  <Settings2 />
                )}
                <h2>{titles[i]}</h2>
              </div>
              <div>
                {services.map((service) => (
                  <div className="category__service" key={service.id}>
                    <h3>{service.title}</h3>
                    <p>{service.summary}</p>
                    <Link href={serviceHref(c.locale, service.id)}>
                      {c.common.learnMore}
                      <ArrowRight />
                    </Link>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="cta-band">
        <div className="container">
          <div>
            <span>{c.nav.services}</span>
            <h2>{c.contact.title}</h2>
            <p>{c.contact.lead}</p>
          </div>
          <Link className="button" href={`${localizedHref(c.locale, "contacts")}#quote`}>
            {c.common.quote}
            <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}

export function ServiceDetailPage({ c, service }: { c: SiteContent; service: Service }) {
  const details = getServiceDetails(c.locale, service);
  const copy =
    c.locale === "lv"
      ? {
          suitable: "Kam pakalpojums piemērots",
          tasks: "Kādus uzdevumus risina",
          process: "Kā notiek darbs",
          costs: "Kas veido izmaksas",
          documents: "Kas vajadzīgs no klienta",
          photos: "Kādi uzņēmuma foto jāpievieno",
          faq: "Biežākie jautājumi",
          related: "Saistītie pakalpojumi",
        }
      : c.locale === "ru"
        ? {
            suitable: "Для кого подходит",
            tasks: "Какие задачи решает",
            process: "Как проходит работа",
            costs: "Что формирует стоимость",
            documents: "Что нужно от клиента",
            photos: "Какие фотографии компании добавить",
            faq: "Частые вопросы",
            related: "Связанные услуги",
          }
        : {
            suitable: "Who it suits",
            tasks: "Problems it solves",
            process: "How the work proceeds",
            costs: "What shapes the cost",
            documents: "What we need from you",
            photos: "Company photos to add",
            faq: "Frequently asked questions",
            related: "Related services",
          };
  const related = c.services.filter(({ id }) => id !== service.id).slice(0, 3);
  return (
    <>
      <section className={`service-hero service-hero--${service.tone}`}>
        <div className="container">
          <Breadcrumbs
            items={[
              { label: c.nav.home, href: localizedHref(c.locale, "home") },
              { label: c.nav.services, href: localizedHref(c.locale, "services") },
              { label: service.title },
            ]}
          />
          <div className="service-hero__grid">
            <div>
              <div className="eyebrow eyebrow--light">
                <span />
                {service.category}
              </div>
              <h1>{service.title}</h1>
              <p>{details.intro}</p>
              <Link className="button" href={`${localizedHref(c.locale, "contacts")}#quote`}>
                {c.common.quote}
                <ArrowRight />
              </Link>
            </div>
            <PhotoPlaceholder
              className="photo-placeholder--service"
              filename={`service-${service.id}-hero.png`}
              priority
              label={details.photoSlots[0]}
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container detail-intro-grid">
          <article>
            <div className="eyebrow">
              <span />
              {copy.suitable}
            </div>
            <h2>{copy.suitable}</h2>
            <ul className="check-list">
              {details.suitable.map((item) => (
                <li key={item}>
                  <Check />
                  {item}
                </li>
              ))}
            </ul>
          </article>
          <article>
            <div className="eyebrow">
              <span />
              {copy.tasks}
            </div>
            <h2>{copy.tasks}</h2>
            <ul className="check-list">
              {details.tasks.map((item) => (
                <li key={item}>
                  <Check />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="section section--mineral">
        <div className="container">
          <div className="section-heading">
            <div className="eyebrow">
              <span />
              {copy.process}
            </div>
            <h2>{copy.process}</h2>
          </div>
          <ol className="horizontal-process horizontal-process--four">
            {details.technology.map((item, index) => (
              <li key={item}>
                <span>0{index + 1}</span>
                <h3>{item}</h3>
                <p>{c.process[Math.min(index, c.process.length - 1)].text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container split-cards">
          <article>
            <CircleDollarSign />
            <h2>{copy.costs}</h2>
            <ul>
              {details.factors.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="notice">{c.form.lead}</p>
          </article>
          <article>
            <FileCheck2 />
            <h2>{copy.documents}</h2>
            <ul>
              {details.documents.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>{c.contact.lead}</p>
          </article>
        </div>
      </section>

      <section className="section section--photo-slots">
        <div className="container">
          <div className="section-heading">
            <div className="eyebrow eyebrow--light">
              <span />
              {copy.photos}
            </div>
            <h2>{copy.photos}</h2>
          </div>
          <div className="photo-slot-grid">
            {details.photoSlots.map((label, index) => (
              <PhotoPlaceholder
                key={label}
                filename={`service-${service.id}-${String(index + 1).padStart(2, "0")}.png`}
                label={label}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container faq-layout">
          <div>
            <div className="eyebrow">
              <span />
              FAQ
            </div>
            <h2>{copy.faq}</h2>
          </div>
          <FAQAccordion items={details.faq} />
        </div>
      </section>

      <section className="section section--mineral">
        <div className="container">
          <div className="section-heading">
            <div className="eyebrow">
              <span />
              {copy.related}
            </div>
            <h2>{copy.related}</h2>
          </div>
          <div className="related-grid">
            {related.map((item) => (
              <Link key={item.id} href={serviceHref(c.locale, item.id)}>
                <span>{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <ArrowRight />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="quote">
        <div className="container form-layout">
          <div>
            <div className="eyebrow">
              <span />
              {c.common.quote}
            </div>
            <h2>{c.form.title}</h2>
            <p>{c.form.lead}</p>
          </div>
          <QuoteForm c={c} />
        </div>
      </section>
    </>
  );
}

export function CostsPage({ c }: { c: SiteContent }) {
  const copy =
    c.locale === "lv"
      ? {
          title: "Izmaksas bez izdomāta cenrāža",
          lead: "Katrs objekts atšķiras. Sākotnējo piedāvājumu sagatavojam pēc vietas, uzdevuma un tehnisko apstākļu izvērtēšanas.",
          heading: "Kas ietekmē pakalpojuma izmaksas",
          note: "Formas rezultāts ir tikai sākotnējs pieprasījums. Galīgo apjomu un cenu apstiprina speciālists.",
        }
      : c.locale === "ru"
        ? {
            title: "Стоимость без выдуманного прайса",
            lead: "Каждый объект отличается. Предварительное предложение готовится после оценки места, задачи и технических условий.",
            heading: "Что влияет на стоимость",
            note: "Результат формы — только предварительный запрос. Итоговый объём и цену подтверждает специалист.",
          }
        : {
            title: "Cost guidance without invented prices",
            lead: "Every site is different. We prepare an initial proposal after reviewing the location, brief and technical conditions.",
            heading: "What affects the cost",
            note: "The form creates a preliminary enquiry only. A specialist confirms the final scope and price.",
          };
  const details = getServiceDetails(c.locale, c.services[1]);
  return (
    <>
      <InnerHero c={c} eyebrow={c.paths.costs} title={copy.title} lead={copy.lead} />
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div className="eyebrow">
              <span />
              {copy.heading}
            </div>
            <h2>{copy.heading}</h2>
          </div>
          <div className="cost-grid">
            {details.factors
              .concat([
                c.locale === "lv"
                  ? "Sūkņa tips un sistēmas komplektācija"
                  : c.locale === "ru"
                    ? "Тип насоса и комплектация системы"
                    : "Pump type and system configuration",
                c.locale === "lv"
                  ? "Zondu skaits un siltumsūkņa jauda"
                  : c.locale === "ru"
                    ? "Количество зондов и мощность теплового насоса"
                    : "Number of loops and heat-pump capacity",
              ])
              .map((item, index) => (
                <article key={item}>
                  <span>0{index + 1}</span>
                  <h3>{item}</h3>
                </article>
              ))}
          </div>
        </div>
      </section>
      <section className="section section--mineral" id="quote">
        <div className="container form-layout">
          <div>
            <div className="eyebrow">
              <span />
              {c.common.quote}
            </div>
            <h2>{c.form.title}</h2>
            <p>{copy.note}</p>
          </div>
          <QuoteForm c={c} />
        </div>
      </section>
    </>
  );
}

export function FAQPage({ c }: { c: SiteContent }) {
  const title =
    c.locale === "lv"
      ? "Atbildes par izpēti, urbumiem, kanalizāciju un apkuri"
      : c.locale === "ru"
        ? "Ответы об изысканиях, скважинах, канализации и отоплении"
        : "Answers about investigation, wells, sewerage and heating";
  const extraItems =
    c.locale === "lv"
      ? [
          {
            question: "Kad izvēlēties bioloģisko septiķi?",
            answer:
              "Ja objektam nav pieejama centralizētā kanalizācija un nepieciešama visu sadzīves notekūdeņu attīrīšana. Iekārtas jaudu un novadīšanas veidu izvēlas pēc slodzes un objekta apstākļiem.",
          },
          {
            question: "Ko ietver dziļurbuma aprīkošana?",
            answer:
              "Atkarībā no projekta tā var ietvert sūkni, spiediena cauruli, elektrības kabeli, hidroakumulatoru, vadības automātiku, urbuma galvu un savienojumu ar ēku.",
          },
          {
            question: "Kā izvēlas siltumsūkņa jaudu?",
            answer:
              "Pēc ēkas siltuma slodzes, karstā ūdens vajadzībām, apkures sistēmas un izvēlētā ārējā siltuma avota.",
          },
          {
            question: "Vai apūdeņošanu var sadalīt zonās?",
            answer:
              "Jā. Sistēmu projektē atbilstoši teritorijas daļām, augu vajadzībām, ūdens avotam un pieejamajam spiedienam.",
          },
        ]
      : c.locale === "ru"
        ? [
            {
              question: "Когда стоит выбрать биологический септик?",
              answer:
                "Когда к объекту нельзя подключить центральную канализацию и требуется очистка всех бытовых стоков. Производительность и способ отвода воды выбирают по нагрузке и условиям участка.",
            },
            {
              question: "Что входит в обустройство скважины?",
              answer:
                "В зависимости от проекта: насос, напорная труба, кабель, гидроаккумулятор, автоматика, оголовок и соединение с домом.",
            },
            {
              question: "Как выбирается мощность теплового насоса?",
              answer:
                "По тепловой нагрузке здания, потребности в горячей воде, системе отопления и выбранному источнику внешнего тепла.",
            },
            {
              question: "Можно ли разделить полив на зоны?",
              answer:
                "Да. Зоны проектируются по участкам территории, потребностям растений, источнику воды и доступному давлению.",
            },
          ]
        : [
            {
              question: "When should a biological septic system be considered?",
              answer:
                "Where no public sewer is available and all domestic wastewater requires treatment. Unit capacity and discharge method follow the expected load and site conditions.",
            },
            {
              question: "What can well completion include?",
              answer:
                "Depending on the design: pump, pressure pipe, cable, pressure vessel, controls, wellhead and the connection to the building.",
            },
            {
              question: "How is heat-pump capacity selected?",
              answer:
                "From the building heat load, hot-water demand, heating distribution and the selected ambient heat source.",
            },
            {
              question: "Can irrigation be divided into zones?",
              answer:
                "Yes. Zones follow different site areas, plant demand, the water source and available pressure.",
            },
          ];
  const items = [...c.faq, ...extraItems];
  return (
    <>
      <InnerHero c={c} eyebrow="FAQ" title={title} lead={c.directions.lead} />
      <section className="section">
        <div className="container faq-layout">
          <div>
            <div className="eyebrow">
              <span />
              FAQ
            </div>
            <h2>{title}</h2>
          </div>
          <FAQAccordion items={items} />
        </div>
      </section>
    </>
  );
}

export function PrivacyPage({ c }: { c: SiteContent }) {
  const copy =
    c.locale === "lv"
      ? {
          title: "Privātuma politika",
          lead: "Kā GEOLOGS.LV izmanto pieteikuma formā norādīto informāciju.",
          sections: [
            [
              "Kādus datus saņemam",
              "Vārdu, tālruni, e-pastu, objekta atrašanās vietu un informāciju, ko pats norādāt pieteikumā.",
            ],
            [
              "Kāpēc datus izmantojam",
              "Lai atbildētu uz pieprasījumu, precizētu tehnisko uzdevumu un sagatavotu piedāvājumu.",
            ],
            [
              "Datu saņēmēji",
              "Dati jāapstrādā tikai GEOLOGS.LV komandai un pieslēgtajiem e-pasta vai CRM pakalpojumu sniedzējiem.",
            ],
            [
              "Jūsu tiesības",
              "Jūs varat lūgt piekļuvi saviem datiem, to labošanu vai dzēšanu, rakstot uz vietnē norādīto e-pastu.",
            ],
          ],
        }
      : c.locale === "ru"
        ? {
            title: "Политика конфиденциальности",
            lead: "Как GEOLOGS.LV использует информацию из формы заявки.",
            sections: [
              [
                "Какие данные мы получаем",
                "Имя, телефон, email, местоположение объекта и сведения, которые вы самостоятельно указываете в заявке.",
              ],
              [
                "Зачем используются данные",
                "Чтобы ответить на запрос, уточнить техническую задачу и подготовить предложение.",
              ],
              [
                "Получатели данных",
                "Данные должны обрабатываться только командой GEOLOGS.LV и подключёнными поставщиками email или CRM.",
              ],
              [
                "Ваши права",
                "Вы можете запросить доступ, исправление или удаление своих данных по указанному на сайте email.",
              ],
            ],
          }
        : {
            title: "Privacy policy",
            lead: "How GEOLOGS.LV uses information submitted through the enquiry form.",
            sections: [
              [
                "Data we receive",
                "Your name, phone, email, site location and the information you choose to include in the enquiry.",
              ],
              ["Why we use it", "To respond, clarify the technical brief and prepare a proposal."],
              [
                "Data recipients",
                "Data should be processed only by the GEOLOGS.LV team and connected email or CRM providers.",
              ],
              [
                "Your rights",
                "You can request access, correction or deletion by emailing the address published on this site.",
              ],
            ],
          };
  return (
    <>
      <InnerHero c={c} eyebrow={copy.title} title={copy.title} lead={copy.lead} />
      <section className="section">
        <div className="container legal-content">
          {copy.sections.map(([title, text]) => (
            <section key={title}>
              <h2>{title}</h2>
              <p>{text}</p>
            </section>
          ))}
          <p className="verification-note">{c.footer.verify}</p>
        </div>
      </section>
    </>
  );
}

export function GeothermalPage({ c }: { c: SiteContent }) {
  const t =
    c.locale === "lv"
      ? {
          title: "Ģeotermālā apkure",
          lead: "Vertikālie zemes siltuma zondi un siltumsūknis veido sistēmu, kuras parametri tiek pielāgoti ēkas slodzei un konkrētā zemesgabala apstākļiem.",
          fit: "Kam risinājums ir piemērots",
          fitItems: [
            "Jaunbūvēm un renovējamiem privātmāju objektiem",
            "Komerciālām ēkām ar aprēķināmu siltuma slodzi",
            "Objektiem, kur iespējams nodrošināt piekļuvi urbšanas tehnikai",
          ],
          tech: "Kā sistēma top",
          costs: "Kas ietekmē izmaksas",
          docs: "Kas vajadzīgs sākotnējai izvērtēšanai",
          factors: [
            "Ēkas aprēķina siltuma slodze",
            "Grunts un hidroģeoloģiskie apstākļi",
            "Zondu skaits un dziļums",
            "Piekļuve urbšanas tehnikai",
            "Siltumsūkņa jauda un komplektācija",
            "Iekšējo tīklu un montāžas apjoms",
          ],
          documents: [
            "Objekta adrese un zemesgabala plāns",
            "Ēkas projekts vai platība un siltumtehniskie dati",
            "Informācija par esošo vai plānoto apkures sistēmu",
          ],
        }
      : c.locale === "ru"
        ? {
            title: "Геотермальное отопление",
            lead: "Вертикальные грунтовые зонды и тепловой насос образуют систему, параметры которой подбираются под тепловую нагрузку здания и условия участка.",
            fit: "Для каких объектов подходит",
            fitItems: [
              "Новые и реконструируемые частные дома",
              "Коммерческие здания с рассчитанной тепловой нагрузкой",
              "Участки, где возможен доступ буровой техники",
            ],
            tech: "Как создаётся система",
            costs: "Что влияет на стоимость",
            docs: "Что нужно для первичной оценки",
            factors: [
              "Расчётная тепловая нагрузка",
              "Грунтовые и гидрогеологические условия",
              "Количество и глубина зондов",
              "Доступ буровой техники",
              "Мощность и комплектация теплового насоса",
              "Объём внутренних сетей и монтажа",
            ],
            documents: [
              "Адрес и план участка",
              "Проект здания либо площадь и теплотехнические данные",
              "Данные о существующей или планируемой системе отопления",
            ],
          }
        : {
            title: "Geothermal heating",
            lead: "Vertical ground loops and a heat pump form an integrated system sized to the building load and actual ground conditions.",
            fit: "Where it fits",
            fitItems: [
              "New-build and renovated private homes",
              "Commercial buildings with a defined heat load",
              "Sites with suitable access for drilling equipment",
            ],
            tech: "How the system is delivered",
            costs: "What shapes the cost",
            docs: "What we need for an initial review",
            factors: [
              "Calculated building heat load",
              "Ground and hydrogeological conditions",
              "Number and depth of boreholes",
              "Drilling equipment access",
              "Heat pump capacity and configuration",
              "Internal distribution and installation scope",
            ],
            documents: [
              "Site address and plot plan",
              "Building design or area and thermal data",
              "Existing or planned heating system information",
            ],
          };
  const process = c.process.map((item, index) =>
    index === 1
      ? {
          ...item,
          text:
            c.locale === "lv"
              ? "Aprēķinām siltuma slodzi un izvērtējam zondu izvietojumu."
              : c.locale === "ru"
                ? "Рассчитываем тепловую нагрузку и оцениваем размещение зондов."
                : "We calculate the heat load and assess borehole placement.",
        }
      : item,
  );
  const faq = c.faq.slice(1);
  return (
    <>
      <section className="service-hero service-hero--energy">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: c.nav.home, href: localizedHref(c.locale, "home") },
              { label: c.nav.services, href: localizedHref(c.locale, "services") },
              { label: t.title },
            ]}
          />
          <div className="service-hero__grid">
            <div>
              <div className="eyebrow eyebrow--light">
                <span />
                {c.nav.geothermal}
              </div>
              <h1>{t.title}</h1>
              <p>{t.lead}</p>
              <Link className="button" href={`${localizedHref(c.locale, "contacts")}#quote`}>
                {c.common.quote}
                <ArrowRight />
              </Link>
            </div>
            <div className="geo-diagram" aria-label="Vertical geothermal system diagram">
              <div className="geo-diagram__house">
                <Leaf />
              </div>
              <div className="geo-diagram__ground">
                <i />
                <i />
                <i />
                <span />
              </div>
              <small>{c.hero.imageNote}</small>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container two-column">
          <div>
            <div className="eyebrow">
              <span />
              {t.fit}
            </div>
            <h2>{t.fit}</h2>
            <p>{t.lead}</p>
          </div>
          <ul className="check-list">
            {t.fitItems.map((item) => (
              <li key={item}>
                <Check />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section section--mineral">
        <div className="container">
          <div className="section-heading">
            <div className="eyebrow">
              <span />
              {t.tech}
            </div>
            <h2>{t.tech}</h2>
          </div>
          <ol className="horizontal-process">
            {process.map((item, i) => (
              <li key={item.title}>
                <span>0{i + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section">
        <div className="container split-cards">
          <article>
            <CircleDollarSign />
            <h2>{t.costs}</h2>
            <ul>
              {t.factors.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="notice">{c.form.lead}</p>
          </article>
          <article>
            <FileCheck2 />
            <h2>{t.docs}</h2>
            <ul>
              {t.documents.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>{c.contact.lead}</p>
          </article>
        </div>
      </section>
      <section className="section section--dark">
        <div className="container faq-layout">
          <div>
            <div className="eyebrow eyebrow--light">
              <span />
              FAQ
            </div>
            <h2>{t.title}</h2>
          </div>
          <FAQAccordion items={faq} />
        </div>
      </section>
      <section className="section" id="quote">
        <div className="container form-layout">
          <div>
            <div className="eyebrow">
              <span />
              {c.common.quote}
            </div>
            <h2>{c.form.title}</h2>
            <p>{c.form.lead}</p>
          </div>
          <QuoteForm c={c} />
        </div>
      </section>
    </>
  );
}

export function ProjectsPage({ c }: { c: SiteContent }) {
  return (
    <>
      <InnerHero
        c={c}
        eyebrow={c.nav.projects}
        title={
          c.locale === "lv"
            ? "Objekti un paveiktie darbi"
            : c.locale === "ru"
              ? "Объекты и выполненные работы"
              : "Projects and completed work"
        }
        lead={
          c.locale === "lv"
            ? "Publicējam tikai pārbaudāmus projektus. Šobrīd redzama CMS gatava kataloga struktūra un atzīmēti arhīva materiāli."
            : c.locale === "ru"
              ? "Публикуем только проверяемые проекты. Сейчас показана CMS-готовая структура каталога и отмеченные архивные материалы."
              : "We publish verifiable projects only. The catalogue currently demonstrates a CMS-ready structure and labelled archive material."
        }
      />
      <section className="section">
        <div className="container">
          <ProjectGrid
            projects={c.projects}
            locale={c.locale}
            projectsPath={c.paths.projects}
            allLabel={c.locale === "lv" ? "Visi" : c.locale === "ru" ? "Все" : "All"}
            photoLabel={
              c.locale === "lv"
                ? "Nepieciešams uzņēmuma foto"
                : c.locale === "ru"
                  ? "Нужно фото компании"
                  : "Company photo required"
            }
          />
        </div>
      </section>
    </>
  );
}

export function ProjectDetailPage({ c, project }: { c: SiteContent; project: Project }) {
  const copy =
    c.locale === "lv"
      ? {
          archive: "Projekta kartīte tiek papildināta",
          lead: "Šis materiāls atrasts vecā vietnes arhīvā. Pirms indeksēšanas jāpievieno pārbaudīti tehniskie dati un uzņēmuma fotogrāfijas.",
          task: "Klienta uzdevums",
          work: "Veiktie darbi",
          result: "Rezultāts",
          pending: "Informācija jāpapildina pēc uzņēmuma projekta dokumentācijas.",
          photos: [
            "Objekts pirms darbu sākuma",
            "GEOLOGS.LV tehnika darba procesā",
            "Gatavais rezultāts objektā",
          ],
        }
      : c.locale === "ru"
        ? {
            archive: "Карточка проекта дополняется",
            lead: "Материал найден в архиве старого сайта. До индексации нужно добавить проверенные технические данные и фотографии компании.",
            task: "Задача клиента",
            work: "Выполненные работы",
            result: "Результат",
            pending: "Информацию нужно дополнить по проектной документации компании.",
            photos: [
              "Объект до начала работ",
              "Техника GEOLOGS.LV в процессе работы",
              "Готовый результат на объекте",
            ],
          }
        : {
            archive: "Project case study in preparation",
            lead: "This item was found in the old-site archive. Verified technical data and company photography are required before indexing.",
            task: "Client brief",
            work: "Work completed",
            result: "Outcome",
            pending: "To be completed from the company project documentation.",
            photos: [
              "Site before work begins",
              "GEOLOGS.LV equipment during the work",
              "Completed result on site",
            ],
          };
  return (
    <>
      <InnerHero c={c} eyebrow={project.category} title={project.title} lead={project.summary} />
      <section className="section">
        <div className="container">
          <div className="verification-note project-notice">
            <ClipboardList />
            <span>
              <strong>{copy.archive}</strong>
              {copy.lead}
            </span>
          </div>
          <div className="project-detail-grid">
            {[copy.task, copy.work, copy.result].map((title) => (
              <article key={title}>
                <span>{project.location}</span>
                <h2>{title}</h2>
                <p>{copy.pending}</p>
              </article>
            ))}
          </div>
          <div className="photo-slot-grid project-photo-grid">
            {copy.photos.map((label, index) => (
              <PhotoPlaceholder
                key={label}
                filename={`project-${project.id}-${String(index + 1).padStart(2, "0")}.png`}
                label={label}
              />
            ))}
          </div>
        </div>
      </section>
      <section className="cta-band">
        <div className="container">
          <div>
            <span>{project.category}</span>
            <h2>{c.contact.title}</h2>
            <p>{c.contact.lead}</p>
          </div>
          <Link className="button" href={`${localizedHref(c.locale, "contacts")}#quote`}>
            {c.common.quote}
            <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}

export function AboutPage({ c }: { c: SiteContent }) {
  return (
    <>
      <InnerHero
        c={c}
        eyebrow={c.nav.about}
        title={
          c.locale === "lv"
            ? "Viena komanda darbam ar zemes dzīlēm"
            : c.locale === "ru"
              ? "Одна команда для работы с недрами"
              : "One team for subsurface engineering"
        }
        lead={c.directions.lead}
      />
      <section className="section">
        <div className="container about-grid">
          <div>
            <h2>
              {c.locale === "lv"
                ? "Kompetences, kas darbojas kopā"
                : c.locale === "ru"
                  ? "Компетенции, работающие вместе"
                  : "Capabilities designed to work together"}
            </h2>
            <p>{c.footer.summary}</p>
            <p>
              {c.locale === "lv"
                ? "Pieredzes gadi, komandas sastāvs, iekārtu modeļi, licences un garantijas šeit netiek izdomātas — sadaļas ir sagatavotas aizpildīšanai pēc dokumentu pārbaudes."
                : c.locale === "ru"
                  ? "Стаж, состав команды, модели техники, лицензии и гарантии здесь не выдуманы — разделы готовы к заполнению после проверки документов."
                  : "Years of experience, team size, equipment models, licences and warranties are not invented here; these fields await verified source material."}
            </p>
          </div>
          <div className="placeholder-panel">
            <Settings2 />
            <strong>
              {c.locale === "lv"
                ? "Nepieciešami uzņēmuma materiāli"
                : c.locale === "ru"
                  ? "Нужны материалы компании"
                  : "Company material required"}
            </strong>
            <ul>
              <li>
                {c.locale === "lv"
                  ? "Komandas un tehnikas foto"
                  : c.locale === "ru"
                    ? "Фото команды и техники"
                    : "Team and equipment photography"}
              </li>
              <li>
                {c.locale === "lv"
                  ? "Licences un sertifikāti"
                  : c.locale === "ru"
                    ? "Лицензии и сертификаты"
                    : "Licences and certificates"}
              </li>
              <li>
                {c.locale === "lv"
                  ? "Iekārtu saraksts"
                  : c.locale === "ru"
                    ? "Список оборудования"
                    : "Equipment list"}
              </li>
              <li>
                {c.locale === "lv"
                  ? "Garantijas nosacījumi"
                  : c.locale === "ru"
                    ? "Условия гарантии"
                    : "Warranty terms"}
              </li>
            </ul>
          </div>
        </div>
        <div className="container about-photo-grid">
          <PhotoPlaceholder
            filename="about-team.png"
            label={
              c.locale === "lv"
                ? "GEOLOGS.LV komandas kopfoto objektā"
                : c.locale === "ru"
                  ? "Общее фото команды GEOLOGS.LV на объекте"
                  : "GEOLOGS.LV team together on site"
            }
          />
          <PhotoPlaceholder
            filename="about-equipment.png"
            label={
              c.locale === "lv"
                ? "Uzņēmuma urbšanas tehnika un aprīkojums"
                : c.locale === "ru"
                  ? "Буровая техника и оборудование компании"
                  : "Company drilling rigs and equipment"
            }
          />
        </div>
      </section>
    </>
  );
}

export function ContactPage({ c }: { c: SiteContent }) {
  return (
    <>
      <InnerHero c={c} eyebrow={c.nav.contacts} title={c.contact.title} lead={c.contact.lead} />
      <section className="section">
        <div className="container contact-grid">
          <div className="contact-details">
            <a href={`tel:${c.contact.phone.replace(/\s/g, "")}`}>
              <Phone />
              <span>
                {c.form.phone}
                <strong>{c.contact.phone}</strong>
              </span>
            </a>
            <a href={`mailto:${c.contact.email}`}>
              <Mail />
              <span>
                {c.form.email}
                <strong>{c.contact.email}</strong>
              </span>
            </a>
            <div>
              <MapPin />
              <span>
                {c.form.location}
                <strong>{c.contact.address}</strong>
              </span>
            </div>
            <p className="verification-note">
              <ClipboardList />
              {c.contact.verification} {c.contact.hours}
            </p>
            <div className="map-placeholder">
              <MapPin />
              <strong>
                {c.locale === "lv"
                  ? "Karte tiks pievienota pēc adreses apstiprināšanas"
                  : c.locale === "ru"
                    ? "Карта будет добавлена после подтверждения адреса"
                    : "Map will be added after the address is confirmed"}
              </strong>
            </div>
          </div>
          <div id="quote" className="quote-panel">
            <h2>{c.form.title}</h2>
            <p>{c.form.lead}</p>
            <QuoteForm c={c} compact />
          </div>
        </div>
      </section>
    </>
  );
}
