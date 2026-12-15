import type { TechnicalArticleLocale } from "./technical-articles.types";

export type ArticleInquiryLocale = TechnicalArticleLocale | "de" | "it" | "hi";

type ArticleInquiryCopy = {
  title: string;
  name: string;
  namePlaceholder: string;
  company: string;
  companyPlaceholder: string;
  email: string;
  emailPlaceholder: string;
  phone: string;
  phonePlaceholder: string;
  message: string;
  messagePlaceholder: string;
  attach: string;
  attachTip: string;
  removeFile: string;
  submit: string;
  submitting: string;
  privacyLink: string;
  privacyBefore?: string;
  privacyAfter?: string;
  required: Record<"name" | "company" | "email", string>;
  errors: Record<"invalid" | "network" | "rate_limit" | "attachment" | "failed", string>;
  success: (id: string) => string;
  /** Match the contact form's submission values. German and Italian use the English category key. */
  requestType: string;
  source: (title: string) => string;
};

export const articleInquiryCopy: Record<ArticleInquiryLocale, ArticleInquiryCopy> = {
  "zh-CN": {
    title: "获取选型支持",
    name: "姓名", namePlaceholder: "请输入姓名",
    company: "公司名称", companyPlaceholder: "请输入公司名称",
    email: "邮箱", emailPlaceholder: "name@company.com",
    phone: "联系方式（选填）", phonePlaceholder: "电话 / 微信",
    message: "您的需求（选填）", messagePlaceholder: "请说明应用场景、工作条件或想咨询的型号。",
    attach: "上传图片或图纸", attachTip: "最多 5 个附件，合计不超过 20 MB", removeFile: "移除",
    submit: "提交咨询", submitting: "正在提交…",
    privacyBefore: "提交前请阅读", privacyLink: "隐私政策",
    required: { name: "请填写姓名。", company: "请填写公司名称。", email: "请填写有效的邮箱地址。" },
    errors: {
      invalid: "请检查姓名、公司名称和邮箱。",
      network: "暂时无法连接，请检查网络后重试。",
      rate_limit: "提交过于频繁，请稍后重试。",
      attachment: "请检查附件格式、数量和大小，空文件无法上传。",
      failed: "提交失败，请稍后重试或通过“联系我们”咨询。",
    },
    success: id => `已收到您的咨询，询盘编号为 ${id}。请留意邮箱。`,
    requestType: "技术与选型支持", source: title => `来自官网技术文章《${title}》`,
  },
  en: {
    title: "Product selection support",
    name: "Name", namePlaceholder: "Your name",
    company: "Company", companyPlaceholder: "Company name",
    email: "Email", emailPlaceholder: "name@company.com",
    phone: "Phone or WhatsApp (optional)", phonePlaceholder: "Phone, WhatsApp or WeChat",
    message: "Your needs (optional)", messagePlaceholder: "Tell us about your application, operating conditions or preferred model.",
    attach: "Attach photos or drawings", attachTip: "Up to 5 files, 20 MB in total", removeFile: "Remove",
    submit: "Send inquiry", submitting: "Sending…",
    privacyBefore: "Before sending, read our ", privacyLink: "Privacy Policy", privacyAfter: ".",
    required: { name: "Enter your name.", company: "Enter your company name.", email: "Enter a valid email address." },
    errors: {
      invalid: "Check your name, company and email address.",
      network: "Check your connection and try again.",
      rate_limit: "Too many requests. Please try again later.",
      attachment: "Check the file type, size and number of attachments. Empty files are not accepted.",
      failed: "We couldn’t send your inquiry. Please try again later or contact us.",
    },
    success: id => `We received your inquiry ${id}. Please check your email.`,
    requestType: "Technical & Selection Support", source: title => `Technical article “${title}”`,
  },
  es: {
    title: "Ayuda para elegir productos",
    name: "Nombre", namePlaceholder: "Su nombre",
    company: "Empresa", companyPlaceholder: "Nombre de la empresa",
    email: "Correo electrónico", emailPlaceholder: "nombre@empresa.com",
    phone: "Teléfono o WhatsApp (opcional)", phonePlaceholder: "Teléfono, WhatsApp o WeChat",
    message: "Su consulta (opcional)", messagePlaceholder: "Indique la aplicación, las condiciones de uso o el modelo que le interesa.",
    attach: "Adjuntar fotos o planos", attachTip: "Hasta 5 archivos y 20 MB en total", removeFile: "Eliminar",
    submit: "Enviar consulta", submitting: "Enviando…",
    privacyBefore: "Antes de enviar, lea nuestra ", privacyLink: "política de privacidad", privacyAfter: ".",
    required: { name: "Indique su nombre.", company: "Indique el nombre de la empresa.", email: "Indique una dirección de correo válida." },
    errors: {
      invalid: "Revise su nombre, empresa y correo electrónico.",
      network: "Compruebe la conexión e inténtelo de nuevo.",
      rate_limit: "Demasiadas solicitudes. Inténtelo más tarde.",
      attachment: "Revise el formato, el tamaño y la cantidad de archivos. No se aceptan archivos vacíos.",
      failed: "No se pudo enviar su consulta. Inténtelo más tarde o contáctenos.",
    },
    success: id => `Hemos recibido su consulta con la referencia ${id}. Revise su correo electrónico.`,
    requestType: "Soporte técnico y de selección", source: title => `Artículo técnico «${title}»`,
  },
  fr: {
    title: "Aide au choix du produit",
    name: "Nom", namePlaceholder: "Votre nom",
    company: "Société", companyPlaceholder: "Nom de votre société",
    email: "E-mail", emailPlaceholder: "nom@entreprise.fr",
    phone: "Téléphone ou WhatsApp (facultatif)", phonePlaceholder: "Tél., WhatsApp ou WeChat",
    message: "Votre demande (facultatif)", messagePlaceholder: "Précisez l’application, les conditions d’utilisation ou le modèle souhaité.",
    attach: "Joindre des photos ou plans", attachTip: "5 fichiers maximum, 20 Mo au total", removeFile: "Retirer",
    submit: "Envoyer la demande", submitting: "Envoi en cours…",
    privacyBefore: "Avant l’envoi, consultez notre ", privacyLink: "politique de confidentialité", privacyAfter: ".",
    required: { name: "Indiquez votre nom.", company: "Indiquez le nom de votre société.", email: "Indiquez une adresse e-mail valide." },
    errors: {
      invalid: "Vérifiez votre nom, votre société et votre adresse e-mail.",
      network: "Vérifiez votre connexion et réessayez.",
      rate_limit: "Trop de demandes. Réessayez plus tard.",
      attachment: "Vérifiez le format, la taille et le nombre de fichiers. Les fichiers vides sont refusés.",
      failed: "L’envoi a échoué. Réessayez plus tard ou contactez-nous.",
    },
    success: id => `Nous avons reçu votre demande n° ${id}. Consultez votre messagerie.`,
    requestType: "Support technique et sélection", source: title => `Article technique « ${title} »`,
  },
  ko: {
    title: "제품 선정 상담",
    name: "이름", namePlaceholder: "이름을 입력해 주세요",
    company: "회사명", companyPlaceholder: "회사명을 입력해 주세요",
    email: "이메일", emailPlaceholder: "name@company.com",
    phone: "연락처 (선택)", phonePlaceholder: "전화 / WhatsApp / WeChat",
    message: "문의 내용 (선택)", messagePlaceholder: "사용 용도, 작동 조건 또는 관심 모델을 알려 주세요.",
    attach: "사진 또는 도면 첨부", attachTip: "최대 5개 파일, 총 20 MB 이하", removeFile: "파일 삭제",
    submit: "문의 보내기", submitting: "전송 중…",
    privacyBefore: "제출 전에 ", privacyLink: "개인정보 처리방침", privacyAfter: "을 확인해 주세요.",
    required: { name: "이름을 입력해 주세요.", company: "회사명을 입력해 주세요.", email: "올바른 이메일 주소를 입력해 주세요." },
    errors: {
      invalid: "이름, 회사명, 이메일 주소를 확인해 주세요.",
      network: "네트워크 연결을 확인하고 다시 시도해 주세요.",
      rate_limit: "요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.",
      attachment: "파일 형식, 크기 및 개수를 확인해 주세요. 빈 파일은 첨부할 수 없습니다.",
      failed: "문의를 전송하지 못했습니다. 잠시 후 다시 시도하거나 담당자에게 연락해 주세요.",
    },
    success: id => `문의가 접수되었습니다. 접수 번호는 ${id}입니다. 이메일을 확인해 주세요.`,
    requestType: "기술 및 선정 지원", source: title => `기술 자료 「${title}」`,
  },
  ru: {
    title: "Помощь в подборе",
    name: "Имя", namePlaceholder: "Ваше имя",
    company: "Компания", companyPlaceholder: "Название компании",
    email: "Электронная почта", emailPlaceholder: "name@company.com",
    phone: "Контакты (необязательно)", phonePlaceholder: "Телефон, WhatsApp, WeChat",
    message: "Запрос (необязательно)", messagePlaceholder: "Опишите задачу, условия работы или укажите интересующую модель.",
    attach: "Фото или чертежи", attachTip: "До 5 файлов общим объёмом до 20 МБ", removeFile: "Удалить",
    submit: "Отправить запрос", submitting: "Отправка…",
    privacyBefore: "До отправки прочтите ", privacyLink: "политику конфиденциальности", privacyAfter: ".",
    required: { name: "Укажите имя.", company: "Укажите название компании.", email: "Введите действительный адрес электронной почты." },
    errors: {
      invalid: "Проверьте имя, название компании и адрес электронной почты.",
      network: "Проверьте подключение к сети и повторите попытку.",
      rate_limit: "Слишком много запросов. Повторите попытку позже.",
      attachment: "Проверьте формат, размер и количество файлов. Пустые файлы не принимаются.",
      failed: "Не удалось отправить запрос. Повторите попытку позже или свяжитесь с нами.",
    },
    success: id => `Ваш запрос № ${id} получен. Проверьте электронную почту.`,
    requestType: "Техническая поддержка и подбор", source: title => `Техническая статья «${title}»`,
  },
  de: {
    title: "Hilfe bei der Produktauswahl",
    name: "Name", namePlaceholder: "Ihr Name",
    company: "Unternehmen", companyPlaceholder: "Firmenname",
    email: "E-Mail", emailPlaceholder: "name@unternehmen.de",
    phone: "Telefon oder WhatsApp (optional)", phonePlaceholder: "Tel., WhatsApp oder WeChat",
    message: "Ihre Anfrage (optional)", messagePlaceholder: "Nennen Sie bitte Anwendung, Betriebsbedingungen oder gewünschtes Modell.",
    attach: "Dateien anhängen", attachTip: "Bis zu 5 Dateien, insgesamt max. 20 MB", removeFile: "Datei entfernen",
    submit: "Anfrage senden", submitting: "Wird gesendet…",
    privacyBefore: "Bitte lesen Sie vor dem Absenden unsere ", privacyLink: "Datenschutzerklärung", privacyAfter: ".",
    required: { name: "Geben Sie Ihren Namen ein.", company: "Geben Sie Ihren Firmennamen ein.", email: "Geben Sie eine gültige E-Mail-Adresse ein." },
    errors: {
      invalid: "Prüfen Sie Name, Firma und E-Mail-Adresse.",
      network: "Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.",
      rate_limit: "Zu viele Anfragen. Versuchen Sie es später erneut.",
      attachment: "Prüfen Sie Format, Größe und Anzahl der Dateien. Leere Dateien sind nicht zulässig.",
      failed: "Ihre Anfrage konnte nicht gesendet werden. Versuchen Sie es später erneut oder kontaktieren Sie uns.",
    },
    success: id => `Ihre Anfrage mit der Nummer ${id} ist eingegangen. Bitte prüfen Sie Ihr E-Mail-Postfach.`,
    requestType: "Technical & Selection Support", source: title => `Fachartikel „${title}“`,
  },
  it: {
    title: "Aiuto nella scelta del prodotto",
    name: "Nome", namePlaceholder: "Il tuo nome",
    company: "Azienda", companyPlaceholder: "Nome dell’azienda",
    email: "E-mail", emailPlaceholder: "nome@azienda.it",
    phone: "Telefono o WhatsApp (facoltativo)", phonePlaceholder: "Telefono, WhatsApp o WeChat",
    message: "La tua richiesta (facoltativo)", messagePlaceholder: "Indica l’applicazione, le condizioni operative o il modello di tuo interesse.",
    attach: "Allega foto o disegni", attachTip: "Fino a 5 file, massimo 20 MB in totale", removeFile: "Rimuovi",
    submit: "Invia richiesta", submitting: "Invio in corso…",
    privacyBefore: "Prima dell’invio leggi l’", privacyLink: "informativa sulla privacy", privacyAfter: ".",
    required: { name: "Inserisci il tuo nome.", company: "Inserisci il nome dell’azienda.", email: "Inserisci un indirizzo e-mail valido." },
    errors: {
      invalid: "Controlla nome, azienda e indirizzo e-mail.",
      network: "Controlla la connessione e riprova.",
      rate_limit: "Troppe richieste. Riprova più tardi.",
      attachment: "Controlla formato, dimensioni e numero dei file. Non sono ammessi file vuoti.",
      failed: "Invio non riuscito. Riprova più tardi o contattaci.",
    },
    success: id => `Abbiamo ricevuto la richiesta n. ${id}. Controlla la tua posta elettronica.`,
    requestType: "Technical & Selection Support", source: title => `Articolo tecnico «${title}»`,
  },
  hi: {
    title: "उत्पाद चयन में सहायता",
    name: "नाम", namePlaceholder: "आपका नाम",
    company: "कंपनी", companyPlaceholder: "कंपनी का नाम",
    email: "ईमेल", emailPlaceholder: "name@company.com",
    phone: "संपर्क (वैकल्पिक)", phonePlaceholder: "फ़ोन, WhatsApp या WeChat",
    message: "आपकी ज़रूरत (वैकल्पिक)", messagePlaceholder: "उपयोग, काम करने की स्थितियाँ या अपनी पसंद का मॉडल बताएँ।",
    attach: "फ़ोटो या ड्रॉइंग जोड़ें", attachTip: "अधिकतम 5 फ़ाइलें, कुल 20 MB तक", removeFile: "फ़ाइल हटाएँ",
    submit: "अनुरोध भेजें", submitting: "भेजा जा रहा है…",
    privacyBefore: "भेजने से पहले हमारी ", privacyLink: "गोपनीयता नीति", privacyAfter: " पढ़ें।",
    required: { name: "अपना नाम दर्ज करें।", company: "कंपनी का नाम दर्ज करें।", email: "मान्य ईमेल पता दर्ज करें।" },
    errors: {
      invalid: "नाम, कंपनी और ईमेल पता जाँचें।",
      network: "इंटरनेट कनेक्शन जाँचें और फिर कोशिश करें।",
      rate_limit: "बहुत अधिक अनुरोध मिले हैं। थोड़ी देर बाद फिर कोशिश करें।",
      attachment: "फ़ाइलों का फ़ॉर्मैट, आकार और संख्या जाँचें। खाली फ़ाइलें नहीं जोड़ सकते।",
      failed: "अनुरोध नहीं भेजा जा सका। बाद में फिर कोशिश करें या हमसे संपर्क करें।",
    },
    success: id => `आपका अनुरोध मिल गया है। अनुरोध संख्या ${id} है। अपना ईमेल देखें।`,
    requestType: "तकनीकी सहायता और उत्पाद चयन", source: title => `तकनीकी लेख “${title}”`,
  },
};

export function articlePrivacyHref(locale: ArticleInquiryLocale) {
  return locale === "zh-CN" ? "/privacy-policy/" : `/${locale}/privacy-policy/`;
}
