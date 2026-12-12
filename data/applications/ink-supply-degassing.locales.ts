import type { LocaleCode } from '@/data/languages';
import { getDegassingModulePath } from '@/data/products/detail/degassing-module-locales';
import { degassingModuleZh } from '@/data/products/detail/degassing-module.zh';
import type { ApplicationSection } from './analytical-documents/types';
import { inkSupplyDegassingReference, inkSupplyDegassingSection } from './english-locales/degassing-review';
import { INK_SUPPLY_DEGASSING_SECTION_ID } from './ink-supply-degassing-route';

type DegassingSectionCopy = {
  title: string;
  tocLabel: string;
  introduction: string;
  verification: string;
  productTitle: string;
  productDescription: string;
  productAlt: string;
  viewDetails: string;
};

const translations: Record<Exclude<LocaleCode, 'en'>, DegassingSectionCopy> = {
  'zh-CN': {
    title: '供墨管路何时需要评估 EF-AG3-B 在线脱气？',
    tocLabel: '供墨在线脱气',
    introduction: '如果补墨流量和过滤器压降已满足设备要求，喷头上游仍反复出现气泡，先检查吸入侧是否进气，并确认更换墨水容器后是否完成预充。如果气泡由墨水中的溶解气体析出造成，可在喷头上游的供墨管路中评估{product}。透过膜的气体由真空侧抽走。',
    verification: '核对接液材料与实际墨水、清洗液的相容性。在实际墨温、流量和真空侧绝对压力下，测量脱气效果和液侧压降。装好组件后，记录喷头入口压力，观察补墨启动、停止及连续打印时组件下游有无气泡，并通过喷嘴检查图评估喷射状态。',
    productTitle: 'EF-AG3-B 在线真空脱气膜组件',
    productDescription: '查看接口规格、接液材料和水试参考曲线。',
    productAlt: 'EF-AG3-B 脱气膜组件正面，显示筒体和侧向液体接口',
    viewDetails: '查看产品详情',
  },
  es: {
    title: 'Cuándo evaluar la desgasificación en línea en la alimentación de tinta',
    tocLabel: 'Desgasificación de tinta en línea',
    introduction: 'Si el caudal de reposición y la pérdida de carga del filtro cumplen los requisitos de la impresora, pero siguen apareciendo burbujas antes del cabezal, compruebe primero si entra aire por el lado de aspiración y si se ha completado el cebado tras cambiar el depósito de tinta. Si el gas disuelto se desprende de la tinta, evalúe el {product} en la línea de alimentación antes del cabezal. El vacío extrae el gas que atraviesa la membrana.',
    verification: 'Compruebe la compatibilidad de los materiales en contacto con la tinta y el fluido de limpieza previstos. Mida el rendimiento de desgasificación y la pérdida de carga del lado del líquido a la temperatura y al caudal de trabajo de la tinta y con la presión absoluta prevista del lado de vacío. Tras instalar el módulo, registre la presión de entrada al cabezal y compruebe si aparecen burbujas aguas abajo al iniciar y detener la reposición y durante la impresión continua. Evalúe la inyección de tinta con un patrón de comprobación de boquillas.',
    productTitle: 'módulo de desgasificación por vacío en línea EF-AG3-B',
    productDescription: 'Consulte las especificaciones de las conexiones, los materiales en contacto con el líquido y las curvas de referencia de los ensayos con agua.',
    productAlt: 'Vista frontal del módulo EF-AG3-B con su cuerpo cilíndrico y la conexión lateral para líquido',
    viewDetails: 'Ver detalles del producto',
  },
  fr: {
    title: 'Quand évaluer le dégazage en ligne dans le circuit d’alimentation en encre',
    tocLabel: 'Dégazage de l’encre en ligne',
    introduction: 'Si le débit d’appoint et la perte de charge du filtre satisfont aux exigences de l’imprimante, mais que des bulles réapparaissent en amont de la tête d’impression, recherchez d’abord une entrée d’air côté aspiration et vérifiez l’amorçage après le remplacement du réservoir d’encre. Si le gaz dissous se libère de l’encre, évaluez le {product} dans la ligne d’alimentation en amont de la tête. Le vide évacue le gaz qui traverse la membrane.',
    verification: 'Vérifiez la compatibilité des matériaux en contact avec l’encre et le fluide de nettoyage prévus. Mesurez les performances de dégazage et la perte de charge côté liquide à la température et au débit de service de l’encre, ainsi qu’à la pression absolue prévue côté vide. Après installation, relevez la pression à l’entrée de la tête et vérifiez la présence de bulles en aval au démarrage et à l’arrêt de l’appoint, puis en impression continue. Évaluez l’éjection à l’aide d’une mire de contrôle des buses.',
    productTitle: 'module de dégazage en ligne sous vide EF-AG3-B',
    productDescription: 'Consultez les caractéristiques des orifices, les matériaux en contact avec le liquide et les courbes de référence des essais à l’eau.',
    productAlt: 'Vue de face du module EF-AG3-B avec son corps cylindrique et son orifice latéral de liquide',
    viewDetails: 'Voir les détails du produit',
  },
  ko: {
    title: '잉크 공급 라인의 인라인 탈기를 검토해야 하는 경우',
    tocLabel: '잉크 인라인 탈기',
    introduction: '보충 유량과 필터 압력 강하가 프린터 요구 조건을 충족하는데도 프린트헤드 상류에서 기포가 반복해서 발생하면 먼저 흡입 측의 공기 유입 여부를 점검하고 잉크 용기를 교체한 뒤 프라이밍이 제대로 되었는지 확인하십시오. 잉크에서 용존 기체가 빠져나오는 것이 원인이라면 프린트헤드 상류의 공급 라인에 {product}을 적용할 수 있는지 검토하십시오. 진공으로 막을 통과한 기체를 제거합니다.',
    verification: '실제 잉크 및 세척액과 접액 재질의 호환성을 확인하십시오. 운전 시의 잉크 온도와 유량, 진공 측 절대압에서 탈기 성능과 액체 측 압력 강하를 측정하십시오. 모듈을 설치한 뒤에는 프린트헤드 입구 압력을 기록하고 보충이 시작되거나 멈출 때와 연속 인쇄 시 모듈 하류에 기포가 발생하는지 확인하십시오. 노즐 검사 패턴으로 분사 상태를 평가하십시오.',
    productTitle: 'EF-AG3-B 인라인 진공 탈기 모듈',
    productDescription: '포트 사양, 접액 재질 및 물을 사용한 시험의 참고 곡선을 확인할 수 있습니다.',
    productAlt: '원통형 몸체와 측면 액체 포트가 보이는 EF-AG3-B 탈기 모듈의 정면',
    viewDetails: '제품 상세 보기',
  },
  ru: {
    title: 'Когда следует оценить поточную дегазацию в линии подачи чернил',
    tocLabel: 'Поточная дегазация чернил',
    introduction: 'Если расход при пополнении и перепад давления на фильтре соответствуют требованиям принтера, но перед печатающей головкой снова появляются пузырьки, сначала проверьте, нет ли подсоса воздуха на стороне всасывания, и убедитесь, что после замены ёмкости линия заполнена чернилами. Если из чернил выделяется растворённый газ, оцените, подходит ли {product} для установки в линии подачи перед печатающей головкой. Вакуум отводит газ, прошедший через мембрану.',
    verification: 'Проверьте совместимость контактирующих с жидкостью материалов с применяемыми чернилами и промывочной жидкостью. Измерьте эффективность дегазации и перепад давления со стороны жидкости при рабочих температуре и расходе чернил и заданном абсолютном давлении со стороны вакуума. После установки зарегистрируйте давление на входе в печатающую головку и проверьте наличие пузырьков за модулем при пуске и остановке пополнения, а также при непрерывной печати. Оцените выброс капель по тестовому шаблону проверки сопел.',
    productTitle: 'модуль поточной вакуумной дегазации EF-AG3-B',
    productDescription: 'Характеристики портов, материалы в контакте с жидкостью и справочные кривые испытаний с водой.',
    productAlt: 'Вид спереди модуля EF-AG3-B с цилиндрическим корпусом и боковым портом для жидкости',
    viewDetails: 'Подробнее о продукте',
  },
};

export function getInkSupplyDegassingSection(locale: LocaleCode): ApplicationSection {
  if (locale === 'en') return inkSupplyDegassingSection;

  const copy = translations[locale];
  const href = getDegassingModulePath(locale);
  return {
    id: INK_SUPPLY_DEGASSING_SECTION_ID,
    title: copy.title,
    tocLabel: copy.tocLabel,
    blocks: [
      {
        type: 'paragraph',
        text: copy.introduction.replace('{product}', copy.productTitle),
        inlineLinks: [{ text: copy.productTitle, href }],
        references: [inkSupplyDegassingReference.id],
      },
      { type: 'paragraph', text: copy.verification },
      {
        type: 'links',
        viewDetails: copy.viewDetails,
        items: [{
          label: copy.productTitle[0].toLocaleUpperCase(locale) + copy.productTitle.slice(1),
          href,
          description: copy.productDescription,
          cardImage: { src: degassingModuleZh.gallery[0].src, alt: copy.productAlt },
        }],
      },
    ],
  };
}
