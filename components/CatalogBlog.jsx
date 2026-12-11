'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useI18n } from './I18nProvider'
import { describeCatalogIdea } from '../data/catalogIdeaDescriptions'
import { getCatalogIcon } from '../lib/catalogGuides'
import { localizeTemplateCategory } from '../lib/templateLocalization'
import { BlogText } from './BlogLanguage'

const labels = {
  en: {
    heading: 'Explore the catalog by category',
    intro: 'Find the website and app ideas currently available in the Themezyo catalog.',
    available: 'Available ideas',
    blog: 'Blog',
    view: 'See the template',
    prototype: 'These previews illustrate the template designs. Live integrations and production functionality depend on the final project scope.',
  },
  fr: {
    heading: 'Explorer le catalogue par catégorie',
    intro: 'Découvrez les idées de sites et d’applications actuellement disponibles dans le catalogue Themezyo.',
    available: 'Idées disponibles',
    blog: 'Blog',
    view: 'Voir le modèle',
    prototype: 'Ces aperçus illustrent les modèles. Les intégrations et les fonctionnalités en production dépendent du périmètre final.',
  },
  de: {
    heading: 'Katalog nach Kategorien entdecken',
    intro: 'Entdecken Sie die Website- und App-Ideen, die derzeit im Themezyo-Katalog verfügbar sind.',
    available: 'Verfügbare Ideen',
    blog: 'Blog',
    view: 'Vorlage ansehen',
    prototype: 'Die Vorschauen zeigen das Vorlagendesign. Produktive Funktionen und Integrationen hängen vom vereinbarten Projektumfang ab.',
  },
  ar: {
    heading: 'استكشف الكتالوج حسب الفئة',
    intro: 'تعرّف على أفكار المواقع والتطبيقات المتاحة حالياً في كتالوج Themezyo.',
    available: 'الأفكار المتاحة',
    blog: 'المدونة',
    view: 'عرض القالب',
    prototype: 'توضّح المعاينات تصميم القوالب. تعتمد الميزات والتكاملات الفعلية على نطاق المشروع النهائي.',
  },
  es: {
    heading: 'Explora el catálogo por categoría',
    intro: 'Encuentra las ideas para sitios y aplicaciones disponibles en el catálogo de Themezyo.',
    available: 'Ideas disponibles',
    blog: 'Blog',
    view: 'Ver la plantilla',
    prototype: 'Las vistas previas ilustran el diseño. Las integraciones y funciones de producción dependen del alcance final.',
  },
  pt: {
    heading: 'Explore o catálogo por categoria',
    intro: 'Encontre as ideias de sites e aplicativos disponíveis no catálogo da Themezyo.',
    available: 'Ideias disponíveis',
    blog: 'Blog',
    view: 'Ver o modelo',
    prototype: 'As prévias mostram o design dos modelos. Integrações e funções em produção dependem do escopo final.',
  },
  hi: {
    heading: 'श्रेणी के अनुसार कैटलॉग देखें',
    intro: 'Themezyo कैटलॉग में अभी उपलब्ध वेबसाइट और ऐप के विचार खोजें।',
    available: 'उपलब्ध विचार',
    blog: 'ब्लॉग',
    view: 'टेम्पलेट देखें',
    prototype: 'पूर्वावलोकन टेम्पलेट का डिज़ाइन दिखाते हैं। लाइव इंटीग्रेशन और सुविधाएँ परियोजना के अंतिम दायरे पर निर्भर हैं।',
  },
  ja: {
    heading: 'カテゴリ別にカタログを探す',
    intro: 'Themezyoのカタログで現在提供しているWebサイトやアプリのアイデアを探せます。',
    available: '利用可能なアイデア',
    blog: 'ブログ',
    view: 'テンプレートを見る',
    prototype: 'プレビューはテンプレートのデザイン例です。実際の連携や本番機能は、最終的な開発範囲によって異なります。',
  },
}

const articleCopy = {
  en: { title: (n, category) => n + ' AI solutions for ' + category, contents: 'In this article', preview: 'Template preview', scope: 'What this project includes', launch: 'How to turn the template into a working service' },
  fr: { title: (n, category) => n + ' solutions IA pour ' + category, contents: 'Dans cet article', preview: 'Aperçu du modèle', scope: 'Ce que comprend ce projet', launch: 'Comment passer du modèle au service' },
  de: { title: (n, category) => n + ' KI-Lösungen für ' + category, contents: 'In diesem Artikel', preview: 'Vorlagenvorschau', scope: 'Was dieses Projekt umfasst', launch: 'Von der Vorlage zum einsatzfähigen Angebot' },
  ar: { title: (n, category) => n + ' حلول ذكاء اصطناعي لفئة ' + category, contents: 'في هذه المقالة', preview: 'معاينة القالب', scope: 'ما يتضمنه المشروع', launch: 'كيف تحوّل القالب إلى خدمة فعلية' },
  es: { title: (n, category) => n + ' soluciones de IA para ' + category, contents: 'En este artículo', preview: 'Vista previa de la plantilla', scope: 'Qué incluye el proyecto', launch: 'Cómo convertir la plantilla en un servicio' },
  pt: { title: (n, category) => n + ' soluções de IA para ' + category, contents: 'Neste artigo', preview: 'Prévia do modelo', scope: 'O que o projeto inclui', launch: 'Como transformar o modelo em um serviço' },
  hi: { title: (n, category) => category + ' के लिए ' + n + ' एआई समाधान', contents: 'इस लेख में', preview: 'टेम्पलेट का पूर्वावलोकन', scope: 'इस परियोजना में क्या शामिल है', launch: 'टेम्पलेट को काम करने वाली सेवा में कैसे बदलें' },
  ja: { title: (n, category) => category + '向けのAIソリューション' + n + '選', contents: 'この記事の内容', preview: 'テンプレートのプレビュー', scope: 'このプロジェクトの内容', launch: 'テンプレートを実際のサービスにする方法' },
}

