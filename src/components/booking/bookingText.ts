/**
 * Booking panel text in English (the default, unchanged wording), Simplified
 * Chinese and Spanish. Only the private offer pages (/offers/<token>) pass a
 * language other than English.
 */
export type BookingLang = "en" | "zh" | "es";

const DATE_LOCALE: Record<BookingLang, string> = { en: "en-CA", zh: "zh-CN", es: "es-MX" };
export const dateLocale = (lang: BookingLang) => DATE_LOCALE[lang];

export const WEEKDAYS_BY_LANG: Record<BookingLang, string[]> = {
  en: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
  zh: ["日", "一", "二", "三", "四", "五", "六"],
  es: ["Do", "Lu", "Ma", "Mi", "Ju", "Vi", "Sá"],
};

/** Fixed strings, keyed by their English text. */
const ZH: Record<string, string> = {
  "header:Guests": "位客人",
  "header:Bedrooms": "间卧室",
  "header:Beds": "张床",
  "header:Baths": "间卫浴",
  "Kadenwood Ski-In/Out, Views & Hot Tub": "Kadenwood 滑雪进出 · 山景 · 热水浴池",
  Amenities: "设施",
  Rates: "价格",
  Nightly: "每晚",
  Winter: "冬季",
  Holidays: "节假日",
  "Book direct and save": "直接预订更优惠",
  "Book on Airbnb": "在 Airbnb 预订",
  "View all photos": "查看全部照片",
  "Property details": "房源详情",
  "Ski-in / ski-out · Kadenwood": "直接滑雪进出 · Kadenwood",
  "Private Kadenwood gondola": "Kadenwood 私人缆车",
  "Hot tub & sauna": "热水浴池和桑拿",
  "Central air conditioning": "中央空调",
  "8 bedrooms · 11 beds": "8 间卧室 · 11 张床",
  "Dining table seats 14": "餐桌可坐 14 人",
  "Gas fireplace": "燃气壁炉",
  "Outdoor dining & ping pong": "户外用餐区和乒乓球",
  "Private link": "专属链接",
  "Check dates and book": "查看日期并预订",
  "Private offer: TimberVue at 7.5% less than Airbnb": "专属优惠：TimberVue 比 Airbnb 便宜 7.5%",
  "You've been sent a private link. Book TimberVue directly with AceHost here and pay about 7.5% less than the same stay on Airbnb. The discount is already in the price below.":
    "您收到的是一个专属链接。在此直接向 AceHost 预订 TimberVue，比在 Airbnb 上预订同样的行程便宜约 7.5%。下方价格已包含折扣。",
  "Availability & direct booking": "房态与直接预订",
  "Try again": "重试",
  "Check on Airbnb": "在 Airbnb 上查看",
  "Confirming your dates are still available, then completing payment…": "正在确认您的日期仍可预订，并完成付款…",
  "Your booking is confirmed": "您的预订已确认",
  "Your dates are held": "已为您保留日期",
  "Confirmation code:": "确认码：",
  "Thank you, your card payment was received. A confirmation will be sent to your email shortly.":
    "谢谢，我们已收到您的银行卡付款。确认函将很快发送到您的邮箱。",
  "Your payment is processing. We'll email you as soon as it's confirmed.": "您的付款正在处理中，确认后我们会立即发邮件通知您。",
  "A confirmation will be sent to your email shortly.": "确认函将很快发送到您的邮箱。",
  "Your dates are now blocked on every booking channel. Our Whistler team will be in touch to help plan your stay.":
    "您的日期已在所有预订渠道锁定。我们的惠斯勒团队会与您联系，协助安排您的行程。",
  "Previous month": "上个月",
  "Next month": "下个月",
  "Loading live availability…": "正在加载实时房态…",
  ", unavailable": "，不可预订",
  "Check-in": "入住",
  "Check-out": "退房",
  Select: "请选择",
  Guests: "人数",
  "Getting your price…": "正在计算价格…",
  Taxes: "税费",
  Total: "总价",
  "How you pay": "付款方式",
  "Pay in full": "全额付款",
  "Stays starting within 30 days are paid in full.": "30 天内入住的预订需全额付款。",
  "Due today": "今日应付",
  "This total is in Canadian dollars.": "此总价以加元计。",
  "Book these dates": "预订这些日期",
  "First name": "名",
  "Last name": "姓",
  Email: "电子邮箱",
  Phone: "电话",
  "Anything we should know? (optional)": "有什么需要我们了解的吗？（选填）",
  Payment: "付款",
  "Secure checkout with Stripe. We check the dates again right before taking payment.":
    "通过 Stripe 安全付款。扣款前我们会再次确认日期。",
  "Continue to secure payment": "继续安全付款",
  "By continuing, you agree that all payments are non-refundable.": "继续即表示您同意所有款项概不退还。",
  "Dates stay open until payment is approved. If they get booked in the meantime, you won't be charged.":
    "付款获批前日期保持开放。如在此期间被他人预订，您不会被扣款。",
  "Check-out must be after check-in.": "退房日期必须晚于入住日期。",
  "Some of those nights are already booked.": "所选日期中有部分晚上已被预订。",
  "Check-out isn't possible on that day.": "该日期不可退房。",
  "Arrival isn't possible on that day.": "该日期不可入住。",
  "Sorry, your dates are no longer available.": "抱歉，您选择的日期已不可预订。",
  "We're still confirming your dates and payment. Please wait a moment, or email us if you don't receive a confirmation.":
    "我们仍在确认您的日期和付款，请稍候。如未收到确认，请发邮件联系我们。",
  "We couldn't check your payment. Please email us if you don't receive a confirmation.":
    "我们暂时无法核实您的付款。如未收到确认，请发邮件联系我们。",
  "Payment wasn't completed. You can try again whenever you're ready.": "付款未完成，您可以随时重试。",
  "Could not price these dates": "无法计算这些日期的价格",
  "Booking failed": "预订失败",
  "Private offer discount": "专属优惠折扣",
  "Google reviews": "条 Google 评价",
  "Read reviews": "查看评价",
  "Google review": "Google 评价",
  "Calendar unavailable": "日历暂不可用",
  "Cleaning fee": "清洁费",
  "Book direct discount": "直接预订折扣",
  "Weekly stay discount": "周住折扣",
  "Monthly stay discount": "月住折扣",
  "Early bird discount": "早鸟折扣",
  "Last-minute discount": "最后一刻折扣",
  "These dates don't meet the minimum stay for this property. Try a longer stay.": "这些日期未达到最短入住要求，请延长入住时间。",
  "This private offer isn't available right now. Please contact us to book.": "此专属优惠暂不可用，请联系我们预订。",
  "Live availability.": "实时房态。",
  "This calendar is synced directly with our reservation system and every booking channel, and our team monitors it every day. If a date shows as open, it's open.":
    "此日历与我们的预订系统及所有预订渠道直接同步，团队每天监控。日期显示可订即可预订。",
  "Your dates are available.": "您的日期可以预订。",
  "We just checked them live, and they're checked again the moment you book.": "我们刚刚实时确认过，预订时还会再次确认。",
  "All payments are non-refundable.": "所有款项概不退还。",
  "Please check your dates and guest count before you book.": "预订前请核对日期和入住人数。",
  "Book directly with AceHost, the local team that manages this home": "直接向管理此房源的本地团队 AceHost 预订",
  "Secure payment by Stripe. Your card details never touch our site": "由 Stripe 安全处理付款，您的银行卡信息不会经过我们的网站",
  "Whistler-based team and VIP concierge on call for your whole stay": "惠斯勒本地团队与 VIP 礼宾服务全程为您待命",
};

