import { editorialLocales } from '../data/editorialTranslations'
import { siteOrigin } from './siteIdentity'

export const discoveryLocales = editorialLocales

export const nativeLanguageNames = {
  en: 'English', fr: 'Français', de: 'Deutsch', ar: 'العربية',
  es: 'Español', pt: 'Português', hi: 'हिन्दी', ja: '日本語', ko: '한국어',
}

const discoveryCopy = {
  ko: [
    '한국어로 Themezyo 살펴보기',
    'AI로 만든 사이트를 고치고, 미완성 프로젝트를 마무리하며, 웹·모바일·AI 제품을 개발합니다. 서비스와 기술 가이드, 템플릿을 살펴보세요.',
    '언어 선택', '개발 및 개선 서비스', '기술 가이드', '웹사이트 및 앱 템플릿', '자주 묻는 질문',
    '어떤 도움을 받을 수 있나요?',
    '사이트 오류를 진단하고, 미완성 앱을 마무리하며, 백엔드, 결제, 호스팅 및 자동화를 연동합니다.',
    '템플릿을 바로 운영할 수 있나요?',
    '템플릿은 편집할 수 있는 예제입니다. 실제 데이터 연동, 보안, 배포 범위는 별도로 정합니다.',
    '어떻게 상담을 시작하나요?',
    '사이트 주소나 만들고 싶은 기능을 알려 주세요. 비밀번호, API 키 및 민감한 정보는 보내지 마세요.',
    '프로젝트 상담', '일부 기술 가이드와 서비스 상세 페이지는 영어로 제공됩니다.', '언어별 Themezyo 안내',
  ],
  "en": [
    "Explore Themezyo in English",
    "Themezyo repairs AI-built websites, completes unfinished projects, and develops web, mobile, and AI products. Browse services, technical guides, and template concepts.",
    "Choose your language",
    "Development and repair services",
    "Technical guides",
    "Website and app templates",
    "Common questions",
    "What can Themezyo help with?",
    "Themezyo helps diagnose broken AI-built sites, complete unfinished applications, and connect backends, payments, hosting, and automation.",
    "Are the templates finished products?",
    "Templates are demonstrations and editable starting points. Production data, integrations, security, and deployment are scoped separately.",
    "How do I request help?",
    "Send the affected URL or a short description of what you want to build, fix, or finish. Leave out passwords, API keys, and sensitive records.",
    "Discuss your project",
    "The linked guides and service details include English technical explanations.",
    "Explore Themezyo by language"
  ],
  "fr": [
    "Explorer Themezyo en français",
    "Themezyo répare les sites créés par IA, finalise les projets inachevés et développe des applications web, mobiles et IA. Découvrez les services, guides et modèles.",
    "Choisir la langue",
    "Services de développement et de réparation",
    "Guides techniques",
    "Modèles de sites et d’applications",
    "Questions fréquentes",
    "En quoi Themezyo peut-il vous aider ?",
    "Themezyo diagnostique les sites IA en panne, finalise les applications inachevées et intègre les données, les paiements, l’hébergement et l’automatisation.",
    "Les modèles sont-ils des produits finis ?",
    "Les modèles sont des démonstrations modifiables. Les données, les intégrations, la sécurité et le déploiement en production font l’objet d’un périmètre distinct.",
    "Comment demander de l’aide ?",
    "Envoyez l’URL concernée ou une courte description de ce que vous souhaitez créer, corriger ou terminer. N’envoyez pas de mots de passe, de clés API ni de données sensibles.",
    "Discuter de votre projet",
    "Les guides et fiches liés contiennent des explications techniques en anglais.",
    "Explorer Themezyo par langue"
  ],
  "de": [
    "Themezyo auf Deutsch entdecken",
    "Themezyo repariert KI-erstellte Websites, stellt unfertige Projekte fertig und entwickelt Web-, Mobil- und KI-Anwendungen. Entdecken Sie Leistungen, Leitfäden und Vorlagen.",
    "Sprache auswählen",
    "Entwicklung und Reparatur",
    "Technische Leitfäden",
    "Website- und App-Vorlagen",
    "Häufige Fragen",
    "Wobei kann Themezyo helfen?",
    "Themezyo untersucht defekte KI-Websites, stellt Anwendungen fertig und unterstützt bei Backends, Zahlungen, Hosting und Automatisierung.",
    "Sind die Vorlagen fertige Produkte?",
    "Vorlagen sind Demos und bearbeitbare Ausgangspunkte. Produktivdaten, Integrationen, Sicherheit und Bereitstellung werden gesondert geplant.",
    "Wie frage ich Unterstützung an?",
    "Senden Sie die betroffene URL oder beschreiben Sie kurz, was Sie entwickeln, reparieren oder fertigstellen möchten. Senden Sie keine Passwörter, API-Schlüssel oder sensiblen Daten.",
    "Projekt besprechen",
    "Verlinkte Leitfäden und Leistungsseiten enthalten technische Erläuterungen auf Englisch.",
    "Themezyo nach Sprache entdecken"
  ],
  "ar": [
    "استكشف Themezyo باللغة العربية",
    "تصلح Themezyo المواقع المبنية بالذكاء الاصطناعي، وتكمل المشاريع غير المنجزة، وتطوّر تطبيقات الويب والجوال والذكاء الاصطناعي. استكشف الخدمات والأدلة والقوالب.",
    "اختر اللغة",
    "خدمات التطوير والإصلاح",
    "الأدلة التقنية",
    "قوالب المواقع والتطبيقات",
    "الأسئلة الشائعة",
    "كيف يمكن أن تساعدك Themezyo؟",
    "تساعدك Themezyo في تشخيص المواقع المعطّلة وإكمال التطبيقات وربط الخدمات الخلفية والمدفوعات والاستضافة والأتمتة.",
    "هل القوالب منتجات جاهزة للإنتاج؟",
    "القوالب عروض توضيحية ونقاط بداية قابلة للتعديل. تُحدَّد بيانات الإنتاج والتكاملات والأمان والنشر ضمن نطاق منفصل.",
    "كيف أطلب المساعدة؟",
    "أرسل رابط الصفحة المتأثرة أو وصفاً قصيراً لما تريد بناءه أو إصلاحه أو إكماله. لا ترسل كلمات المرور أو مفاتيح API أو السجلات الحساسة.",
    "ناقش مشروعك",
    "تتضمن الأدلة وصفحات الخدمات المرتبطة شروحات تقنية باللغة الإنجليزية.",
    "استكشف Themezyo حسب اللغة"
  ],
  "es": [
    "Explora Themezyo en español",
    "Themezyo repara sitios creados con IA, completa proyectos pendientes y desarrolla productos web, móviles y de IA. Explora servicios, guías y plantillas.",
    "Elige tu idioma",
    "Servicios de desarrollo y reparación",
    "Guías técnicas",
    "Plantillas de sitios y aplicaciones",
    "Preguntas frecuentes",
    "¿En qué puede ayudarte Themezyo?",
    "Themezyo ayuda a diagnosticar sitios de IA con fallos, completar aplicaciones e integrar servicios de backend, pagos, alojamiento y automatización.",
    "¿Las plantillas son productos terminados?",
    "Las plantillas son demostraciones y puntos de partida editables. Los datos en producción, las integraciones, la seguridad y el despliegue se definen por separado.",
    "¿Cómo solicito ayuda?",
    "Envía la URL afectada o describe brevemente qué quieres crear, reparar o terminar. Evita incluir contraseñas, claves API o registros sensibles.",
    "Habla de tu proyecto",
    "Las guías y las fichas enlazadas contienen explicaciones técnicas en inglés.",
    "Explora Themezyo por idioma"
  ],
  "pt": [
    "Explore a Themezyo em português",
    "A Themezyo repara sites criados com IA, conclui projetos pendentes e desenvolve produtos web, móveis e de IA. Explore serviços, guias e modelos.",
    "Escolha seu idioma",
    "Serviços de desenvolvimento e reparo",
    "Guias técnicos",
    "Modelos de sites e aplicativos",
    "Perguntas frequentes",
    "Como a Themezyo pode ajudar?",
    "A Themezyo ajuda a diagnosticar sites com falhas, concluir aplicativos e conectar backend, pagamentos, hospedagem e automação.",
    "Os modelos são produtos prontos?",
    "Os modelos são demonstrações e pontos de partida editáveis. Dados de produção, integrações, segurança e implantação são definidos separadamente.",
    "Como solicito ajuda?",
    "Envie a URL afetada ou descreva brevemente o que quer criar, corrigir ou concluir. Não inclua senhas, chaves de API ou registros sensíveis.",
    "Fale sobre seu projeto",
    "Os guias e as páginas vinculadas contêm explicações técnicas em inglês.",
    "Explore a Themezyo por idioma"
  ],
  "hi": [
    "हिंदी में Themezyo देखें",
    "Themezyo एआई से बनी वेबसाइटों की मरम्मत करता है, अधूरे प्रोजेक्ट पूरे करता है और वेब, मोबाइल व एआई उत्पाद बनाता है। सेवाएँ, तकनीकी गाइड और टेम्पलेट देखें।",
    "भाषा चुनें",
    "विकास और मरम्मत सेवाएँ",
    "तकनीकी गाइड",
    "वेबसाइट और ऐप टेम्पलेट",
    "आम सवाल",
    "Themezyo किस काम में मदद करता है?",
    "Themezyo खराब वेबसाइट की वजह ढूँढने, अधूरे ऐप पूरे करने और बैकएंड, भुगतान, होस्टिंग व ऑटोमेशन जोड़ने में मदद करता है।",
    "क्या टेम्पलेट तैयार उत्पाद हैं?",
    "टेम्पलेट डेमो और संपादन योग्य शुरुआती सामग्री हैं। प्रोडक्शन डेटा, इंटीग्रेशन, सुरक्षा और डिप्लॉयमेंट का दायरा अलग तय होता है।",
    "मदद कैसे माँगें?",
    "प्रभावित URL या जो बनाना, सुधारना या पूरा करना चाहते हैं उसका छोटा विवरण भेजें। पासवर्ड, API कुंजी और संवेदनशील रिकॉर्ड न भेजें।",
    "अपनी परियोजना पर चर्चा करें",
    "लिंक की गई गाइड और सेवा पेजों में तकनीकी विवरण अंग्रेज़ी में हैं।",
    "भाषा के अनुसार Themezyo देखें"
  ],
  "ja": [
    "日本語でThemezyoを知る",
    "ThemezyoはAIで作ったサイトの修復、未完成プロジェクトの仕上げ、Web・モバイル・AI製品の開発を支援します。サービス、技術ガイド、テンプレートをご覧ください。",
    "言語を選ぶ",
    "開発・修復サービス",
    "技術ガイド",
    "サイト・アプリのテンプレート",
    "よくある質問",
    "Themezyoには何を相談できますか？",
    "不具合のあるサイトの調査、未完成アプリの仕上げ、バックエンド・決済・ホスティング・自動化の連携を支援します。",
    "テンプレートは完成した製品ですか？",
    "テンプレートは動作例や編集可能な出発点です。本番データ、連携、セキュリティ、デプロイは別途範囲を確認します。",
    "どうすれば相談できますか？",
    "対象のURLか、作りたいもの・直したいことの概要をお知らせください。パスワード、APIキー、機密記録は送信しないでください。",
    "プロジェクトを相談する",
    "リンク先のガイドやサービス詳細には英語の技術解説が含まれます。",
    "言語別にThemezyoを見る"
  ]
}

export function getDiscoveryPath(locale) {
  return '/discover/' + locale
}

export function getDiscoveryAlternates() {
  return {
    ...Object.fromEntries(discoveryLocales.map((locale) => [locale, siteOrigin + getDiscoveryPath(locale)])),
    'x-default': siteOrigin + getDiscoveryPath('en'),
  }
}

export function getDiscoveryCopy(locale) {
  const [
    title, description, languages, services, articles, templates, questions,
    helpQuestion, helpAnswer, demoQuestion, demoAnswer, contactQuestion, contactAnswer,
    contact, detailNote, link,
  ] = discoveryCopy[locale]
  return {
    title, description, languages, services, articles, templates, questions, contact, detailNote, link,
    faq: [[helpQuestion, helpAnswer], [demoQuestion, demoAnswer], [contactQuestion, contactAnswer]],
  }
}
