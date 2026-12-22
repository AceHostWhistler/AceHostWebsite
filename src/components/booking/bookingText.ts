/**
 * Booking panel text in English (the default, unchanged wording), Simplified
 * Chinese, Traditional Chinese and Spanish. Only the private offer pages (/offers/<token>) pass a
 * language other than English.
 */
export type BookingLang = "en" | "zh" | "zht" | "es";

const DATE_LOCALE: Record<BookingLang, string> = { en: "en-CA", zh: "zh-CN", zht: "zh-TW", es: "es-MX" };
export const dateLocale = (lang: BookingLang) => DATE_LOCALE[lang];

export const WEEKDAYS_BY_LANG: Record<BookingLang, string[]> = {
  en: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
  zh: ["日", "一", "二", "三", "四", "五", "六"],
  zht: ["日", "一", "二", "三", "四", "五", "六"],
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
  "Private offer: TimberVue at 5% less than Airbnb": "专属优惠：TimberVue 比 Airbnb 便宜 5%",
  "You've been sent a private link. Book TimberVue directly with AceHost here and pay about 5% less than the same stay on Airbnb. The discount is already in the price below.":
    "您收到的是一个专属链接。在此直接向 AceHost 预订 TimberVue，比在 Airbnb 上预订同样的行程便宜约 5%。下方价格已包含折扣。",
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
  "I agree to the": "我已阅读并同意",
  "Booking Terms and Conditions": "《预订条款与条件》",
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
  "Please check your dates and guest count before you book.": "预订前请核对日期和入住人数。",
  "Book directly with AceHost, the local team that manages this home": "直接向管理此房源的本地团队 AceHost 预订",
  "Secure payment by Stripe. Your card details never touch our site": "由 Stripe 安全处理付款，您的银行卡信息不会经过我们的网站",
  "Whistler-based team and VIP concierge on call for your whole stay": "惠斯勒本地团队与 VIP 礼宾服务全程为您待命",
  "Message host": "联系房东",
  Close: "关闭",
  "Send us a message and we'll reply by email.": "有疑问？给我们留言，我们会通过邮件回复。",
  "Your name": "您的姓名",
  "Your message": "您的留言",
  "Send message": "发送留言",
  "Message sent": "留言已发送",
  "Thanks! We'll get back to you shortly.": "谢谢！我们会尽快回复您。",
  "We couldn't send your message. Please email ben@acehost.ca.": "留言发送失败，请发邮件至 ben@acehost.ca。",
};