const ES: Record<string, string> = {
  "header:Guests": "huéspedes",
  "header:Bedrooms": "recámaras",
  "header:Beds": "camas",
  "header:Baths": "baños",
  "Kadenwood Ski-In/Out, Views & Hot Tub": "Kadenwood: ski-in/ski-out, vistas y jacuzzi",
  Amenities: "Amenidades",
  Rates: "Tarifas",
  Nightly: "Por noche",
  Winter: "Invierno",
  Holidays: "Días festivos",
  "Book direct and save": "Reserva directo y ahorra",
  "Book on Airbnb": "Reservar en Airbnb",
  "View all photos": "Ver todas las fotos",
  "Property details": "Detalles de la propiedad",
  "Ski-in / ski-out · Kadenwood": "Ski-in / ski-out · Kadenwood",
  "Private Kadenwood gondola": "Góndola privada de Kadenwood",
  "Hot tub & sauna": "Jacuzzi y sauna",
  "Central air conditioning": "Aire acondicionado central",
  "8 bedrooms · 11 beds": "8 recámaras · 11 camas",
  "Dining table seats 14": "Comedor para 14 personas",
  "Gas fireplace": "Chimenea de gas",
  "Outdoor dining & ping pong": "Comedor exterior y ping pong",
  "Private link": "Enlace privado",
  "Check dates and book": "Ver fechas y reservar",
  "Private offer: TimberVue at 7.5% less than Airbnb": "Oferta privada: TimberVue 7.5% más barato que en Airbnb",
  "You've been sent a private link. Book TimberVue directly with AceHost here and pay about 7.5% less than the same stay on Airbnb. The discount is already in the price below.":
    "Recibiste un enlace privado. Reserva TimberVue directamente con AceHost aquí y paga alrededor de 7.5% menos que la misma estancia en Airbnb. El descuento ya está incluido en el precio de abajo.",
  "Availability & direct booking": "Disponibilidad y reserva directa",
  "Try again": "Intentar de nuevo",
  "Check on Airbnb": "Ver en Airbnb",
  "Confirming your dates are still available, then completing payment…":
    "Confirmando que tus fechas siguen disponibles y completando el pago…",
  "Your booking is confirmed": "Tu reserva está confirmada",
  "Your dates are held": "Tus fechas están apartadas",
  "Confirmation code:": "Código de confirmación:",
  "Thank you, your card payment was received. A confirmation will be sent to your email shortly.":
    "Gracias, recibimos tu pago con tarjeta. En breve te enviaremos una confirmación por correo.",
  "Your payment is processing. We'll email you as soon as it's confirmed.":
    "Tu pago se está procesando. Te escribiremos en cuanto se confirme.",
  "A confirmation will be sent to your email shortly.": "En breve te enviaremos una confirmación por correo.",
  "Your dates are now blocked on every booking channel. Our Whistler team will be in touch to help plan your stay.":
    "Tus fechas ya están bloqueadas en todos los canales. Nuestro equipo en Whistler te contactará para ayudarte a planear tu estancia.",
  "Previous month": "Mes anterior",
  "Next month": "Mes siguiente",
  "Loading live availability…": "Cargando disponibilidad en tiempo real…",
  ", unavailable": ", no disponible",
  "Check-in": "Llegada",
  "Check-out": "Salida",
  Select: "Elegir",
  Guests: "Huéspedes",
  "Getting your price…": "Calculando tu precio…",
  Taxes: "Impuestos",
  Total: "Total",
  "How you pay": "Forma de pago",
  "Pay in full": "Pagar el total",
  "Stays starting within 30 days are paid in full.": "Las estancias que empiezan en menos de 30 días se pagan completas.",
  "Due today": "A pagar hoy",
  "This total is in Canadian dollars.": "Este total está en dólares canadienses.",
  "Book these dates": "Reservar estas fechas",
  "First name": "Nombre",
  "Last name": "Apellido",
  Email: "Correo electrónico",
  Phone: "Teléfono",
  "Anything we should know? (optional)": "¿Algo que debamos saber? (opcional)",
  Payment: "Pago",
  "Secure checkout with Stripe. We check the dates again right before taking payment.":
    "Pago seguro con Stripe. Volvemos a revisar las fechas justo antes de cobrar.",
  "Continue to secure payment": "Continuar al pago seguro",
  "By continuing, you agree that all payments are non-refundable.":
    "Al continuar, aceptas que ningún pago es reembolsable.",
  "Dates stay open until payment is approved. If they get booked in the meantime, you won't be charged.":
    "Las fechas siguen abiertas hasta que se apruebe el pago. Si alguien más las reserva mientras tanto, no se te cobrará.",
  "Check-out must be after check-in.": "La salida debe ser después de la llegada.",
  "Some of those nights are already booked.": "Algunas de esas noches ya están reservadas.",
  "Check-out isn't possible on that day.": "No es posible salir ese día.",
  "Arrival isn't possible on that day.": "No es posible llegar ese día.",
  "Sorry, your dates are no longer available.": "Lo sentimos, tus fechas ya no están disponibles.",
  "We're still confirming your dates and payment. Please wait a moment, or email us if you don't receive a confirmation.":
    "Seguimos confirmando tus fechas y tu pago. Espera un momento o escríbenos si no recibes una confirmación.",
  "We couldn't check your payment. Please email us if you don't receive a confirmation.":
    "No pudimos verificar tu pago. Escríbenos si no recibes una confirmación.",
  "Payment wasn't completed. You can try again whenever you're ready.":
    "El pago no se completó. Puedes intentarlo de nuevo cuando quieras.",
  "Could not price these dates": "No pudimos calcular el precio de estas fechas",
  "Booking failed": "No se pudo completar la reserva",
  "Private offer discount": "Descuento de oferta privada",
  "Google reviews": "reseñas en Google",
  "Read reviews": "Ver reseñas",
  "Google review": "reseña en Google",
  "Calendar unavailable": "Calendario no disponible",
  "Cleaning fee": "Tarifa de limpieza",
  "Book direct discount": "Descuento por reserva directa",
  "Weekly stay discount": "Descuento por semana",
  "Monthly stay discount": "Descuento por mes",
  "Early bird discount": "Descuento por reserva anticipada",
  "Last-minute discount": "Descuento de último minuto",
  "These dates don't meet the minimum stay for this property. Try a longer stay.":
    "Estas fechas no cumplen la estancia mínima. Prueba con una estancia más larga.",
  "This private offer isn't available right now. Please contact us to book.":
    "Esta oferta privada no está disponible ahora. Contáctanos para reservar.",
  "Live availability.": "Disponibilidad en tiempo real.",
  "This calendar is synced directly with our reservation system and every booking channel, and our team monitors it every day. If a date shows as open, it's open.":
    "Este calendario está sincronizado con nuestro sistema de reservas y todos los canales, y nuestro equipo lo revisa a diario. Si una fecha aparece libre, está libre.",
  "Your dates are available.": "Tus fechas están disponibles.",
  "We just checked them live, and they're checked again the moment you book.":
    "Las acabamos de revisar en tiempo real y se vuelven a revisar al reservar.",
  "All payments are non-refundable.": "Ningún pago es reembolsable.",
  "Please check your dates and guest count before you book.": "Revisa tus fechas y el número de huéspedes antes de reservar.",
  "Book directly with AceHost, the local team that manages this home":
    "Reserva directamente con AceHost, el equipo local que administra esta casa",
  "Secure payment by Stripe. Your card details never touch our site":
    "Pago seguro con Stripe. Los datos de tu tarjeta nunca pasan por nuestro sitio",
  "Whistler-based team and VIP concierge on call for your whole stay":
    "Equipo en Whistler y concierge VIP disponibles durante toda tu estancia",
};

