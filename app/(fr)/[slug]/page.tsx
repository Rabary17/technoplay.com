import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllPosts, getAllSlugs, getPostBySlug, getPostsByCategory, resolveCoverImage } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";
import { CATEGORIES, getCategory, resolveCategory, categoryUrl } from "@/lib/categories";
import { resolveAuthor, authorUrl } from "@/lib/authors";
import { formatDate } from "@/lib/format";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import AuthorBox from "@/components/AuthorBox";
import ArticleCard from "@/components/ArticleCard";
import CategoryHub from "@/components/CategoryHub";
import QuizArticle from "@/components/QuizArticle";
import { QUIZ_PAR_ARTICLE } from "@/lib/quiz-articles";
import { blogPostingSchema, faqSchema } from "@/lib/schema";
import { versionsOf, hreflangOf } from "@/lib/translations";
import ArticleLanguages from "@/components/i18n/ArticleLanguages";

// Questions de la section « FAQ » d'un article (gabarit éducatif) : chaque
// question est un <h3> suivi de sa réponse en <p>. Sert au balisage FAQPage.
function extraireFaq(html: string): { question: string; answer: string }[] {
  const bloc = html.match(/<h2[^>]*>\s*FAQ\s*<\/h2>([\s\S]*?)(?=<h2|$)/i);
  if (!bloc) return [];
  const texte = (x: string) =>
    x.replace(/<[^>]+>/g, "").replace(/&#39;/g, "'").replace(/&quot;/g, '"')
      .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").trim();
  return [...bloc[1].matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/g)].map((m) => ({
    question: texte(m[1]),
    answer: texte(m[2]),
  }));
}

// Ce segment sert deux types de pages au premier niveau d'URL :
//   - les articles (/<slug-article>/), un par fichier content/posts/*.md ;
//   - les pages de thème (/intelligence-artificielle/, /maison-connectee/...),
//     une par entrée de CATEGORIES (lib/categories.ts) — en `noindex, follow`.
// Pas de sous-catégories : la structure est volontairement à plat.
// Export statique : chaque slug connu au build devient un fichier HTML réel
// (out/<slug>/index.html) — pas de rendu à la demande, voir next.config.ts.
export function generateStaticParams() {
  const postSlugs = getAllSlugs();
  const categorySlugs = CATEGORIES.map((c) => c.slug);
  const clash = postSlugs.filter((slug) => (categorySlugs as string[]).includes(slug));
  if (clash.length) {
    throw new Error(
      `Slug d'article identique à un thème (renommer le fichier) : ${clash.join(", ")}`
    );
  }
  return [...postSlugs, ...categorySlugs].map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const category = getCategory(slug);
  if (category) {
    return {
      title: category.title,
      description: category.description,
      alternates: { canonical: categoryUrl(category) },
      // Les thèmes servent à naviguer, pas à se positionner : jamais
      // indexés (seuls articles, auteurs et pages le sont), mais leurs
      // liens restent suivis.
      robots: { index: false, follow: true },
      openGraph: {
        title: category.title,
        description: category.description,
        url: `${SITE_URL}${categoryUrl(category)}`,
        images: [{ url: `/covers/${category.slug}.png`, width: 1200, height: 630, alt: category.title }],
      },
    };
  }

  const post = getPostBySlug(slug);
  if (!post) return {};
  const url = `${SITE_URL}/${post.slug}/`;
  const author = resolveAuthor(post.author);
  // Image à la une (réelle ou de secours, voir lib/posts.ts) réutilisée
  // pour l'aperçu Open Graph/Twitter — un article partagé sans vignette a
  // beaucoup moins de clics et paraît moins sérieux.
  const cover = resolveCoverImage(post);
  const image = { url: cover.src, width: 1200, height: 630, alt: cover.alt };
  const seoTitle = post.seoTitle || post.title;
  return {
    // seoTitle est calibré < 60 caractères : on n'y ajoute pas « — Techno Play »
    title: post.seoTitle ? { absolute: post.seoTitle } : post.title,
    description: post.description,
    authors: [{ name: author.name, url: `${SITE_URL}${authorUrl(author)}` }],
    alternates: { canonical: `/${post.slug}/`, languages: hreflangOf(versionsOf(post.slug)) },
    openGraph: {
      type: "article",
      title: seoTitle,
      description: post.description,
      url,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [`${SITE_URL}${authorUrl(author)}`],
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: post.description,
      images: [image.url],
    },
  };
}

