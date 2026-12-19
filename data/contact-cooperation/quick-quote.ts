import type { ContactInquiryLocale } from "@/lib/contact-inquiry-target";
import { getCadRequestCopy, type CadRequestConfiguration } from "@/data/products/detail/cad-request";
import type { ProductDetailResourceCopyLocale } from "@/data/products/detail/product-detail-resources";
import { getSelectionWorkspaceCopy } from "@/data/products/detail/selection-workspace-copy";

export type QuoteQuantityUnit = "device" | "piece" | "unspecified";

export function getQuickQuoteCopy(locale: ContactInquiryLocale, model: string, productType: string, unit: QuoteQuantityUnit = "device") {
  const copy = {
    "zh-CN": {
      title: "快速询价", messageLabel: "询价内容",
      description: "请核对型号和配置，我们会通过邮件回复报价和交期。", picker: "询价配置", fallback: "默认", submit: "提交询价",
      message: `您好，请提供 ${model} 的报价和交期，谢谢。`,
      quantityHint: "可多选", otherQuantity: "其他", quantityPlaceholder: unit === "device" ? "数量（台）" : unit === "piece" ? "数量（件）" : "数量",
      quantityError: "请输入大于 0 的整数。", formatQuantity: (n: string) => `${n} ${unit === "device" ? "台" : "件"}`,
    },
    en: {
      title: "Quick Quote", messageLabel: "Message",
      description: "Check the model and configuration. We’ll email you a quote and lead time.", picker: "Configuration", fallback: "Default", submit: "Request a Quote",
      message: `Please send me a quote for ${model} and confirm the lead time.`,
      quantityHint: "Select one or more", otherQuantity: "Other", quantityPlaceholder: "Quantity",
      quantityError: "Enter a whole number greater than zero.", formatQuantity: (n: string) => `${n} ${n === "1" ? "unit" : "units"}`,
    },
    es: {
      title: "Cotización rápida", messageLabel: "Mensaje",
      description: "Revise el modelo y la configuración. Le enviaremos la cotización y el plazo de entrega por correo electrónico.", picker: "Configuración", fallback: "Predeterminada", submit: "Solicitar cotización",
      message: `Quisiera recibir una cotización para el modelo ${model} y conocer el plazo de entrega.`,
      quantityHint: "Puede elegir varias", otherQuantity: "Otra", quantityPlaceholder: "Cantidad",
      quantityError: "Introduzca un número entero mayor que cero.", formatQuantity: (n: string) => `${n} ${n === "1" ? "unidad" : "unidades"}`,
    },
    fr: {
      title: "Devis rapide", messageLabel: "Message",
      description: "Vérifiez le modèle et la configuration. Nous vous enverrons un devis et le délai de livraison par e-mail.", picker: "Configuration", fallback: "Par défaut", submit: "Demander un devis",
      message: `Merci de me communiquer votre tarif et le délai de livraison pour le modèle ${model}.`,
      quantityHint: "Plusieurs choix possibles", otherQuantity: "Autre", quantityPlaceholder: "Quantité",
      quantityError: "Saisissez un nombre entier supérieur à zéro.", formatQuantity: (n: string) => `${n} ${n === "1" ? "unité" : "unités"}`,
    },
    ko: {
      title: "빠른 견적 요청", messageLabel: "문의 내용",
      description: "모델과 구성을 확인해 주세요. 견적과 납기를 이메일로 안내해 드립니다.", picker: "견적 요청 구성", fallback: "기본값", submit: "견적 요청",
      message: `${model} 모델의 견적과 납기를 알려 주세요.`,
      quantityHint: "복수 선택 가능", otherQuantity: "기타", quantityPlaceholder: "수량",
      quantityError: "1 이상의 정수를 입력하세요.", formatQuantity: (n: string) => `${n}${unit === "device" ? "대" : "개"}`,
    },
    ru: {
      title: "Запросить цену", messageLabel: "Сообщение",
      description: "Проверьте модель и конфигурацию. Мы сообщим цену и срок поставки по электронной почте.", picker: "Конфигурация", fallback: "По умолчанию", submit: "Запросить цену",
      message: `Прошу сообщить цену и срок поставки модели ${model}.`,
      quantityHint: "Можно выбрать несколько", otherQuantity: "Другое", quantityPlaceholder: "Количество",
      quantityError: "Введите целое число больше нуля.", formatQuantity: (n: string) => `${n} шт.`,
    },
    de: {
      title: "Angebot anfragen", messageLabel: "Nachricht",
      description: "Prüfen Sie Modell und Konfiguration. Wir senden Ihnen das Angebot und die Lieferzeit per E-Mail.", picker: "Konfiguration", fallback: "Standard", submit: "Angebot anfragen",
      message: `Bitte senden Sie mir ein Angebot für das Modell ${model} und nennen Sie mir die Lieferzeit.`,
      quantityHint: "Mehrfachauswahl möglich", otherQuantity: "Andere", quantityPlaceholder: "Stückzahl",
      quantityError: "Geben Sie eine ganze Zahl größer als null ein.", formatQuantity: (n: string) => `${n} Stück`,
    },
    it: {
      title: "Preventivo rapido", messageLabel: "Messaggio",
      description: "Verifica il modello e la configurazione. Ti invieremo il preventivo e i tempi di consegna via e-mail.", picker: "Configurazione", fallback: "Predefinita", submit: "Richiedi preventivo",
      message: `Vorrei ricevere un preventivo e conoscere i tempi di consegna per il modello ${model}.`,
      quantityHint: "Selezione multipla", otherQuantity: "Altro", quantityPlaceholder: "Quantità",
      quantityError: "Inserisci un numero intero maggiore di zero.", formatQuantity: (n: string) => `${n} unità`,
    },
    hi: {
      title: "त्वरित कोटेशन", messageLabel: "संदेश",
      description: "मॉडल और कॉन्फ़िगरेशन की जाँच करें। हम ईमेल से कोटेशन और डिलीवरी का समय भेजेंगे।", picker: "कॉन्फ़िगरेशन", fallback: "डिफ़ॉल्ट", submit: "कोटेशन माँगें",
      message: `कृपया ${model} का कोटेशन और डिलीवरी का अनुमानित समय बताएं।`,
      quantityHint: "एक से अधिक चुन सकते हैं", otherQuantity: "अन्य", quantityPlaceholder: "मात्रा",
      quantityError: "शून्य से बड़ा पूर्णांक दर्ज करें।", formatQuantity: (n: string) => `${n} ${n === "1" ? "इकाई" : "इकाइयाँ"}`,
    },
  }[locale];
  const formatQuantity = unit === "unspecified" ? (n: string) => n : copy.formatQuantity;
  return { ...copy, model, productType, formatQuantity, quantities: ["1", "50", "100"].map(formatQuantity) };
}

