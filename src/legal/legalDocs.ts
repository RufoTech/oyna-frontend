import type { Block, Lang } from "./privacyContent";

export interface LegalDocText {
  htmlLang: string;
  pageTitle: string;
  description: string;
  homeAria: string;
  logoAlt: string;
  back: string;
  eyebrow: string;
  title: string;
  meta: string;
  controllerLabel: string;
  controllerValue: string;
  contactLabel: string;
  footer: string;
  blocks: Block[];
}

export type LegalDocKey = "terms" | "dataDeletion";

const OPERATOR: Record<Lang, string> = {
  az: "Ələkbərli Rüfət Rəfayil oğlu, fərdi sahibkar (VÖEN 22.07.2026-cı il tarixindən qeydiyyatdadır) — Zivərbəy Əhmədbəyov küç. 16, Yasamal rayonu, Bakı AZ1000, Azərbaycan",
  en: "Ələkbərli Rüfət Rəfayil oğlu, individual entrepreneur (tax-registered since 22 July 2026) — 16 Zivarbay Ahmadbayov St., Yasamal district, Baku AZ1000, Azerbaijan",
  ru: "Ələkbərli Rüfət Rəfayil oğlu, индивидуальный предприниматель (налоговый учёт с 22 июля 2026 г.) — ул. Зивярбея Ахмедбекова, 16, район Ясамал, Баку AZ1000, Азербайджан",
};

const common = {
  az: { htmlLang: "az", homeAria: "Oyna — ana səhifə", logoAlt: "Oyna loqosu", back: "← Ana səhifə", eyebrow: "Oyna · Hüquqi", controllerLabel: "Operator:", contactLabel: "Əlaqə:", footer: "© 2026 Oyna. Bütün hüquqlar qorunur." },
  en: { htmlLang: "en", homeAria: "Oyna — home", logoAlt: "Oyna logo", back: "← Home", eyebrow: "Oyna · Legal", controllerLabel: "Operator:", contactLabel: "Contact:", footer: "© 2026 Oyna. All rights reserved." },
  ru: { htmlLang: "ru", homeAria: "Oyna — главная", logoAlt: "Логотип Oyna", back: "← Главная", eyebrow: "Oyna · Правовая информация", controllerLabel: "Оператор:", contactLabel: "Контакты:", footer: "© 2026 Oyna. Все права защищены." },
} as const;

const OWNER_MAIL = "[alakbarlirufat@gmail.com](mailto:alakbarlirufat@gmail.com)";

