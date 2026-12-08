import type { LuerPairPreset } from "@/data/products/configurator/luer-combination";
import { getLuerSeriesPairConfig } from "@/data/products/configurator/luer-pairing";
import { fittingDetailText } from "@/data/products/detail/fitting-detail-copy.intl";
import { spanishLuerGuideText } from "@/data/products/detail/luer-fitting-series-guide.es";
import { frenchLuerGuideText } from "@/data/products/detail/luer-fitting-series-guide.fr";
import { koreanLuerGuideText } from "@/data/products/detail/luer-fitting-series-guide.ko";
import { russianLuerGuideText } from "@/data/products/detail/luer-fitting-series-guide.ru";
import { germanLuerGuideText } from "@/data/products/detail/luer-fitting-series-guide.de";
import { italianLuerGuideText } from "@/data/products/detail/luer-fitting-series-guide.it";
import { hindiLuerGuideText } from "@/data/products/detail/luer-fitting-series-guide.hi";
import { localizedFittingDiagramPath } from "@/data/products/detail/fitting-diagram-locales";
import { getRemainingFittingContent, type DetailFigure, type DetailSection } from "@/data/products/detail/remaining-fitting-detail.zh";
import { GuideBlock } from "./InstrumentGuideBlock";
import selectionBase from "./EaPumpDetailContent.module.css";
import selectionStyles from "./PipettingSelectionContent.module.css";
import figureStyles from "./InstrumentProductSections.module.css";

type LuerGuideLocale = "zh-CN" | "en" | "es" | "fr" | "ko" | "ru" | "de" | "it" | "hi";

function luerGuideText(value: string, locale: LuerGuideLocale) {
  if (locale === "es") return spanishLuerGuideText(value);
  if (locale === "fr") return frenchLuerGuideText(value);
  if (locale === "ko") return koreanLuerGuideText(value);
  if (locale === "ru") return russianLuerGuideText(value);
  if (locale === "de") return germanLuerGuideText(value);
  if (locale === "it") return italianLuerGuideText(value);
  if (locale === "hi") return hindiLuerGuideText(value);
  return fittingDetailText(value, locale);
}