/** Traditional Chinese (Taiwan / Hong Kong readers), converted from ZH with OpenCC (s2twp) and reviewed. */
const ZHT: Record<string, string> = {
  "header:Guests": "位客人",
  "header:Bedrooms": "間臥室",
  "header:Beds": "張床",
  "header:Baths": "間衛浴",
  "Kadenwood Ski-In/Out, Views & Hot Tub": "Kadenwood 滑雪進出 · 山景 · 熱水浴池",
  Amenities: "設施",
  Rates: "價格",
  Nightly: "每晚",
  Winter: "冬季",
  Holidays: "節慶假期",
  "Book direct and save": "直接預訂更優惠",
  "Book on Airbnb": "在 Airbnb 預訂",
  "View all photos": "檢視全部照片",
  "Property details": "房源詳情",
  "Ski-in / ski-out · Kadenwood": "直接滑雪進出 · Kadenwood",
  "Private Kadenwood gondola": "Kadenwood 私人纜車",
  "Hot tub & sauna": "熱水浴池和三溫暖",
  "Central air conditioning": "中央空調",
  "8 bedrooms · 11 beds": "8 間臥室 · 11 張床",
  "Dining table seats 14": "餐桌可坐 14 人",
  "Gas fireplace": "燃氣壁爐",
  "Outdoor dining & ping pong": "戶外用餐區和乒乓球",
  "Private link": "專屬連結",
  "Check dates and book": "檢視日期並預訂",
  "Private offer: TimberVue at 5% less than Airbnb": "專屬優惠：TimberVue 比 Airbnb 便宜 5%",
  "You've been sent a private link. Book TimberVue directly with AceHost here and pay about 5% less than the same stay on Airbnb. The discount is already in the price below.":
    "您收到的是一個專屬連結。在此直接向 AceHost 預訂 TimberVue，比在 Airbnb 上預訂同樣的行程便宜約 5%。下方價格已包含折扣。",
  "Availability & direct booking": "空房查詢與直接預訂",
  "Try again": "重試",
  "Check on Airbnb": "在 Airbnb 上檢視",
  "Confirming your dates are still available, then completing payment…": "正在確認您的日期仍可預訂，並完成付款…",
  "Your booking is confirmed": "您的預訂已確認",
  "Your dates are held": "已為您保留日期",
  "Confirmation code:": "確認碼：",
  "Thank you, your card payment was received. A confirmation will be sent to your email shortly.":
    "謝謝，我們已收到您的信用卡付款。確認函將很快寄送到您的電子信箱。",
  "Your payment is processing. We'll email you as soon as it's confirmed.": "您的付款正在處理中，確認後我們會立即以電子郵件通知您。",
  "A confirmation will be sent to your email shortly.": "確認函將很快寄送到您的電子信箱。",
  "Your dates are now blocked on every booking channel. Our Whistler team will be in touch to help plan your stay.":
    "您的日期已在所有訂房平台鎖定。我們的惠斯勒團隊會與您聯絡，協助安排您的行程。",
  "Previous month": "上個月",
  "Next month": "下個月",
  "Loading live availability…": "正在載入即時空房狀態…",
  ", unavailable": "，不可預訂",
  "Check-in": "入住",
  "Check-out": "退房",
  Select: "請選擇",
  Guests: "人數",
  "Getting your price…": "正在計算價格…",
  Taxes: "稅費",
  Total: "總價",
  "How you pay": "付款方式",
  "Pay in full": "全額付款",
  "Stays starting within 30 days are paid in full.": "30 天內入住的預訂需全額付款。",
  "Due today": "今日應付",
  "This total is in Canadian dollars.": "此總價以加元計。",
  "Book these dates": "預訂這些日期",
  "First name": "名",
  "Last name": "姓",
  Email: "電子郵件",
  Phone: "電話",
  "Anything we should know? (optional)": "有什麼需要我們瞭解的嗎？（選填）",
  Payment: "付款",
  "Secure checkout with Stripe. We check the dates again right before taking payment.":
    "通過 Stripe 安全付款。扣款前我們會再次確認日期。",
  "Continue to secure payment": "繼續安全付款",
  "I agree to the": "我已閱讀並同意",
  "Booking Terms and Conditions": "《預訂條款與條件》",
  "Dates stay open until payment is approved. If they get booked in the meantime, you won't be charged.":
    "付款核准前日期保持開放。如在此期間被他人預訂，您不會被扣款。",
  "Check-out must be after check-in.": "退房日期必須晚於入住日期。",
  "Some of those nights are already booked.": "所選日期中有部分晚上已被預訂。",
  "Check-out isn't possible on that day.": "該日期不可退房。",
  "Arrival isn't possible on that day.": "該日期不可入住。",
  "Sorry, your dates are no longer available.": "抱歉，您選擇的日期已不可預訂。",
  "We're still confirming your dates and payment. Please wait a moment, or email us if you don't receive a confirmation.":
    "我們仍在確認您的日期和付款，請稍候。如未收到確認，請寄電子郵件聯絡我們。",
  "We couldn't check your payment. Please email us if you don't receive a confirmation.":
    "我們暫時無法核實您的付款。如未收到確認，請寄電子郵件聯絡我們。",
  "Payment wasn't completed. You can try again whenever you're ready.": "付款未完成，您可以隨時重試。",
  "Could not price these dates": "無法計算這些日期的價格",
  "Booking failed": "預訂失敗",
  "Private offer discount": "專屬優惠折扣",
  "Google reviews": "條 Google 評價",
  "Read reviews": "檢視評價",
  "Google review": "Google 評價",
  "Calendar unavailable": "日曆暫不可用",
  "Cleaning fee": "清潔費",
  "Book direct discount": "直接預訂折扣",
  "Weekly stay discount": "週住折扣",
  "Monthly stay discount": "月住折扣",
  "Early bird discount": "早鳥折扣",
  "Last-minute discount": "最後一刻折扣",
  "These dates don't meet the minimum stay for this property. Try a longer stay.": "這些日期未達到最短入住要求，請延長入住時間。",
  "This private offer isn't available right now. Please contact us to book.": "此專屬優惠暫不可用，請聯絡我們預訂。",
  "Live availability.": "即時空房狀態。",
  "This calendar is synced directly with our reservation system and every booking channel, and our team monitors it every day. If a date shows as open, it's open.":
    "此日曆與我們的預訂系統及所有訂房平台直接同步，團隊每天監控。日期顯示可訂即可預訂。",
  "Your dates are available.": "您的日期可以預訂。",
  "We just checked them live, and they're checked again the moment you book.": "我們剛剛即時確認過，預訂時還會再次確認。",
  "Please check your dates and guest count before you book.": "預訂前請核對日期和入住人數。",
  "Book directly with AceHost, the local team that manages this home": "直接向管理此房源的本地團隊 AceHost 預訂",
  "Secure payment by Stripe. Your card details never touch our site": "由 Stripe 安全處理付款，您的信用卡資料不會經過我們的網站",
  "Whistler-based team and VIP concierge on call for your whole stay": "惠斯勒本地團隊與 VIP 禮賓服務全程為您待命",
  "Message host": "聯絡房東",
  Close: "關閉",
  "Send us a message and we'll reply by email.": "有疑問？給我們留言，我們會透過電子郵件回覆。",
  "Your name": "您的姓名",
  "Your message": "您的留言",
  "Send message": "傳送留言",
  "Message sent": "留言已傳送",
  "Thanks! We'll get back to you shortly.": "謝謝！我們會盡快回覆您。",
  "We couldn't send your message. Please email ben@acehost.ca.": "留言傳送失敗，請寄信至 ben@acehost.ca。",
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
  "Private offer: TimberVue at 5% less than Airbnb": "Oferta privada: TimberVue 5% más barato que en Airbnb",
  "You've been sent a private link. Book TimberVue directly with AceHost here and pay about 5% less than the same stay on Airbnb. The discount is already in the price below.":
    "Recibiste un enlace privado. Reserva TimberVue directamente con AceHost aquí y paga alrededor de 5% menos que la misma estancia en Airbnb. El descuento ya está incluido en el precio de abajo.",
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
  "I agree to the": "Acepto los",
  "Booking Terms and Conditions": "Términos y condiciones de reserva",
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
  "Please check your dates and guest count before you book.": "Revisa tus fechas y el número de huéspedes antes de reservar.",
  "Book directly with AceHost, the local team that manages this home":
    "Reserva directamente con AceHost, el equipo local que administra esta casa",
  "Secure payment by Stripe. Your card details never touch our site":
    "Pago seguro con Stripe. Los datos de tu tarjeta nunca pasan por nuestro sitio",
  "Whistler-based team and VIP concierge on call for your whole stay":
    "Equipo en Whistler y concierge VIP disponibles durante toda tu estancia",
  "Message host": "Enviar mensaje al anfitrión",
  Close: "Cerrar",
  "Send us a message and we'll reply by email.": "Envíanos un mensaje y te responderemos por correo.",
  "Your name": "Tu nombre",
  "Your message": "Tu mensaje",
  "Send message": "Enviar mensaje",
  "Message sent": "Mensaje enviado",
  "Thanks! We'll get back to you shortly.": "¡Gracias! Te responderemos pronto.",
  "We couldn't send your message. Please email ben@acehost.ca.": "No pudimos enviar tu mensaje. Escríbenos a ben@acehost.ca.",
};