const DICT: Record<BookingLang, Record<string, string> | null> = { en: null, zh: ZH, es: ES };

/** Translate a fixed English string; English (and anything missing) is returned as is. */
export function bookingT(lang: BookingLang) {
  const d = DICT[lang];
  return (en: string) => (d ? d[en] ?? en : en);
}

/** Strings built from values. English output matches the original panel exactly. */
/** Photo grid labels. */
export const photoLabels = {
  viewAll: (lang: BookingLang, n: number) =>
    lang === "zh" ? `查看全部 ${n} 张照片` : lang === "es" ? `Ver las ${n} fotos` : `View all ${n} photos`,
  more: (lang: BookingLang, n: number) => (lang === "zh" ? `还有 ${n} 张` : lang === "es" ? `+${n} más` : `+${n} more`),
};

export const bookingF = {
  minStay: (lang: BookingLang, date: string, min: number) =>
    lang === "zh"
      ? `${date}起最少入住${min}晚。`
      : lang === "es"
        ? `La estancia mínima desde el ${date} es de ${min} noches.`
        : `Minimum stay from ${date} is ${min} nights.`,
  nights: (lang: BookingLang, n: number) =>
    lang === "zh" ? `${n}晚` : lang === "es" ? `${n} ${n === 1 ? "noche" : "noches"}` : `${n} nights`,
  guests: (lang: BookingLang, n: number) =>
    lang === "zh" ? `${n}位客人` : lang === "es" ? `${n} ${n === 1 ? "huésped" : "huéspedes"}` : `${n} ${n === 1 ? "guest" : "guests"}`,
  stayDiscount: (lang: BookingLang, n: number) =>
    lang === "zh" ? `${n}晚住宿折扣` : lang === "es" ? `Descuento por ${n} noches` : `${n}-night stay discount`,
  intro: (lang: BookingLang, name: string) =>
    lang === "zh"
      ? `${name} 实时日历。请先选择入住日期，再选择退房日期。`
      : lang === "es"
        ? `Calendario en tiempo real de ${name}. Elige tu llegada y después tu salida.`
        : `Live calendar for ${name}. Select your check-in, then check-out.`,
  payToday: (lang: BookingLang, amount: string) =>
    lang === "zh" ? `今日刷卡支付 ${amount}` : lang === "es" ? `Pagar ${amount} hoy con tarjeta` : `Pay ${amount} today by card`,
  continuePay: (lang: BookingLang, amount: string) =>
    lang === "zh" ? `继续支付 ${amount}` : lang === "es" ? `Continuar para pagar ${amount}` : `Continue to pay ${amount}`,
  fullToday: (lang: BookingLang, amount: string) =>
    lang === "zh" ? `今日支付 ${amount}，概不退还。` : lang === "es" ? `${amount} hoy. No reembolsable.` : `${amount} today. Non-refundable.`,
  depositTitle: (lang: BookingLang, now: string, later: string, date: string) =>
    lang === "zh"
      ? `今日支付 ${now}，${date} 支付 ${later}`
      : lang === "es"
        ? `Paga ${now} hoy y ${later} el ${date}`
        : `Pay ${now} today, then ${later} on ${date}`,
  depositNote: (lang: BookingLang) =>
    lang === "zh"
      ? "现在支付 49%，其余 51% 将在入住前 30 天用您结账时保存的银行卡自动扣款。两笔款项均不退还。"
      : lang === "es"
        ? "49% ahora. El 51% restante se cobra automáticamente 30 días antes de la llegada con la tarjeta que guardes al pagar. Ningún pago es reembolsable."
        : "49% now. The remaining 51% is charged automatically 30 days before arrival, using the card you save at checkout. Both payments are non-refundable.",
  depositThanks: (lang: BookingLang, date: string) =>
    lang === "zh"
      ? `谢谢，我们已收到您的定金。其余 51% 将于 ${date} 自动扣款。确认函将很快发送到您的邮箱。`
      : lang === "es"
        ? `Gracias, recibimos tu depósito. El 51% restante se cobrará automáticamente el ${date}. En breve te enviaremos una confirmación por correo.`
        : `Thank you, your deposit was received. The remaining 51% will be charged automatically on ${date}. A confirmation will be sent to your email shortly.`,
  converted: (lang: BookingLang, currencyName: string, code: string, dueToday: boolean) =>
    lang === "zh"
      ? `此总价为按 ${code} 的近似换算，实际以加元收费。${dueToday ? "今日应付" : ""}准确金额：`
      : lang === "es"
        ? `Este total es una conversión aproximada a ${code}. Las reservas se cobran en CAD. Monto exacto${dueToday ? " a pagar hoy" : ""}: `
        : `This total is in ${currencyName}, as an approximate conversion. Reservations will be charged in CAD. Exact amount${dueToday ? " due today" : ""}: `,
  chargedCad: (lang: BookingLang) =>
    lang === "zh" ? "实际以加元收费。准确金额：" : lang === "es" ? "Las reservas se cobran en CAD. Monto exacto: " : "Reservations will be charged in CAD. Exact amount: ",
};

/** Translate a quote line title sent by the server. */
export function lineTitle(lang: BookingLang, title: string): string {
  if (lang === "en") return title;
  const m = /^(\d+)-night stay discount$/.exec(title);
  if (m) return bookingF.stayDiscount(lang, Number(m[1]));
  return bookingT(lang)(title);
}
