const rateLimitMessages = {
  "zh-CN": "提交过于频繁，请稍后再试。",
  en: "Too many submissions. Please try again later.",
  de: "Zu viele Anfragen in kurzer Zeit. Versuchen Sie es später erneut.",
  hi: "बहुत कम समय में कई अनुरोध भेजे गए। कुछ समय बाद फिर कोशिश करें।",
  it: "Hai inviato troppe richieste. Riprova più tardi.",
  es: "Demasiados envíos. Vuelva a intentarlo más tarde.",
  fr: "Trop d’envois. Veuillez réessayer plus tard.",
  ko: "제출 횟수가 너무 많습니다. 잠시 후 다시 시도해 주세요.",
  ru: "Слишком много запросов. Повторите попытку позже.",
};

export function getInquiryRateLimitMessage(locale: string): string {
  const language = locale.split(/[-_]/)[0].toLowerCase();
  const key = language === "zh" ? "zh-CN" : language;
  return Object.hasOwn(rateLimitMessages, key)
    ? rateLimitMessages[key as keyof typeof rateLimitMessages]
    : rateLimitMessages.en;
}