const copyByPreset = {
  "inline-integral": {
    hi: {
      advantage: "प्रवाह वाली चारों असेंबली में मेल सिरे की ट्यूब का भीतरी व्यास एक जैसा और फ़ीमेल सिरे की ट्यूब का भीतरी व्यास एक जैसा रखकर CAD में तुलना की गई। LP + LS अक्ष की दिशा में सबसे कम जगह लेता है। LP की बॉडी और लॉकिंग हिस्सा एक ही टुकड़े में हैं, इसलिए यह उपकरण के भीतर कम जगह वाले सीधे जोड़ के लिए उपयुक्त है।",
      assembly: "मेल और फ़ीमेल टेपर सतहों को एक सीध में लाएँ और एक सिरे के घूमने के लिए जगह छोड़ें। कसने के बाद ट्यूब को उसके रास्ते पर स्थिर करें।",
    },
    it: {
      advantage: "A parità di diametro interno del tubo su ciascun lato, il confronto in CAD tra i quattro assiemi con passaggio del fluido mostra che LP + LS ha l’ingombro assiale minore. Il raccordo LP integra il corpo e il bloccaggio in un unico pezzo, adatto a collegamenti in linea compatti all’interno dello strumento.",
      assembly: "Allineate le superfici coniche di accoppiamento e lasciate spazio perché un’estremità possa ruotare. Fissate il tubo dopo il serraggio.",
    },
    de: {
      advantage: "Vergleicht man die vier durchströmten Baugruppen im CAD bei jeweils gleichen Schlauchinnendurchmessern auf der männlichen und auf der weiblichen Seite, beansprucht LP + LS den geringsten axialen Bauraum. Beim LP bilden Gehäuse und Verriegelung eine Einheit. Dadurch eignet sich die Kombination für kompakte gerade Verbindungen im Geräteinneren.",
      assembly: "Richten Sie die Kegelflächen aufeinander aus und lassen Sie Platz, damit sich eine Seite drehen lässt. Befestigen Sie die Schläuche nach dem Festziehen.",
    },
    ru: {
      advantage: "Если сравнить в CAD четыре проточные сборки с одинаковыми внутренними диаметрами трубок соответственно со стороны штекера и гнезда, узел LP + LS занимает меньше всего места по оси. У штекера LP корпус и фиксирующая часть выполнены как одна деталь, поэтому он подходит для компактного прямого соединения внутри прибора.",
      assembly: "Совместите сопрягаемые конусы и оставьте место для поворота одной из сторон. Закрепите трубки после затяжки.",
    },
    ko: {
      advantage: "수 루어 쪽과 암 루어 쪽의 튜브 내경을 각각 동일하게 맞춰 유체가 통과하는 네 가지 조합을 3D 모델로 비교하면, LP + LS가 축 방향으로 가장 적은 공간을 차지합니다. LP는 본체와 잠금부가 일체형이어서 장비 내부의 좁은 공간에서 튜브를 직선으로 연결하기에 적합합니다.",
      assembly: "암수 테이퍼를 맞추고 한쪽을 돌릴 수 있는 공간을 확보합니다. 체결한 뒤 튜브를 고정합니다.",
    },
    zh: {
      advantage: "按公端、母端分别采用相同软管内径的三维组合对比，LP + LS 在四种通液组合中轴向占用最短，适合仪器内部的紧凑直通布管。LP 将本体和锁紧部分做成一件，可直接与 LS 母端旋合。",
      assembly: "对正公母锥面，为一端留出转动空间。旋合后再固定软管走向。",
    },
    en: {
      advantage: "With the same male- and female-side tubing IDs across the four flow-through assemblies, the LP + LS has the shortest axial footprint in the CAD comparison. The LP combines the body and locking feature in one piece, making it suitable for compact in-line connections inside an instrument.",
      assembly: "Align the mating tapers and leave room for one side to turn. Secure the tubing after tightening.",
    },
    es: {
      advantage: "Al comparar en CAD las cuatro combinaciones con paso de fluido, usando los mismos diámetros interiores de tubo en los extremos macho y hembra, el conjunto LP + LS es el que menos espacio ocupa en sentido axial. El LP reúne el cuerpo y el mecanismo de bloqueo en una sola pieza, adecuada para conexiones en línea compactas dentro del instrumento.",
      assembly: "Alinee los conos de acoplamiento y deje espacio para que uno de los extremos gire. Fije el tubo después del apriete.",
    },
    fr: {
      advantage: "À diamètres intérieurs de tube identiques de chaque côté, la comparaison en CAO des quatre assemblages avec passage de fluide montre que le LP + LS présente le plus faible encombrement axial. Le LP réunit le corps et le mécanisme de verrouillage en une seule pièce et convient aux raccordements en ligne compacts à l’intérieur d’un instrument.",
      assembly: "Alignez les cônes d’accouplement et laissez suffisamment d’espace pour faire tourner une extrémité. Fixez le tube après le serrage.",
    },
  },
  "inline-rotating": {
    hi: {
      advantage: "LPR का लॉकिंग कॉलर स्टेम से अलग घूमता है। सीधा जोड़ कसते समय स्टेम और ट्यूब को उनकी जगह पर रखें। यह छोटी या पहले से स्थिर की गई ट्यूब के लिए खास तौर पर उपयोगी है।",
      assembly: "टेपर सतहों को एक सीध में लाएँ। कॉलर कसते समय स्टेम और ट्यूब को उनकी जगह पर थामे रखें।",
    },
    it: {
      advantage: "La ghiera LPR ruota indipendentemente dall’inserto. Tenete fermi l’inserto e il tubo durante il serraggio del collegamento in linea, soprattutto se il tubo è corto o già fissato.",
      assembly: "Allineate le superfici coniche di accoppiamento. Tenete fermi l’inserto e il tubo mentre serrate la ghiera.",
    },
    de: {
      advantage: "Der Verriegelungsring des LPR dreht sich unabhängig vom Einsatz. Halten Sie beim Festziehen der geraden Verbindung den Einsatz und den Schlauch in Position. Das ist bei kurzen oder bereits befestigten Schläuchen besonders hilfreich.",
      assembly: "Richten Sie die Kegelflächen aufeinander aus. Halten Sie Einsatz und Schlauch fest, während Sie den Verriegelungsring anziehen.",
    },
    ru: {
      advantage: "Кольцо LPR вращается независимо от сердечника. При затяжке прямого соединения удерживайте сердечник и трубку в нужном положении. Это особенно удобно для коротких или уже закреплённых трубок.",
      assembly: "Совместите сопрягаемые конусы. Удерживайте сердечник и трубку неподвижно и затяните кольцо.",
    },
    ko: {
      advantage: "LPR 잠금 링은 코어와 독립적으로 회전합니다. 특히 튜브가 짧거나 이미 고정된 직선 연결에서는 코어와 튜브의 위치를 유지한 채 잠금 링을 조일 수 있습니다.",
      assembly: "암수 테이퍼를 맞춥니다. 코어와 튜브를 움직이지 않게 잡고 잠금 링을 조입니다.",
    },
    zh: {
      advantage: "LPR 锁圈可相对芯子独立转动。直通连接时可稳住芯子和软管，只转动锁圈，适合走向已经固定或转动余量较小的短管。",
      assembly: "对正公母锥面，保持芯子和软管方向，再单独拧紧旋转锁圈。",
    },
    en: {
      advantage: "The LPR collar turns independently of the stem. Hold the stem and tubing in position while tightening the in-line connection, especially on short or already secured tubing runs.",
      assembly: "Align the mating tapers. Hold the stem and tubing steady while tightening the collar.",
    },
    es: {
      advantage: "El anillo del LPR gira de forma independiente respecto al vástago. Mantenga el vástago y el tubo en posición al apretar la unión en línea, sobre todo en tramos cortos o ya fijados.",
      assembly: "Alinee los conos de acoplamiento. Mantenga inmóviles el vástago y el tubo mientras aprieta el anillo.",
    },
    fr: {
      advantage: "La bague du LPR tourne indépendamment de l’insert. Maintenez l’insert et le tube en place pendant le serrage du raccordement en ligne, notamment si le tube est court ou déjà fixé.",
      assembly: "Alignez les cônes d’accouplement. Maintenez l’insert et le tube en place pendant le serrage de la bague.",
    },
  },
  "panel-rotating": {
    hi: {
      advantage: "PMLS फ़ीमेल फिटिंग को पैनल पर स्थिर रखता है, ताकि उपकरण के बाहर से लाइन जोड़ या खोल सकें। LPR का कॉलर अलग से कसा जा सकता है, जिससे बाहरी ट्यूब अपनी जगह रहती है।",
      assembly: "पहले फ़ीमेल फिटिंग को पैनल पर लगाएँ, फिर टेपर सतहों को एक सीध में लाएँ। बाहरी ट्यूब को उसकी जगह थामे रखें और मेल सिरे का कॉलर कसें।",
    },
    it: {
      advantage: "Il PMLS fissa il raccordo femmina al pannello e permette di accedervi dall’esterno dello strumento. La ghiera LPR si serra indipendentemente dall’inserto, così il tubo esterno resta in posizione.",
      assembly: "Fissate prima il raccordo femmina al pannello, poi allineate le superfici coniche. Tenete il tubo esterno in posizione mentre serrate la ghiera del raccordo maschio.",
    },
    de: {
      advantage: "PMLS befestigt den weiblichen Verbinder an der Schalttafel, sodass die Leitung von außen zugänglich bleibt. Der Verriegelungsring des LPR lässt sich unabhängig festziehen. Der äußere Schlauch bleibt dabei in seiner Lage.",
      assembly: "Befestigen Sie zuerst den weiblichen Verbinder an der Schalttafel und richten Sie dann die Kegelflächen aufeinander aus. Halten Sie den äußeren Schlauch in Position und ziehen Sie den Verriegelungsring am männlichen Verbinder an.",
    },
    ru: {
      advantage: "Гнездо PMLS крепится к панели, поэтому соединять и разъединять трубки можно снаружи прибора. Кольцо LPR можно затянуть отдельно, сохранив положение наружной трубки.",
      assembly: "Сначала закрепите гнездо на панели, затем совместите сопрягаемые конусы. Затяните кольцо штекера, не меняя положения наружной трубки.",
    },
    ko: {
      advantage: "PMLS는 암 루어를 패널에 고정하여 장비 바깥에서 연결하거나 분리할 수 있게 합니다. LPR은 잠금 링만 따로 조일 수 있어 바깥쪽 튜브가 원래 위치를 유지합니다.",
      assembly: "암 루어를 먼저 패널에 장착한 뒤 암수 테이퍼를 맞춥니다. 바깥쪽 튜브의 위치를 유지하면서 수 루어의 잠금 링을 조입니다.",
    },
    zh: {
      advantage: "PMLS 将母端固定在面板上，便于从设备外侧拆接管路。LPR 可单独旋紧锁圈，外侧软管已定位时也能保持原有走向。",
      assembly: "先按图固定穿板母端，再对正公母锥面。稳住外侧软管，单独拧紧公端锁圈。",
    },
    en: {
      advantage: "The PMLS anchors the female fitting to the panel for access from outside the instrument. The LPR collar tightens independently, keeping the external tubing in position.",
      assembly: "Mount the female fitting to the panel first, then align the mating tapers. Hold the external tubing in position while tightening the male collar.",
    },
    es: {
      advantage: "El PMLS fija el racor hembra al panel y permite acceder a él desde el exterior del instrumento. El anillo del LPR se aprieta de forma independiente y permite mantener el tubo exterior en su posición.",
      assembly: "Fije primero el racor hembra al panel y después alinee los conos de acoplamiento. Mantenga el tubo exterior en posición mientras aprieta el anillo del extremo macho.",
    },
    fr: {
      advantage: "Le PMLS fixe le raccord femelle au panneau pour permettre le branchement et le débranchement depuis l’extérieur de l’instrument. La bague du LPR se serre indépendamment, ce qui permet au tube extérieur de garder son orientation.",
      assembly: "Fixez d’abord le raccord femelle au panneau, puis alignez les cônes d’accouplement. Maintenez le tube extérieur en place pendant que vous serrez la bague du raccord mâle.",
    },
  },
  "panel-fixed": {
    hi: {
      advantage: "PMLS पैनल पर स्थिर कनेक्शन देता है। LPS के लॉकिंग कॉलर और स्टेम के बैठने की जगहें कसते समय उन्हें साथ रखती हैं। अगर बाहरी ट्यूब के घूमने की जगह है तो पूरे मेल सिरे को एक साथ घुमाकर कस सकते हैं।",
      assembly: "पहले पैनल-माउंट फ़ीमेल सिरे को स्थिर करें, फिर टेपर सतहों को एक सीध में लाएँ। मेल फिटिंग और कॉलर को साथ घुमाकर कसें। कसने के बाद बाहरी ट्यूब स्थिर करें।",
    },
    it: {
      advantage: "Il PMLS offre un punto di collegamento fisso sul pannello. I punti di posizionamento mantengono uniti la ghiera e l’inserto LPS durante il serraggio. L’estremità maschio si può ruotare come un unico pezzo se il tubo esterno ha spazio per ruotare insieme al raccordo.",
      assembly: "Fissate prima il raccordo femmina passaparete, poi allineate le superfici coniche. Ruotate insieme il raccordo maschio e la ghiera e fissate il tubo esterno dopo il serraggio.",
    },
    de: {
      advantage: "PMLS bietet einen festen Anschlusspunkt an der Schalttafel. Beim Festziehen halten die Fixierpunkte des LPS Einsatz und Verriegelungsring zusammen. Der männliche Verbinder kann als Einheit gedreht werden, wenn der äußere Schlauch genügend Platz zum Mitdrehen hat.",
      assembly: "Befestigen Sie zuerst den weiblichen Verbinder an der Schalttafel und richten Sie die Kegelflächen aufeinander aus. Drehen Sie den männlichen Verbinder zusammen mit dem Ring. Befestigen Sie den äußeren Schlauch nach dem Festziehen.",
    },
    ru: {
      advantage: "Гнездо PMLS образует неподвижную точку подключения на панели. Точки фиксации в узле LPS удерживают кольцо и сердечник вместе при затяжке. Штекер можно повернуть целиком, если снаружи панели достаточно места для поворота трубки вместе с ним.",
      assembly: "Сначала закрепите панельное гнездо, затем совместите сопрягаемые конусы. Поверните штекер вместе с кольцом и закрепите наружную трубку после затяжки.",
    },
    ko: {
      advantage: "PMLS는 패널에 고정된 연결점을 제공합니다. 위치 결정점에 맞물린 LPS의 잠금 링과 코어는 체결할 때 함께 돌아갑니다. 바깥쪽 튜브가 함께 회전할 공간이 있으면 수 루어 전체를 돌려 체결할 수 있습니다.",
      assembly: "패널 관통형 암 루어를 먼저 고정한 뒤 암수 테이퍼를 맞춥니다. 수 루어와 잠금 링을 함께 돌려 조이고 바깥쪽 튜브를 고정합니다.",
    },
    zh: {
      advantage: "PMLS 提供固定位点，LPS 的芯子与锁圈通过定位点结合，锁合时一起转动。外侧软管可随公端旋转时，可握住公端整体旋合，适合面板外侧留有转动余量的布管。",
      assembly: "先固定穿板母端，再对正公母锥面。公端本体与锁圈一起转动，锁合后再固定外侧软管。",
    },
    en: {
      advantage: "The PMLS provides a fixed connection point on the panel. Locating points keep the LPS collar and stem together during tightening, so the male end can be turned as a unit when there is room for the external tubing to turn with it.",
      assembly: "Secure the panel-mount female end first, then align the mating tapers. Turn the male fitting and collar together. Secure the external tubing after tightening.",
    },
    es: {
      advantage: "El PMLS proporciona un punto de conexión fijo en el panel. Los puntos de posicionamiento mantienen unidos el anillo y el vástago del LPS durante el apriete, de modo que el extremo macho puede girar como una sola pieza si hay espacio para que el tubo exterior gire con él.",
      assembly: "Fije primero el extremo hembra al panel y alinee los conos de acoplamiento. Gire juntos el racor macho y el anillo. Fije el tubo exterior después del apriete.",
    },
    fr: {
      advantage: "Le PMLS fournit un point de raccordement fixe au panneau. Des points de positionnement solidarisent la bague et l’insert du LPS pendant le serrage. L’extrémité mâle peut tourner d’un bloc si le tube extérieur dispose du dégagement nécessaire pour tourner avec elle.",
      assembly: "Fixez d’abord le raccord femelle au panneau, puis alignez les cônes d’accouplement. Faites tourner le corps mâle et sa bague ensemble. Fixez le tube extérieur après le serrage.",
    },
  },
  "female-port-plug": {
    hi: {
      advantage: "LPBL इस्तेमाल में न आने वाले LS फ़ीमेल लुअर पोर्ट में लॉक होता है। फ़ीमेल फिटिंग अपनी जगह रहती है और बाद में लाइन दोबारा जोड़ी जा सकती है। पकड़ने की रिंग से प्लग को संभालना और सही दिशा में लगाना आसान होता है। ट्यूब LS वाले सिरे पर लगती है।",
      assembly: "प्लग के टेपर को फ़ीमेल पोर्ट से मिलाकर लॉक करें। प्रवाह दोबारा शुरू करने से पहले प्लग निकालें और मेल व फ़ीमेल सिरों को फिर से जोड़ें।",
    },
    it: {
      advantage: "Il tappo LPBL si blocca in un attacco Luer femmina LS inutilizzato. Il raccordo femmina resta in sede per ricollegare la linea in seguito. L’anello di presa facilita la manipolazione e l’allineamento. Il tubo si collega sul lato LS.",
      assembly: "Allineate il cono del tappo all’attacco femmina e bloccatelo. Prima di ripristinare il flusso, rimuovete il tappo e ricollegate le estremità maschio e femmina.",
    },
    de: {
      advantage: "Der Stopfen LPBL verriegelt in einem ungenutzten weiblichen LS-Anschluss. Der vorhandene Verbinder bleibt für den späteren Wiederanschluss an seinem Platz. Der Zugring erleichtert die Handhabung und Ausrichtung des Stopfens. Der Schlauch wird auf der LS-Seite angeschlossen.",
      assembly: "Richten Sie den Kegel des Stopfens am weiblichen Anschluss aus und verriegeln Sie den Stopfen. Entfernen Sie ihn vor Wiederaufnahme des Durchflusses und verbinden Sie den männlichen und den weiblichen Anschluss erneut.",
    },
    ru: {
      advantage: "Заглушка LPBL фиксируется в свободном гнезде LS, которое остаётся на месте для повторного подключения. Кольцо позволяет удобно удерживать и центрировать заглушку. Трубка подключается со стороны LS.",
      assembly: "Совместите конус заглушки с гнездом и зафиксируйте заглушку. Перед возобновлением подачи жидкости снимите заглушку и соедините штекер и гнездо.",
    },
    ko: {
      advantage: "LPBL은 사용하지 않는 LS 암 루어 포트에 체결됩니다. 기존 암 루어를 그대로 두었다가 나중에 유로를 다시 연결할 수 있습니다. 손잡이 링 덕분에 플러그를 잡고 위치를 맞추기 쉽습니다. 튜브는 LS 쪽에 연결합니다.",
      assembly: "플러그의 테이퍼를 암 루어 포트에 맞춰 체결합니다. 유체를 다시 흘려보내기 전에 플러그를 빼고 암수 루어를 연결합니다.",
    },
    zh: {
      advantage: "LPBL 直接锁合在闲置的 LS 母鲁尔口上，保留原有母接头供后续接回管路。拉环便于拿取和对准，软管只接在 LS 一侧。",
      assembly: "将堵头与母鲁尔锥面对正并锁紧。恢复通液前，拆下堵头并重新接好公母端。",
    },
    en: {
      advantage: "The LPBL locks into an unused LS female Luer port, leaving the existing female fitting in place for future reconnection. The pull ring makes the plug easier to handle and align. Tubing connects on the LS side.",
      assembly: "Align the plug taper with the female port and lock it in place. Before restoring flow, remove the plug and reconnect the male and female ends.",
    },
    es: {
      advantage: "El LPBL se bloquea en un puerto Luer hembra LS sin uso y deja el racor hembra instalado para volver a conectar la línea más adelante. El anillo de extracción facilita la manipulación y la alineación del tapón. El tubo solo se conecta al lado LS.",
      assembly: "Alinee el cono del tapón con el puerto hembra y bloquéelo. Antes de restablecer el flujo, retire el tapón y vuelva a conectar los extremos macho y hembra.",
    },
    fr: {
      advantage: "Le bouchon LPBL se verrouille sur un orifice Luer femelle LS inutilisé. Le raccord femelle reste en place pour reconnecter le circuit ultérieurement. L’anneau de retrait facilite la prise en main et l’alignement. Le tube se raccorde uniquement du côté LS.",
      assembly: "Alignez le cône du bouchon sur l’orifice femelle et verrouillez-le. Avant de rétablir l’écoulement, retirez le bouchon puis reconnectez les extrémités mâle et femelle.",
    },
  },
} satisfies Record<LuerPairPreset, Record<"zh" | Exclude<LuerGuideLocale, "zh-CN">, { advantage: string; assembly: string }>>;