export function CatalogCategoryIndex({ guides }) {
  const { language } = useI18n()
  const copy = labels[language] || labels.en
  const numbers = new Intl.NumberFormat(language)

  return (
    <section aria-labelledby="catalog-guide-title" className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
      <h2 id="catalog-guide-title" className="text-2xl font-extrabold text-slate-900 sm:text-3xl">{copy.heading}</h2>
      <p className="mt-2 max-w-3xl leading-7 text-slate-600">{copy.intro}</p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {guides.map(({ title, path, count }) => (
          <li key={path}>
            <Link href={path} className="flex h-full items-center gap-3 rounded-xl border border-blue-100 bg-white p-4 hover:border-blue-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-blue-50">
                <Image src={getCatalogIcon(title)} alt="" width={22} height={22} />
              </span>
              <span className="font-semibold text-slate-900">
                {localizeTemplateCategory(title, language)}
                <span className="mt-0.5 block text-sm font-normal text-slate-600">{copy.available}: {numbers.format(count)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Screenshot({ src, title, label }) {
  return (
    <figure className="my-5">
      <div className="relative aspect-video overflow-hidden rounded-xl border border-blue-100 bg-slate-100">
        <Image src={src} alt={title} fill sizes="(min-width: 1024px) 800px, 100vw" className="object-contain" />
      </div>
      <figcaption className="mt-2 text-sm text-slate-600"><bdi>{title}</bdi> · {label}</figcaption>
    </figure>
  )
}

export function CatalogCategoryGuide({ category, ideas, title }) {
  const { language, languageMeta } = useI18n()
  const copy = labels[language] || labels.en
  const editorial = articleCopy[language] || articleCopy.en
  const localizedCategory = localizeTemplateCategory(category, language)
  const numbers = new Intl.NumberFormat(language)
  const single = ideas.length === 1 ? ideas[0] : null
  const heading = single
    ? (language === 'en' ? title : localizedCategory + ' · ' + single.title)
    : editorial.title(numbers.format(ideas.length), localizedCategory)

  return (
    <main lang={language} dir={languageMeta.dir} className="min-h-screen bg-gray-50">
      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <header className="border-b border-blue-100 pb-7">
          <Link href="/blog" className="font-semibold text-blue-800 underline">{copy.blog}</Link>
          <p className="mt-5 font-semibold text-blue-800">{localizedCategory}</p>
          <h1 className="mt-2 text-balance text-4xl font-extrabold text-slate-900 sm:text-5xl">{heading}</h1>
          <p className="mt-4 text-lg leading-8 text-slate-700">
            {single ? describeCatalogIdea(single, language) : copy.intro}
          </p>
          <p className="mt-3 text-sm font-semibold text-slate-600">Themezyo</p>
        </header>
        <ol className="list-none divide-y divide-blue-100">
          {ideas.map((idea, index) => (
            <li key={idea.id} id={idea.id} className="scroll-mt-28 py-8">
              <h2 className="text-2xl font-extrabold text-slate-900">
                {!single && <span aria-hidden="true" className="me-2 text-blue-700">{numbers.format(index + 1)}.</span>}
                <bdi>{idea.title}</bdi>
              </h2>
              {idea.thumbnail && (
                <Screenshot src={idea.thumbnail} title={idea.title} label={editorial.preview} />
              )}
              {!single && <p className="mt-3 text-lg leading-8 text-slate-700">{describeCatalogIdea(idea, language)}</p>}
              {idea.guidance && <p className="mt-3 leading-8 text-slate-700"><BlogText>{idea.guidance.use}</BlogText></p>}
              {idea.features.length > 0 && (
                <>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">{editorial.scope}</h3>
                  <ul className="mt-2 list-disc space-y-2 ps-5 leading-7 text-slate-700">
                    {idea.features.map((feature) => <li key={feature}><BlogText>{feature}</BlogText></li>)}
                  </ul>
                </>
              )}
              {idea.launchNote && (
                <>
                  <h3 className="mt-6 text-xl font-bold text-slate-900">{editorial.launch}</h3>
                  <p className="mt-3 text-lg leading-8 text-slate-700"><BlogText>{idea.launchNote}</BlogText></p>
                  {idea.guidance && <p className="mt-3 leading-8 text-slate-700"><BlogText>{idea.guidance.build}</BlogText></p>}
                </>
              )}
              {idea.guidance && (
                <section className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-5">
                  <h3 className="text-lg font-bold text-slate-900"><BlogText>What to verify before launch</BlogText></h3>
                  <p className="mt-2 leading-8 text-slate-700"><BlogText>{idea.guidance.verify}</BlogText></p>
                </section>
              )}
              {single && idea.secondaryImage && <Screenshot src={idea.secondaryImage} title={idea.title} label={editorial.preview} />}
              <Link href={'/templates/' + idea.id} aria-label={copy.view + ': ' + idea.title} className="mt-5 inline-flex rounded-lg border border-blue-200 px-4 py-2 font-semibold text-blue-800 hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700">
                {copy.view}
              </Link>
            </li>
          ))}
        </ol>
        <p className="border-t border-blue-100 pt-5 leading-7 text-slate-700">{copy.prototype}</p>
      </article>
    </main>
  )
}