const DICT: Record<BookingLang, Record<string, string> | null> = { en: null, zh: ZH, zht: ZHT, es: ES };

/** Translate a fixed English string; English (and anything missing) is returned as is. */
export function bookingT(lang: BookingLang) {
  const d = DICT[lang];
  return (en: string) => (d ? d[en] ?? en : en);
}

/** Strings built from values. English output matches the original panel exactly. */
/** Photo grid labels. */
export const photoLabels = {
  viewAll: (lang: BookingLang, n: number) =>
    lang === "zht" ? `檢視全部 ${n} 張照片` : lang === "zh" ? `查看全部 ${n} 张照片` : lang === "es" ? `Ver las ${n} fotos` : `View all ${n} photos`,
  more: (lang: BookingLang, n: number) => (lang === "zht" ? `還有 ${n} 張` : lang === "zh" ? `还有 ${n} 张` : lang === "es" ? `+${n} más` : `+${n} more`),
};

export const bookingF = {
  minStay: (lang: BookingLang, date: string, min: number) =>
    lang === "zht"
      ? `${date}起最少入住${min}晚。`
      : lang === "zh"
      ? `${date}起最少入住${min}晚。`
      : lang === "es"
        ? `La estancia mínima desde el ${date} es de ${min} noches.`
        : `Minimum stay from ${date} is ${min} nights.`,
  nights: (lang: BookingLang, n: number) =>
    lang === "zht" ? `${n}晚` : lang === "zh" ? `${n}晚` : lang === "es" ? `${n} ${n === 1 ? "noche" : "noches"}` : `${n} nights`,
  guests: (lang: BookingLang, n: number) =>
    lang === "zht" ? `${n}位客人` : lang === "zh" ? `${n}位客人` : lang === "es" ? `${n} ${n === 1 ? "huésped" : "huéspedes"}` : `${n} ${n === 1 ? "guest" : "guests"}`,
  stayDiscount: (lang: BookingLang, n: number) =>
    lang === "zht" ? `${n}晚住宿折扣` : lang === "zh" ? `${n}晚住宿折扣` : lang === "es" ? `Descuento por ${n} noches` : `${n}-night stay discount`,
  intro: (lang: BookingLang, name: string) =>
    lang === "zht"
      ? `${name} 即時日曆。請先選擇入住日期，再選擇退房日期。`
      : lang === "zh"
      ? `${name} 实时日历。请先选择入住日期，再选择退房日期。`
      : lang === "es"
        ? `Calendario en tiempo real de ${name}. Elige tu llegada y después tu salida.`
        : `Live calendar for ${name}. Select your check-in, then check-out.`,
  payToday: (lang: BookingLang, amount: string) =>
    lang === "zht" ? `今日刷卡支付 ${amount}` : lang === "zh" ? `今日刷卡支付 ${amount}` : lang === "es" ? `Pagar ${amount} hoy con tarjeta` : `Pay ${amount} today by card`,
  continuePay: (lang: BookingLang, amount: string) =>
    lang === "zht" ? `繼續支付 ${amount}` : lang === "zh" ? `继续支付 ${amount}` : lang === "es" ? `Continuar para pagar ${amount}` : `Continue to pay ${amount}`,
  fullToday: (lang: BookingLang, amount: string) =>
    lang === "zht" ? `今日支付 ${amount}。` : lang === "zh" ? `今日支付 ${amount}。` : lang === "es" ? `${amount} hoy.` : `${amount} today.`,
  depositTitle: (lang: BookingLang, now: string, later: string, date: string) =>
    lang === "zht"
      ? `今日支付 ${now}，${date} 支付 ${later}`
      : lang === "zh"
      ? `今日支付 ${now}，${date} 支付 ${later}`
      : lang === "es"
        ? `Paga ${now} hoy y ${later} el ${date}`
        : `Pay ${now} today, then ${later} on ${date}`,
  depositNote: (lang: BookingLang) =>
    lang === "zht"
      ? "現在支付 49%，其餘 51% 將在入住前 30 天用您結帳時儲存的信用卡自動扣款。"
      : lang === "zh"
      ? "现在支付 49%，其余 51% 将在入住前 30 天用您结账时保存的银行卡自动扣款。"
      : lang === "es"
        ? "49% ahora. El 51% restante se cobra automáticamente 30 días antes de la llegada con la tarjeta que guardes al pagar."
        : "49% now. The remaining 51% is charged automatically 30 days before arrival, using the card you save at checkout.",
  damageDeposit: (lang: BookingLang, amount: string) =>
    lang === "zht"
      ? `損壞押金：入住前 3 天在您的信用卡上預授權 ${amount}（不扣款），退房 5 天後釋放。`
      : lang === "zh"
      ? `损坏押金：入住前 3 天在您的银行卡上预授权 ${amount}（不扣款），退房 5 天后释放。`
      : lang === "es"
        ? `Depósito por daños: retención de ${amount} en tu tarjeta (no es un cargo) desde 3 días antes de la llegada, liberada 5 días después de la salida.`
        : `Damage deposit: a ${amount} hold on your card (not a charge) from 3 days before arrival, released 5 days after departure.`,
  depositThanks: (lang: BookingLang, date: string) =>
    lang === "zht"
      ? `謝謝，我們已收到您的訂金。其餘 51% 將於 ${date} 自動扣款。確認函將很快寄送到您的電子信箱。`
      : lang === "zh"
      ? `谢谢，我们已收到您的定金。其余 51% 将于 ${date} 自动扣款。确认函将很快发送到您的邮箱。`
      : lang === "es"
        ? `Gracias, recibimos tu depósito. El 51% restante se cobrará automáticamente el ${date}. En breve te enviaremos una confirmación por correo.`
        : `Thank you, your deposit was received. The remaining 51% will be charged automatically on ${date}. A confirmation will be sent to your email shortly.`,
  converted: (lang: BookingLang, currencyName: string, code: string, dueToday: boolean) =>
    lang === "zht"
      ? `此總價為按 ${code} 的近似換算，實際以加元收費。${dueToday ? "今日應付" : ""}準確金額：`
      : lang === "zh"
      ? `此总价为按 ${code} 的近似换算，实际以加元收费。${dueToday ? "今日应付" : ""}准确金额：`
      : lang === "es"
        ? `Este total es una conversión aproximada a ${code}. Las reservas se cobran en CAD. Monto exacto${dueToday ? " a pagar hoy" : ""}: `
        : `This total is in ${currencyName}, as an approximate conversion. Reservations will be charged in CAD. Exact amount${dueToday ? " due today" : ""}: `,
  chargedCad: (lang: BookingLang) =>
    lang === "zht" ? "實際以加元收費。準確金額：" : lang === "zh" ? "实际以加元收费。准确金额：" : lang === "es" ? "Las reservas se cobran en CAD. Monto exacto: " : "Reservations will be charged in CAD. Exact amount: ",
};

/** Translate a quote line title sent by the server. */
export function lineTitle(lang: BookingLang, title: string): string {
  if (lang === "en") return title;
  const m = /^(\d+)-night stay discount$/.exec(title);
  if (m) return bookingF.stayDiscount(lang, Number(m[1]));
  return bookingT(lang)(title);
}