function LuerFigures({ figures, locale }: { figures: DetailFigure[]; locale: LuerGuideLocale }) {
  const t = (value: string) => luerGuideText(value, locale);
  const paired = figures.length > 1 ? " " + figureStyles.figuresPaired : "";
  return <div className={figureStyles.figures + paired}>
    {figures.map(figure => {
      const src = localizedFittingDiagramPath(figure.src, locale);
      return <figure className={figureStyles.figure} key={figure.src}>
        <a href={src} target="_blank" rel="noreferrer" aria-label={locale === "es" ? `Ampliar imagen: ${t(figure.alt)}` : locale === "fr" ? `Agrandir l’image : ${t(figure.alt)}` : locale === "ko" ? `이미지 확대: ${t(figure.alt)}` : locale === "ru" ? `Увеличить изображение: ${t(figure.alt)}` : locale === "de" ? `Abbildung vergrößern: ${t(figure.alt)}` : locale === "it" ? `Ingrandisci l’immagine: ${t(figure.alt)}` : locale === "hi" ? `चित्र बड़ा देखें: ${t(figure.alt)}` : t("查看大图：" + figure.alt)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={t(figure.alt)} width={1500} height={1500} loading="lazy" />
        </a>
        <figcaption>{t(figure.caption)}</figcaption>
      </figure>;
    })}
  </div>;
}

export default function LuerSeriesSelectionContent({ preset, locale }: { preset: LuerPairPreset; locale: LuerGuideLocale }) {
  const productTypeId = "luer-fittings";
  const pair = getLuerSeriesPairConfig({ productTypeId }, locale, preset);
  if (!pair || !pair.defaultPairChoice.femaleModel) return null;
  const male = getRemainingFittingContent({ productTypeId, model: pair.base.model });
  const female = getRemainingFittingContent({ productTypeId, model: pair.defaultPairChoice.femaleModel });
  if (!male || !female) return null;

  const zh = locale === "zh-CN";
  const copy = (chinese: string, english: string, spanish: string) => zh ? chinese : locale === "es" ? spanish : locale === "en" ? english : luerGuideText(chinese, locale);
  const isPlug = male.family === "LPBL";
  const isPanel = female.family === "PMLS";
  const localized = copyByPreset[preset][zh ? "zh" : locale];
  const t = (value: string) => luerGuideText(value, locale);
  const columns = [copy("选型项目", "Selection item", "Criterio de selección"), copy("配置与确认", "Configuration and checks", "Configuración y comprobaciones")] as const;
  const rows = (entries: readonly (readonly string[])[]) => entries.map(([label, value]) => [t(label), t(value), ""] as const);
  const maleSections = new Map(male.sections.map(section => [section.id, section]));
  const femaleSections = new Map(female.sections.map(section => [section.id, section]));
  const material = maleSections.get("materials");
  const materials = new Map([...(material?.rows ?? []), ...(femaleSections.get("materials")?.rows ?? [])].map(row => [row[0], row]));
  const combinations = maleSections.get("combinations");
  const structure = maleSections.get("luer-structure-selection");
  const panel = femaleSections.get("luer-panel-installation");
  const barb = (isPlug ? femaleSections : maleSections).get("expansion");
  const tools = maleSections.get("tools");
  const installation = maleSections.get("installation")?.bullets ?? [];
  const fittings = [male, female].flatMap(end => end.modelRows.map(([label, value]) => [
    end.family + " · " + t(label), t(value),
  ]));

  const inputs = [
    [copy("公母端配对", "Mating pair", "Pareja macho y hembra"), male.family + " + " + female.family],
    [copy("接管规格与颜色", "Tubing size and color", "Medida del tubo y color"),
      isPlug
        ? copy("堵头选材质与颜色，LS 母端按软管内径选择倒刺规格。", "Choose the plug material and color, then match the LS barb to the tubing ID.", "Elija el material y el color del tapón. Seleccione la espiga del racor LS según el diámetro interior del tubo.")
        : copy("公端和母端分别按 1.6、2.4 或 3.2 mm 软管内径选配，再核对各端的材质和颜色。", "Choose a tubing ID of 1.6, 2.4, or 3.2 mm for each end independently, then confirm the material and color for each side.", "Elija por separado un diámetro interior de tubo de 1,6, 2,4 o 3,2 mm para cada extremo. Después compruebe el material y el color de cada lado.")],
    [copy("保存配置", "Save configuration", "Guardar configuración"),
      isPanel
        ? copy("核对面板开孔、板厚和固定螺母。选配 LCR 色环时核对对应孔形，再确认各零件型号。", "Check the cutout, panel thickness, and mounting nut. Check the specified cutout when fitting an LCR identification ring, then verify each part number.", "Compruebe la abertura de montaje, el espesor del panel y la tuerca de fijación. Si monta un anillo de identificación LCR, compruebe la abertura especificada. Verifique después la referencia de cada pieza.")
        : copy("核对两件的型号与装配余量，保存成一组配置。", "Verify both part numbers and the assembly clearance before saving the configuration.", "Compruebe las referencias de ambas piezas y el espacio de montaje antes de guardar la configuración.")],
  ];

  const connectionSections = [
    combinations,
    isPanel ? panel : undefined,
    barb && {
      ...barb,
      intro: (isPlug
        ? copy("按 LS 母端所接软管的内径选倒刺。", "Match the LS female barb to its tubing ID.", "Seleccione la espiga del racor hembra LS según el diámetro interior del tubo.")
        : copy("按两侧软管各自的内径选择倒刺。", "Match each barb to the tubing ID on its side.", "Seleccione cada espiga según el diámetro interior del tubo de su lado."))
        + copy("壁厚、硬度和回弹会影响插入力、密封和抗拔。", " Wall thickness, hardness, and elastic recovery affect insertion force, sealing, and pull-off resistance.", " El espesor de la pared, la dureza y la recuperación elástica influyen en la fuerza de inserción, la estanqueidad y la resistencia al arrancamiento."),
      rows: barb.rows?.filter(([label]) => label !== "本型号名义尺寸算例"),
    },
    tools,
  ].filter((section): section is DetailSection => Boolean(section));

  return (
    <section id="fx-detail-selection" data-section="selection" data-luer-selection-guide={preset} lang={locale}
      className={selectionBase.content + " " + selectionStyles.guide + " " + selectionStyles.engineeringGuide}
      aria-label={copy("鲁尔接头选型与使用", "Luer fitting selection and use", "Selección y uso de racores Luer")}>
      <section className={selectionStyles.phase}>
        <h2>{copy("1 选型与配置", "1 Selection and configuration", "1 Selección y configuración")}</h2>
        <GuideBlock number="1.1" locale={locale} section={{
          id: "luer-structure-advantages", title: copy("结构与优势", "Design and benefits", "Diseño y ventajas"), intro: localized.advantage,
          note: preset === "inline-integral" ? copy("轴向占用按三维组合外廓比较，设备安装尺寸以选定组合的图纸为准。", "Axial footprint is based on the CAD assembly envelope. Use the selected assembly drawing for installation dimensions.", "El espacio axial se compara según las dimensiones exteriores del conjunto en CAD. Consulte el plano del conjunto elegido para conocer las cotas de instalación.") : undefined,
        }} />
        <GuideBlock number="1.2" columns={columns} locale={locale} section={{
          id: "luer-series-selection", title: copy("配对与选型", "Mating and selection", "Acoplamiento y selección"), intro: "", rows: rows(inputs),
        }} />
        <GuideBlock number="1.3" columns={[copy("代码段", "Code segment", "Segmento de código"), copy("含义", "Meaning", "Significado")]} locale={locale} section={{
          id: "luer-model-codes", title: copy("型号代码", "Part number codes", "Códigos de referencia"),
          intro: copy("按两端的系列代码核对接口、管径、材质和颜色。", "Check the interface, tubing size, material, and color against the family code for each end.", "Compruebe la conexión, la medida del tubo, el material y el color con el código de la familia de cada extremo."),
          rows: rows(fittings),
        }} />
        {material && <GuideBlock number="1.4" locale={locale} columns={[copy("材料", "Material", "Material"), copy("选材要求", "Selection considerations", "Criterios de selección")]} section={{
          id: "luer-materials", title: t(material.title),
          intro: copy("分别核对各端材料与工作液及清洗液的相容性，同时考虑浓度、温度和接触时间。", "Confirm compatibility with the process and cleaning fluids for each end. Consider concentration, temperature, and contact time.", "Compruebe la compatibilidad del material de cada extremo con los líquidos de proceso y de limpieza. Tenga en cuenta la concentración, la temperatura y el tiempo de contacto."),
          rows: rows([...materials.values()]), note: material.note && t(material.note),
        }} />}
      </section>
      <section className={selectionStyles.phase}>
        <h2>{copy("2 接口与安装", "2 Connections and installation", "2 Conexiones e instalación")}</h2>
        {structure?.visualItems && <GuideBlock number="2.1" locale={locale} section={{
          id: structure.id, title: t(structure.title), intro: t(structure.intro ?? ""),
          note: structure.bullets?.map(t).join(" "),
        }}>
          <LuerFigures figures={structure.visualItems.map(({ figure }) => figure)} locale={locale} />
        </GuideBlock>}
        {connectionSections.map((section, index) => {
          const visuals = section.visualItems?.map(item => item.figure);
          const figures = section.figures ?? visuals ?? (section.figure ? [section.figure] : []);
          const isCombination = section.id === "combinations";
          const headers = section.headers?.map(t);
          return <GuideBlock key={section.id} number={"2." + (index + (structure ? 2 : 1))} locale={locale}
            columns={headers ? [headers[0], headers[1]] : columns} section={{
              id: section.id, title: t(section.title),
              intro: isCombination ? copy("对照各图确认公母接口与配套件的位置，当前页配对见 1.2。", "Use the diagrams to identify the mating ends and accessories. See 1.2 for the pairing on this page.", "Use los esquemas para identificar los extremos de acoplamiento y los accesorios. Consulte el apartado 1.2 para ver la pareja de esta página.") : t(section.intro ?? ""),
              rows: section.rows && rows(section.rows),
              note: section.note && t(section.note),
              links: section.links?.map(link => ({ href: (zh ? "" : `/${locale}`) + link.href, label: t(link.label) })),
            }}>
            {figures.length > 0 && <LuerFigures figures={figures} locale={locale} />}
            {section.bullets && <ul>{section.bullets.map(bullet => <li key={bullet}>{t(bullet)}</li>)}</ul>}
          </GuideBlock>;
        })}
      </section>
      <GuideBlock number="3" heading="h2" locale={locale} section={{
        id: "luer-assembly-and-verification", title: copy("装配与密封检查", "Assembly and seal checks", "Montaje y comprobación de la estanqueidad"), intro: "",
        steps: [
          [copy("装配前", "Before assembly", "Antes del montaje"), t(installation[0] ?? "")],
          [copy("对接与锁合", "Mating and locking", "Acoplamiento y bloqueo"), localized.assembly],
          [copy("密封检查", "Seal check", "Comprobación de la estanqueidad"),
            isPlug ? copy("检查封堵处是否泄漏并确认堵头锁紧。恢复通液时检查重新装配的公母连接处。", "Check the plugged port for leaks and make sure the plug is secure. After reconnecting, check the Luer joint when flow resumes.", "Compruebe que no haya fugas en el puerto taponado y que el tapón esté bien fijado. Una vez restablecido el flujo, compruebe la unión Luer recién montada.")
              : copy("确认软管插接到位，再按实际工作液和工况检查通流、泄漏和锁紧状态。", "Confirm that the tubing is fully seated. Check flow, leakage, and locking under the intended operating conditions.", "Compruebe que el tubo esté insertado por completo. Verifique el paso del fluido, las fugas y el bloqueo con el líquido de trabajo y en las condiciones de uso previstas.")],
        ],
      }} />
      <GuideBlock number="4" heading="h2" locale={locale} section={{
        id: "luer-maintenance", title: copy("日常检查与维护", "Routine inspection and maintenance", "Inspección y mantenimiento periódicos"),
        intro: copy("停流并泄压后再拆卸。重复拆装后检查锥面、螺纹和锁圈，及时更换磨损件。重新装配后检查密封及软管是否受扭。", "Stop flow and relieve pressure before disconnecting. After repeated use, inspect the tapers, threads, and collar, and replace worn parts. After reassembly, check the seal and look for tubing twist.", "Detenga el flujo y descargue la presión antes de desmontar la unión. Tras varios montajes y desmontajes, inspeccione los conos, las roscas y el anillo de bloqueo y sustituya las piezas desgastadas. Después de volver a montar la unión, compruebe la estanqueidad y que el tubo no esté retorcido."),
      }} />
    </section>
  );
}