export type QuickQuote = ReturnType<typeof getQuickQuoteCopy> & {
  locale: ProductDetailResourceCopyLocale;
  configuration: CadRequestConfiguration;
  configurations: CadRequestConfiguration[];
  onSelect: (id: string) => void;
};

// Not every configurator asks for a quantity. Only a real saved quantity replaces the picker.
export function hasQuoteQuantity(quote: QuickQuote) {
  return quote.configurations.length > 0 && quote.configuration.rows.some(([label]) => label === getCadRequestCopy(quote.locale).quantity);
}

export function buildQuickQuoteMessage(quote: QuickQuote, message: string, selectedQuantities: readonly string[] = [], customQuantity: string | null = null) {
  const workspace = getSelectionWorkspaceCopy(quote.locale);
  const index = quote.configurations.findIndex(item => item.id === quote.configuration.id);
  const label = quote.configuration.label || (index >= 0 ? workspace.configuration(index + 1) : quote.fallback);
  // The catalogue defaults are a reference, not a customer's saved selection.
  const parameters = index >= 0 ? quote.configuration.rows : [];
  const savedQuantity = hasQuoteQuantity(quote);
  const quantities = savedQuantity ? [] : quote.quantities.filter(value => selectedQuantities.includes(value));
  if (!savedQuantity && customQuantity && /^0*[1-9][0-9]*$/.test(customQuantity)) {
    const custom = quote.formatQuantity(customQuantity.replace(/^0+/, ""));
    if (!quantities.includes(custom)) quantities.push(custom);
  }
  return [
    `${quote.picker}: ${label}`,
    `${workspace.model}: ${quote.model}`,
    ...parameters.map(([key, value]) => `${key}: ${value}`),
    quantities.length ? `${getCadRequestCopy(quote.locale).quantity}: ${quantities.join(" / ")}` : "",
    message.trim(),
  ].filter(Boolean).join("\n");
}