export default async function SlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const theme = getCategory(slug);
  if (theme) return <CategoryHub category={theme} />;

  const post = getPostBySlug(slug);
  if (!post) notFound();

  const cover = resolveCoverImage(post);
  const category = resolveCategory(post.category);
  const author = resolveAuthor(post.author);

  const crumbs = [{ name: "Accueil", href: "/" }];
  if (category) crumbs.push({ name: category.title, href: categoryUrl(category) });
  crumbs.push({ name: post.title, href: `/${post.slug}/` });

  // Maillage interne : jusqu'à 3 autres articles du même thème.
  const related = category
    ? getPostsByCategory(category.slug).filter((p) => p.slug !== post.slug).slice(0, 3)
    : [];

  // Colonne de droite : les 6 articles disponibles les plus récents
  // (getAllPosts est déjà trié du plus récent au plus ancien et filtré
  // sur la date de publication), sans l'article en cours de lecture.
  const recents = getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 6);

  return (
    <div className="page">
      <Breadcrumbs items={crumbs} />
      <div className="post-layout">
      <div className="post-main">
      <article className="post-content">
        <JsonLd data={blogPostingSchema(post)} />
        {extraireFaq(post.contentHtml).length > 0 ? (
          <JsonLd data={faqSchema(extraireFaq(post.contentHtml))} />
        ) : null}
        {category ? (
          <a className="tag" href={categoryUrl(category)}>
            {category.title}
          </a>
        ) : null}
        <h1>{post.title}</h1>
        <p className="post-meta">
          Par <a href={authorUrl(author)}>{author.name}</a>, {author.role.toLowerCase()}
          <span aria-hidden="true"> · </span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          {post.updated && post.updated !== post.date ? (
            <>
              <span aria-hidden="true"> · </span>
              mis à jour le <time dateTime={post.updated}>{formatDate(post.updated)}</time>
            </>
          ) : null}
        </p>
        <ArticleLanguages current="fr" versions={versionsOf(post.slug)} />
        {/* eslint-disable-next-line @next/next/no-img-element -- export
            statique (images.unoptimized dans next.config.ts), un <img>
            simple évite le poids du loader next/image pour rien ici. */}
        <img
          className="post-hero-image"
          src={cover.src}
          alt={cover.alt}
          width={1200}
          height={630}
          fetchPriority="high"
        />
        {/* Contenu Markdown pré-rendu au build (lib/posts.ts) — confiance
            totale dans la source (fichiers du repo), donc pas de risque XSS
            à sanitiser ici comme on le ferait pour du contenu externe/WP. */}
        <div dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
      </article>

      {QUIZ_PAR_ARTICLE[post.slug] ? (
        <div className="post-quiz">
          <QuizArticle questions={QUIZ_PAR_ARTICLE[post.slug]} />
        </div>
      ) : null}

      {post.sources && post.sources.length > 0 ? (
        <aside className="post-sources" aria-label="Sources">
          <h2>Sources</h2>
          <ul>
            {post.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.titre}
                </a>
              </li>
            ))}
          </ul>
          {post.sourcesConsultees ? (
            <p>Consultées le {formatDate(post.sourcesConsultees)}.</p>
          ) : null}
        </aside>
      ) : null}

      <AuthorBox author={author} />

      {related.length > 0 ? (
        <section className="related">
          <h2>À lire aussi</h2>
          <div className="article-grid">
            {related.map((p) => (
              <ArticleCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      ) : null}
      </div>

      <aside className="post-sidebar" aria-labelledby="articles-recents">
        <h2 id="articles-recents">Articles récents</h2>
        <ol className="recent-list">
          {recents.map((p) => {
            const cover = resolveCoverImage(p);
            const cat = resolveCategory(p.category);
            return (
              <li key={p.slug} className="recent-item">
                <a className="recent-item__thumb" href={`/${p.slug}/`} tabIndex={-1} aria-hidden="true">
                  {/* eslint-disable-next-line @next/next/no-img-element -- export statique, voir plus haut */}
                  <img src={cover.src} alt="" width={160} height={90} loading="lazy" />
                </a>
                <div className="recent-item__corps">
                  {cat ? (
                    <a className="recent-item__tag" href={categoryUrl(cat)}>
                      {cat.short}
                    </a>
                  ) : null}
                  <a className="recent-item__titre" href={`/${p.slug}/`}>
                    {p.title}
                  </a>
                  <time dateTime={p.date}>{formatDate(p.date)}</time>
                </div>
              </li>
            );
          })}
        </ol>
      </aside>
      </div>
    </div>
  );
}