export const legalDocs: Record<LegalDocKey, Record<Lang, LegalDocText>> = {
  terms: {
    az: {
      ...common.az,
      pageTitle: "İstifadə Şərtləri — Oyna",
      description: "Oyna mobil tətbiqi və oyna.site üçün istifadə şərtləri (Terms of Service).",
      title: "İstifadə Şərtləri",
      meta: "Son yenilənmə: 12 dekabr 2026 · Tətbiq: Oyna mobil tətbiqi (Android / iOS) və oyna.site",
      controllerValue: OPERATOR.az,
      blocks: [
        { p: "Bu İstifadə Şərtləri («Şərtlər») Oyna mobil tətbiqindən və oyna.site saytından («Xidmət») istifadəni tənzimləyir. Xidmətdən istifadə etməklə bu Şərtlərlə razılaşırsınız. Razı deyilsinizsə, Xidmətdən istifadə etməyin." },
        { h2: "1. Xidmət haqqında" },
        { p: "Oyna Bakıdakı internet klubları və oyun məkanlarını kəşf etmək, müqayisə etmək və onlara rezervasiya sorğusu göndərmək üçün vasitədir. Oyna məkanların özü deyil — məkanlar müstəqil bizneslərdir və oturumu, qiyməti və xidmət keyfiyyətini özləri təyin edirlər." },
        { h2: "2. Hesab" },
        { ul: [
          "Hesab yaratmaq üçün e-poçt və şifrə, Google hesabı və ya Sign in with Apple istifadə edə bilərsiniz; telefon nömrəniz WhatsApp üzərindən birdəfəlik kodla təsdiqlənə bilər.",
          "Xidmətdən istifadə üçün ən azı **16 yaşınız** olmalıdır.",
          "Təqdim etdiyiniz məlumatların düzgün olmasına və hesabınızın təhlükəsizliyinə (şifrənin gizli saxlanmasına) siz cavabdehsiniz. Hesabınızla edilən əməllərə görə məsuliyyət daşıyırsınız.",
          "Hesabınızı istənilən vaxt tətbiqdə Profil → «Hesabı sil» bölməsindən silə bilərsiniz (bax: [Məlumatların silinməsi](/data-deletion/)).",
        ] },
        { h2: "3. Rezervasiyalar" },
        { ul: [
          "Tətbiq vasitəsilə göndərdiyiniz rezervasiya **sorğudur**; o, məkanın təsdiqindən sonra qüvvəyə minir. Təsdiq, ləğv və dəyişiklik şərtləri müvafiq məkanın qaydalarından asılıdır.",
          "Rezervasiya detalları, telefon nömrəniz və tətbiqdaxili zənglər seçdiyiniz məkanın administrasiyasına çatdırılır (bax: [Məxfilik Siyasəti](/privacy/)).",
          "Ödənişlər tətbiqdə aparılmır; məkanla hesablaşma məkanın öz şərtləri ilə, tətbiqdən kənar həyata keçirilir. Oyna məkan ilə sizin aranızdakı müqavilənin tərəfi deyil.",
          "Qeyd olunan check-in və gecikmə güzəşt müddətlərinə riayət etməməyiniz rezervasiyanın ləğvinə səbəb ola bilər.",
        ] },
        { h2: "4. İstifadəçi məzmunu" },
        { p: "Yazdığınız rəy və şərhlər, profil adı və şəkli sizin məzmununuzdur. Onların məzmununa görə özünüz məsuliyyət daşıyırsınız və Xidmətin işləməsi üçün (məs., rəylərin adınızla digər istifadəçilərə göstərilməsi) bizə qeyri-müstəsna, məhdud istifadə hüququ verirsiniz. Qanunsuz, təhqiramiz, yalan, başqasının hüquqlarını pozan və ya aldadıcı məzmun yerləşdirmək qadağandır; belə məzmunu silə bilərik." },
        { h2: "5. Qadağan olunmuş davranış" },
        { ul: [
          "saxta və ya təkrarlanan rezervasiyalar yaratmaq, məkanları və ya digər istifadəçiləri aldatmaq;",
          "Xidmətə icazəsiz giriş, təhlükəsizlik mexanizmlərini (o cümlədən cihaz və tətbiq bütövlüyü yoxlamalarını) dövr etmək, Xidmətin işini pozmaq və ya həddindən artıq yükləmək;",
          "tətbiqdaxili zəngləri sui-istifadə etmək, təhqir və ya təcavüz;",
          "Xidmətin məlumatlarını avtomatlaşdırılmış üsulla kütləvi şəkildə çıxarmaq (scraping) və ya tərs mühəndislik;",
          "qüvvədə olan qanunvericiliyi pozmaq.",
        ] },
        { h2: "6. Əqli mülkiyyət" },
        { p: "Oyna adı, loqosu, dizaynı və tətbiqin proqram təminatı operatora məxsusdur və qanunla qorunur. Bu Şərtlər sizə yalnız Xidmətdən şəxsi, qeyri-kommersiya məqsədi ilə istifadə üçün məhdud, qeyri-müstəsna hüquq verir. Məkanların adları, foto və məlumatları müvafiq sahiblərinə məxsusdur." },
        { h2: "7. Üçüncü tərəf xidmətləri" },
        { p: "Xidmət Google (Firebase, Maps, Sign-In), Apple, Meta (WhatsApp), Infobip kimi üçüncü tərəf xidmətlərdən istifadə edir; onların da öz şərtləri və siyasətləri tətbiq olunur. Bu xidmətlərin işləməməsinə görə cavabdehlik daşımırıq." },
        { h2: "8. Məsuliyyətin məhdudlaşdırılması" },
        { ul: [
          "Xidmət «olduğu kimi» və «mövcud olduğu kimi» təqdim olunur; fasiləsiz və xətasız işləməsinə zəmanət vermirik.",
          "Məkanların təqdim etdiyi məlumatların (iş saatları, qiymətlər, boş yerlər və s.) dəqiqliyinə və məkanların xidmətinə görə məsuliyyət daşımırıq.",
          "Qanunla icazə verilən maksimum dərəcədə dolayı və nəticə zərərlərinə görə məsuliyyət daşımırıq. Bu bənd qanunla istisna oluna bilməyən məsuliyyətə (məs., qəsdən vurulmuş zərər) aid deyil.",
        ] },
        { h2: "9. Xidmətin dayandırılması" },
        { p: "Bu Şərtləri pozduğunuz halda hesabınıza girişi məhdudlaşdıra və ya dayandıra bilərik. Siz də istənilən vaxt hesabınızı silərək Xidmətdən istifadəni dayandıra bilərsiniz. Xidmətin hər hansı hissəsini dəyişdirmək və ya dayandırmaq hüququnu saxlayırıq." },
        { h2: "10. Şərtlərə dəyişikliklər" },
        { p: "Şərtlər yeniləndikdə «Son yenilənmə» tarixi dəyişdirilir, əhəmiyyətli dəyişikliklər barədə tətbiqdə və ya saytda məlumat verilir. Dəyişikliklərdən sonra Xidmətdən istifadəni davam etdirməyiniz yeni Şərtləri qəbul etdiyiniz mənasına gəlir." },
        { h2: "11. Tətbiq olunan hüquq" },
        { p: "Bu Şərtlərə Azərbaycan Respublikasının qanunvericiliyi tətbiq olunur. Mübahisələr əvvəlcə danışıqlar yolu ilə, razılıq əldə olunmadıqda Azərbaycan Respublikasının səlahiyyətli məhkəmələrində həll edilir. Qanunla nəzərdə tutulmuş istehlakçı hüquqlarınız saxlanılır." },
        { h2: "12. Əlaqə" },
        { ul: ["E-poçt: {email}", "E-poçt: " + OWNER_MAIL, "Məxfilik: [Məxfilik Siyasəti](/privacy/) · Məlumatların silinməsi: [Təlimat](/data-deletion/)"] },
      ],
    },
    en: {
      ...common.en,
      pageTitle: "Terms of Service — Oyna",
      description: "Terms of Service for the Oyna mobile app and oyna.site.",
      title: "Terms of Service",
      meta: "Last updated: December 12, 2026 · Applies to: Oyna mobile app (Android / iOS) and oyna.site",
      controllerValue: OPERATOR.en,
      blocks: [
        { p: "These Terms of Service (the \"Terms\") govern your use of the Oyna mobile app and the oyna.site website (the \"Service\"). By using the Service you agree to these Terms. If you do not agree, do not use the Service." },
        { h2: "1. About the Service" },
        { p: "Oyna is a tool for discovering and comparing internet clubs and gaming venues in Baku and for sending reservation requests to them. Oyna is not the venues themselves — venues are independent businesses and set their own sessions, prices and quality of service." },
        { h2: "2. Account" },
        { ul: [
          "You can create an account with email and password, a Google account or Sign in with Apple; your phone number may be verified with a one-time code over WhatsApp.",
          "You must be at least **16 years old** to use the Service.",
          "You are responsible for the accuracy of the information you provide and for keeping your account secure (including your password). You are responsible for activity under your account.",
          "You can delete your account at any time in the app under Profile → \"Delete account\" (see [Data deletion](/data-deletion/?lang=en)).",
        ] },
        { h2: "3. Reservations" },
        { ul: [
          "A reservation you submit through the app is a **request**; it takes effect once the venue confirms it. Confirmation, cancellation and change conditions depend on the venue's own rules.",
          "Reservation details, your phone number and in-app calls are passed to the administration of the venue you choose (see the [Privacy Policy](/privacy/?lang=en)).",
          "Payments are not made in the app; you settle with the venue under its own terms, outside the app. Oyna is not a party to the agreement between you and the venue.",
          "Missing the stated check-in time or arrival grace period may lead to cancellation of the reservation.",
        ] },
        { h2: "4. User content" },
        { p: "Reviews and comments you write, and your profile name and photo, are your content. You are responsible for them and you grant us a non-exclusive, limited right to use them to operate the Service (for example, to show reviews with your name to other users). Posting unlawful, abusive, false, misleading content or content that infringes others' rights is prohibited; we may remove such content." },
        { h2: "5. Prohibited conduct" },
        { ul: [
          "creating fake or duplicate reservations, or deceiving venues or other users;",
          "unauthorized access to the Service, circumventing security mechanisms (including device and app integrity checks), disrupting or overloading the Service;",
          "abusing in-app calls, harassment or threats;",
          "automated bulk extraction of Service data (scraping) or reverse engineering;",
          "violating applicable law.",
        ] },
        { h2: "6. Intellectual property" },
        { p: "The Oyna name, logo, design and the app software belong to the operator and are protected by law. These Terms grant you only a limited, non-exclusive right to use the Service for personal, non-commercial purposes. Venue names, photos and information belong to their respective owners." },
        { h2: "7. Third-party services" },
        { p: "The Service uses third-party services such as Google (Firebase, Maps, Sign-In), Apple, Meta (WhatsApp) and Infobip, which have their own terms and policies. We are not responsible for failures of those services." },
        { h2: "8. Limitation of liability" },
        { ul: [
          "The Service is provided \"as is\" and \"as available\"; we do not guarantee uninterrupted or error-free operation.",
          "We are not responsible for the accuracy of information provided by venues (opening hours, prices, availability, etc.) or for venues' services.",
          "To the maximum extent permitted by law, we are not liable for indirect or consequential damages. This does not apply to liability that cannot be excluded by law (for example, intentional harm).",
        ] },
        { h2: "9. Termination" },
        { p: "We may restrict or suspend your access if you breach these Terms. You may stop using the Service at any time by deleting your account. We reserve the right to modify or discontinue any part of the Service." },
        { h2: "10. Changes to these Terms" },
        { p: "When the Terms are updated, the \"Last updated\" date changes and significant changes are announced in the app or on the site. Continuing to use the Service after a change means you accept the new Terms." },
        { h2: "11. Governing law" },
        { p: "These Terms are governed by the laws of the Republic of Azerbaijan. Disputes are first resolved by negotiation and, failing agreement, in the competent courts of the Republic of Azerbaijan. Your statutory consumer rights are not affected." },
        { h2: "12. Contact" },
        { ul: ["Email: {email}", "Email: " + OWNER_MAIL, "See also: [Privacy Policy](/privacy/?lang=en) · [Data deletion instructions](/data-deletion/?lang=en)"] },
      ],
    },
    ru: {
      ...common.ru,
      pageTitle: "Условия использования — Oyna",
      description: "Условия использования мобильного приложения Oyna и сайта oyna.site.",
      title: "Условия использования",
      meta: "Последнее обновление: 12 декабря 2026 г. · Приложение: мобильное приложение Oyna (Android / iOS) и oyna.site",
      controllerValue: OPERATOR.ru,
      blocks: [
        { p: "Настоящие Условия использования («Условия») регулируют использование мобильного приложения Oyna и сайта oyna.site («Сервис»). Используя Сервис, вы соглашаетесь с этими Условиями. Если вы не согласны, не используйте Сервис." },
        { h2: "1. О Сервисе" },
        { p: "Oyna — инструмент для поиска и сравнения интернет-клубов и игровых заведений в Баку и отправки им запросов на бронирование. Oyna не является самими заведениями — заведения это независимые предприятия, которые сами определяют сеансы, цены и качество услуг." },
        { h2: "2. Аккаунт" },
        { ul: [
          "Аккаунт можно создать с помощью e-mail и пароля, аккаунта Google или Sign in with Apple; номер телефона может подтверждаться одноразовым кодом через WhatsApp.",
          "Для использования Сервиса вам должно быть не менее **16 лет**.",
          "Вы отвечаете за точность предоставленных данных и безопасность аккаунта (включая сохранность пароля), а также за действия, совершённые с вашего аккаунта.",
          "Вы можете удалить аккаунт в любой момент в приложении: Профиль → «Удалить аккаунт» (см. [Удаление данных](/data-deletion/?lang=ru)).",
        ] },
        { h2: "3. Бронирования" },
        { ul: [
          "Бронирование, отправленное через приложение, является **запросом**; оно вступает в силу после подтверждения заведением. Условия подтверждения, отмены и изменения зависят от правил заведения.",
          "Детали бронирования, ваш номер телефона и звонки в приложении передаются администрации выбранного вами заведения (см. [Политику конфиденциальности](/privacy/?lang=ru)).",
          "Оплата в приложении не производится; расчёт с заведением осуществляется по его условиям вне приложения. Oyna не является стороной договора между вами и заведением.",
          "Несоблюдение времени заезда (check-in) и льготного периода опоздания может привести к отмене бронирования.",
        ] },
        { h2: "4. Пользовательский контент" },
        { p: "Отзывы и комментарии, имя и фото профиля — ваш контент. Вы несёте за него ответственность и предоставляете нам неисключительное ограниченное право использовать его для работы Сервиса (например, показывать отзывы с вашим именем другим пользователям). Запрещено размещать незаконный, оскорбительный, ложный, вводящий в заблуждение контент или контент, нарушающий чужие права; мы можем удалять такой контент." },
        { h2: "5. Запрещённое поведение" },
        { ul: [
          "создание фиктивных или повторяющихся бронирований, введение в заблуждение заведений или пользователей;",
          "несанкционированный доступ к Сервису, обход механизмов безопасности (включая проверки целостности устройства и приложения), нарушение работы или чрезмерная нагрузка на Сервис;",
          "злоупотребление звонками в приложении, оскорбления и угрозы;",
          "автоматизированный массовый сбор данных Сервиса (скрейпинг) или обратная разработка;",
          "нарушение применимого законодательства.",
        ] },
        { h2: "6. Интеллектуальная собственность" },
        { p: "Название Oyna, логотип, дизайн и программное обеспечение приложения принадлежат оператору и охраняются законом. Настоящие Условия предоставляют вам лишь ограниченное неисключительное право использовать Сервис в личных некоммерческих целях. Названия, фотографии и информация заведений принадлежат их владельцам." },
        { h2: "7. Сторонние сервисы" },
        { p: "Сервис использует сторонние сервисы, такие как Google (Firebase, Maps, Sign-In), Apple, Meta (WhatsApp) и Infobip, у которых есть собственные условия и политики. Мы не отвечаем за сбои этих сервисов." },
        { h2: "8. Ограничение ответственности" },
        { ul: [
          "Сервис предоставляется «как есть» и «по мере доступности»; мы не гарантируем бесперебойную и безошибочную работу.",
          "Мы не отвечаем за точность информации, предоставленной заведениями (часы работы, цены, наличие мест и т. д.), и за услуги заведений.",
          "В максимально допустимой законом степени мы не отвечаем за косвенные и последующие убытки. Это не относится к ответственности, которую нельзя исключить по закону (например, умышленный вред).",
        ] },
        { h2: "9. Прекращение доступа" },
        { p: "При нарушении настоящих Условий мы можем ограничить или приостановить ваш доступ. Вы можете в любой момент прекратить использование Сервиса, удалив аккаунт. Мы оставляем за собой право изменять или прекращать любую часть Сервиса." },
        { h2: "10. Изменения Условий" },
        { p: "При обновлении Условий меняется дата «Последнее обновление», о существенных изменениях сообщается в приложении или на сайте. Продолжая использовать Сервис после изменений, вы принимаете новые Условия." },
        { h2: "11. Применимое право" },
        { p: "К настоящим Условиям применяется законодательство Азербайджанской Республики. Споры решаются сначала путём переговоров, а при недостижении согласия — в компетентных судах Азербайджанской Республики. Ваши установленные законом права потребителя сохраняются." },
        { h2: "12. Контакты" },
        { ul: ["E-mail: {email}", "E-mail: " + OWNER_MAIL, "См. также: [Политика конфиденциальности](/privacy/?lang=ru) · [Удаление данных](/data-deletion/?lang=ru)"] },
      ],
    },
  },
  dataDeletion: {
    az: {
      ...common.az,
      pageTitle: "Məlumatların silinməsi — Oyna",
      description: "Oyna istifadəçi məlumatlarının silinməsi təlimatı — Facebook, Instagram və WhatsApp vasitəsilə əldə olunan məlumatlar daxil.",
      title: "İstifadəçi məlumatlarının silinməsi",
      meta: "Son yenilənmə: 12 dekabr 2026 · Tətbiq: Oyna mobil tətbiqi (Android / iOS) və oyna.site",
      controllerValue: OPERATOR.az,
      blocks: [
        { p: "Bu səhifə Oyna-da hesabınızı və şəxsi məlumatlarınızı necə sildirə biləcəyinizi izah edir. Bu, Oyna-ya e-poçt, Google, Apple ilə daxil olan və ya telefon nömrəsini WhatsApp ilə təsdiqləyən istifadəçilərə, habelə Meta platformaları (Facebook, Instagram, WhatsApp) vasitəsilə bizə çatmış məlumatlara aiddir." },
        { h2: "Seçim 1 — Tətbiq daxilində (ən sürətli)" },
        { ul: [
          "Oyna tətbiqini açın və hesabınıza daxil olun.",
          "**Profil → «Hesabı sil»** bölməsinə keçin və silməni təsdiqləyin.",
          "Hesab dərhal silinir; əlaqəli şəxsi məlumatlarınız (rezervasiyalar, rəylər, sevimlilər, cihaz tokenləri və s.) silinir və ya anonimləşdirilir.",
        ] },
        { h2: "Seçim 2 — E-poçt ilə sorğu" },
        { p: "Tətbiqə girişiniz yoxdursa və ya Facebook, Instagram, WhatsApp vasitəsilə bizə çatmış məlumatlarınızın silinməsini istəyirsinizsə, {email} və ya " + OWNER_MAIL + " ünvanına **«Hesabımı sil»** mövzusu ilə yazın." },
        { ul: [
          "Mesajda qeydiyyatda istifadə etdiyiniz **e-poçt ünvanını** və/və ya **telefon nömrənizi** (WhatsApp) göstərin ki, sizi müəyyən edə bilək.",
          "Şəxsiyyətinizi təsdiqləmək üçün sizdən əlavə məlumat istəyə bilərik.",
          "Sorğunuzu **30 gün** ərzində icra edirik və icra olunduqda sizə yazılı bildiriş göndəririk.",
        ] },
        { h2: "Hansı məlumatlar silinir" },
        { ul: [
          "hesab məlumatları (ad, e-poçt, profil şəkli, giriş üsulu), təsdiqlənmiş telefon nömrəsi;",
          "rezervasiyalar, rəylər və sevimlilər (silinir və ya anonimləşdirilir);",
          "push bildiriş tokenləri (FCM) və əlaqəli cihaz məlumatları;",
          "Facebook, Instagram və ya WhatsApp vasitəsilə bizə çatmış məlumatlar (məs., telefon nömrəniz və bu kanallarla yazışmalar, əgər varsa) — bizim sistemlərimizdən silinir.",
        ] },
        { h2: "Nə silinməyə bilər" },
        { ul: [
          "Qanunla saxlanması tələb olunan məhdud məlumatlar qanuni müddət ərzində saxlanıla bilər.",
          "Rezervasiya etdiyiniz məkanlara artıq çatdırılmış məlumatlar həmin məkanların öz sistemlərində onların öz qaydaları ilə saxlanıla bilər — bunun üçün birbaşa məkana müraciət edin.",
          "Meta-nın (Facebook, Instagram, WhatsApp) öz serverlərində saxladığı məlumatları Meta idarə edir; onları Meta hesab parametrləri vasitəsilə silə bilərsiniz.",
          "Silinmədən sonra hesab bərpa olunmur.",
        ] },
        { h2: "Facebook / Instagram / WhatsApp ilə bağlı məlumatlar" },
        { p: "Oyna-nı Facebook, Instagram və ya WhatsApp hesabınızla əlaqələndirmisinizsə və ya bu kanallar vasitəsilə bizə mesaj göndərmisinizsə, yuxarıdakı Seçim 2 ilə həmin məlumatların silinməsini tələb edə bilərsiniz. Əlavə olaraq Facebook-da **Parametrlər → Tətbiqlər və vebsaytlar** bölməsindən Oyna-nı silsəniz, Meta-nın bizimlə paylaşdığı giriş icazəsi ləğv olunur." },
        { h2: "Əlaqə" },
        { ul: ["E-poçt: {email}", "E-poçt: " + OWNER_MAIL, "Ətraflı: [Məxfilik Siyasəti](/privacy/) · [İstifadə Şərtləri](/terms/)"] },
      ],
    },
    en: {
      ...common.en,
      pageTitle: "Data Deletion — Oyna",
      description: "How to delete your Oyna account and personal data, including data received via Facebook, Instagram and WhatsApp.",
      title: "User Data Deletion Instructions",
      meta: "Last updated: December 12, 2026 · Applies to: Oyna mobile app (Android / iOS) and oyna.site",
      controllerValue: OPERATOR.en,
      blocks: [
        { p: "This page explains how to have your Oyna account and personal data deleted. It applies to users who sign in with email, Google or Apple, or verify their phone number via WhatsApp, and to data that reached us through Meta platforms (Facebook, Instagram, WhatsApp)." },
        { h2: "Option 1 — In the app (fastest)" },
        { ul: [
          "Open the Oyna app and sign in.",
          "Go to **Profile → \"Delete account\"** and confirm.",
          "The account is deleted immediately; your related personal data (reservations, reviews, favorites, device tokens, etc.) is deleted or anonymized.",
        ] },
        { h2: "Option 2 — Request by email" },
        { p: "If you cannot access the app, or want data that reached us through Facebook, Instagram or WhatsApp deleted, email {email} or " + OWNER_MAIL + " with the subject **\"Delete my account\"**." },
        { ul: [
          "State the **email address** you registered with and/or your **phone number** (WhatsApp) so that we can identify you.",
          "We may ask for additional information to verify your identity.",
          "We complete the request within **30 days** and confirm to you in writing when it is done.",
        ] },
        { h2: "What is deleted" },
        { ul: [
          "account data (name, email, profile photo, sign-in method) and your verified phone number;",
          "reservations, reviews and favorites (deleted or anonymized);",
          "push notification tokens (FCM) and related device data;",
          "data that reached us through Facebook, Instagram or WhatsApp (for example your phone number and any conversations with us over these channels) — deleted from our systems.",
        ] },
        { h2: "What may be retained" },
        { ul: [
          "Limited data we are legally required to keep may be retained for the legal period.",
          "Data already delivered to venues you booked with may remain in the venues' own systems under their own rules — contact the venue directly for that.",
          "Data stored on Meta's own servers (Facebook, Instagram, WhatsApp) is controlled by Meta; you can delete it through your Meta account settings.",
          "An account cannot be restored after deletion.",
        ] },
        { h2: "Data related to Facebook / Instagram / WhatsApp" },
        { p: "If you connected Oyna with your Facebook, Instagram or WhatsApp account, or messaged us through these channels, you can request deletion of that data using Option 2 above. In addition, if you remove Oyna in Facebook under **Settings → Apps and Websites**, the sign-in permission Meta shares with us is revoked." },
        { h2: "Contact" },
        { ul: ["Email: {email}", "Email: " + OWNER_MAIL, "See also: [Privacy Policy](/privacy/?lang=en) · [Terms of Service](/terms/?lang=en)"] },
      ],
    },
    ru: {
      ...common.ru,
      pageTitle: "Удаление данных — Oyna",
      description: "Как удалить аккаунт и личные данные в Oyna, включая данные, полученные через Facebook, Instagram и WhatsApp.",
      title: "Инструкция по удалению данных пользователя",
      meta: "Последнее обновление: 12 декабря 2026 г. · Приложение: мобильное приложение Oyna (Android / iOS) и oyna.site",
      controllerValue: OPERATOR.ru,
      blocks: [
        { p: "На этой странице объясняется, как удалить ваш аккаунт Oyna и личные данные. Она относится к пользователям, которые входят через e-mail, Google или Apple либо подтверждают номер телефона через WhatsApp, а также к данным, полученным через платформы Meta (Facebook, Instagram, WhatsApp)." },
        { h2: "Вариант 1 — в приложении (быстрее всего)" },
        { ul: [
          "Откройте приложение Oyna и войдите в аккаунт.",
          "Перейдите в **Профиль → «Удалить аккаунт»** и подтвердите.",
          "Аккаунт удаляется сразу; связанные личные данные (бронирования, отзывы, избранное, токены устройств и т. д.) удаляются или обезличиваются.",
        ] },
        { h2: "Вариант 2 — запрос по e-mail" },
        { p: "Если у вас нет доступа к приложению или вы хотите удалить данные, полученные через Facebook, Instagram или WhatsApp, напишите на {email} или " + OWNER_MAIL + " с темой **«Удалить мой аккаунт»**." },
        { ul: [
          "Укажите **e-mail**, с которым вы регистрировались, и/или **номер телефона** (WhatsApp), чтобы мы могли вас идентифицировать.",
          "Для подтверждения личности мы можем запросить дополнительную информацию.",
          "Мы выполняем запрос в течение **30 дней** и письменно подтверждаем выполнение.",
        ] },
        { h2: "Что удаляется" },
        { ul: [
          "данные аккаунта (имя, e-mail, фото профиля, способ входа) и подтверждённый номер телефона;",
          "бронирования, отзывы и избранное (удаляются или обезличиваются);",
          "токены push-уведомлений (FCM) и связанные данные устройства;",
          "данные, полученные через Facebook, Instagram или WhatsApp (например, ваш номер телефона и переписка с нами по этим каналам) — удаляются из наших систем.",
        ] },
        { h2: "Что может сохраняться" },
        { ul: [
          "Ограниченные данные, хранение которых требуется по закону, могут храниться в течение установленного срока.",
          "Данные, уже переданные заведениям, где вы бронировали, могут храниться в их собственных системах по их правилам — обратитесь в заведение напрямую.",
          "Данные на серверах Meta (Facebook, Instagram, WhatsApp) контролирует Meta; их можно удалить через настройки аккаунта Meta.",
          "После удаления аккаунт восстановить нельзя.",
        ] },
        { h2: "Данные, связанные с Facebook / Instagram / WhatsApp" },
        { p: "Если вы связали Oyna с аккаунтом Facebook, Instagram или WhatsApp либо писали нам через эти каналы, вы можете потребовать удаления этих данных по Варианту 2. Кроме того, если вы удалите Oyna в Facebook в разделе **Настройки → Приложения и сайты**, разрешение на вход, которое Meta передаёт нам, будет отозвано." },
        { h2: "Контакты" },
        { ul: ["E-mail: {email}", "E-mail: " + OWNER_MAIL, "См. также: [Политика конфиденциальности](/privacy/?lang=ru) · [Условия использования](/terms/?lang=ru)"] },
      ],
    },
  },
};
