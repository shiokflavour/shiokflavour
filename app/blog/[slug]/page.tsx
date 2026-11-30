import Image from "next/image";
import Link from "next/link";
import { TourCard } from "@/app/components/tour-card";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ChopstickDivider from "@/app/components/chopstick-divider";
import { BLOG_POSTS } from "@/app/lib/blog-posts";
import { AiBadge } from "@/app/components/ai-badge";
import { isAiImage } from "@/app/lib/ai-images";
import { headingId } from "@/app/lib/area-guide-types";
import { ArticleWidget, OrderTiles } from "@/app/blog/widgets";

type Props = { params: Promise<{ slug: string }> };

/** Inline markdown: **bold** and [text](/url). */
function renderInline(text: string) {
  return text
    .split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g)
    .filter((part) => part !== "")
    .map((part, j) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={j} className="font-semibold text-white">
            {part.slice(2, -2)}
          </strong>
        );
      }
      const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
      if (link) {
        const cls =
          "font-semibold text-sf-primary underline decoration-sf-primary/40 underline-offset-4 hover:decoration-sf-primary";
        return /^https?:\/\//i.test(link[2]) ? (
          <a
            key={j}
            href={link[2]}
            target="_blank"
            rel={
              /(getyourguide|klook|viator|tiqets|tp\.media|tp\.st|travelpayouts)\./i.test(link[2])
                ? "sponsored nofollow noopener noreferrer"
                : "noopener noreferrer"
            }
            className={cls}
          >
            {link[1]}
          </a>
        ) : (
          <Link key={j} href={link[2]} className={cls}>
            {link[1]}
          </Link>
        );
      }
      return part;
    });
}

function getPost(slug: string) {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Article not found | ShiokFlavour" };
  return {
    title: post.seoTitle ?? `${post.title} | ShiokFlavour`,
    description: post.seoDescription ?? post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { images: [post.heroImage] },
  };
}

function renderArticleBody(markdown: string) {
  const blocks = markdown.split(/\n\n+/).filter((b) => b.trim());
  return blocks.map((block, i) => {
    const t = block.trim();
    if (t.startsWith("### ")) {
      return (
        <h3
          key={i}
          id={headingId(t.replace(/^### /, ""))}
          className="mt-10 mb-4 scroll-mt-32 text-xl font-bold text-white sm:text-2xl"
        >
          {t.replace(/^### /, "")}
        </h3>
      );
    }
    if (t.startsWith("## ")) {
      const title = t.replace(/^## /, "");
      const isNumbered = title.startsWith("#");
      return (
        <div
          key={i}
          className={`mt-16 mb-6 first:mt-0 ${isNumbered ? "scroll-mt-24" : ""}`}
        >
          <div className="mb-1 flex items-center gap-3">
            <div className="h-px flex-1 bg-sf-primary/30" />
          </div>
          <h2
            id={headingId(title)}
            className="scroll-mt-32 border-b border-white/10 pb-3 text-3xl font-bold text-white sm:text-4xl"
          >
            {title}
          </h2>
        </div>
      );
    }
    if (t.startsWith("![")) {
      const match = t.match(/!\[(.*?)\]\((\S+?)(?:\s+"(.*?)")?\)/);
      if (match) {
        const imgAlt = match[1];
        const imgSrc = match[2];
        const caption = match[3];
        const imageToSlug: Record<string, string> = {
          "/images/food/chicken-rice.png": "hainanese-chicken-rice",
          "/images/food/char-kway-teow.png": "char-kway-teow",
          "/images/food/laksa.jpg": "laksa",
          "/images/food/roti-prata.jpg": "roti-prata",
          "/images/food/bak-kut-teh.jpg": "bak-kut-teh",
          "/images/food/satay.jpg": "satay",
          "/images/food/chilli-crab.jpg": "chilli-crab",
          "/images/food/hokkien-mee.jpg": "hokkien-mee",
          "/images/food/ice-kachang.jpg": "ice-kachang",
          "/images/food/kaya-toast.jpg": "kaya-toast",
        };
        const heritageSlug = imageToSlug[imgSrc];
        return (
          <figure key={i} className="my-8">
          <div className="rounded-2xl overflow-hidden relative group cursor-pointer">
            {heritageSlug ? (
              <Link href={`/food-heritage/${heritageSlug}`}>
                <img
                  src={imgSrc}
                  alt={imgAlt}
                  className="w-full h-64 sm:h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-300 group-hover:bg-black/50">
                  <div className="flex flex-col items-center gap-2 opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <div className="rounded-full bg-sf-primary px-5 py-2.5 text-sm font-bold text-white">
                      Explore this dish →
                    </div>
                    <p className="text-xs text-white/80">
                      Read the full heritage story
                    </p>
                  </div>
                </div>
              </Link>
            ) : (
              <img
                src={imgSrc}
                alt={imgAlt}
                loading="lazy"
                className={
                  caption
                    ? "w-full h-auto"
                    : "w-full h-64 sm:h-80 object-cover"
                }
              />
            )}
          </div>
          {caption && (
            <figcaption className="mt-2 text-center text-xs text-sf-muted">
              {caption}
            </figcaption>
          )}
          </figure>
        );
      }
    }
    const widgetMatch = t.match(/^\[WIDGET:\s*([a-z0-9-]+)\s*\]$/);
    if (widgetMatch) {
      return <ArticleWidget key={i} id={widgetMatch[1]} />;
    }
    const orderMatch = t.match(/^\[ORDER:\s*([a-z0-9-]+)\s*\]$/);
    if (orderMatch) {
      return <OrderTiles key={i} slug={orderMatch[1]} />;
    }
    const noteMatch = t.match(/^\[NOTE:\s*([^|\]]+?)\s*\|\s*([\s\S]+?)\s*\]$/);
    if (noteMatch) {
      return (
        <aside key={i} className="my-8 rounded-2xl bg-white/[0.03] px-6 py-5 ring-1 ring-white/10">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-sf-primary" aria-hidden />
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sf-primary">{noteMatch[1]}</p>
          </div>
          <p className="mt-3 text-base leading-relaxed text-sf-cream/90 sm:text-lg">
            {renderInline(noteMatch[2].replace(/\n/g, " "))}
          </p>
        </aside>
      );
    }
    const tourMatch = t.match(/^\[TOUR:\s*([a-z0-9-]+)\s*(?:\|\s*(.+?))?\s*\]$/);
    if (tourMatch) {
      return <TourCard key={i} id={tourMatch[1]} lead={tourMatch[2]} />;
    }
    if (t.startsWith("---")) {
      return <div key={i} className="my-8 border-t border-white/10" />;
    }
    if (t.startsWith("> ")) {
      return (
        <div
          key={i}
          className="my-6 rounded-xl border-l-4 border-sf-primary bg-[#1a1a1a] px-6 py-4"
        >
          <p className="text-sm font-medium text-sf-muted">
            {renderInline(t.replace(/^> /, "").replace(/\n/g, " "))}
          </p>
        </div>
      );
    }
    if (t.startsWith("**Where to find it:**")) {
      return (
        <div
          key={i}
          className="my-4 rounded-xl border border-sf-primary/20 bg-sf-primary/10 px-5 py-4"
        >
          <p className="text-sm font-semibold text-sf-primary">
            📍 {t.replace("**Where to find it:**", "Where to find it:")}
          </p>
        </div>
      );
    }
    if (t.startsWith('**"') && t.endsWith("**")) {
      return (
        <p
          key={i}
          className="my-6 text-xl font-bold italic leading-snug text-sf-primary sm:text-2xl"
        >
          {t.replace(/\*\*/g, "")}
        </p>
      );
    }
    if (t.startsWith("🥤")) {
      return (
        <div
          key={i}
          className="my-4 flex items-start gap-3 rounded-xl bg-white/5 px-5 py-4"
        >
          <span className="flex-shrink-0 text-xl">🥤</span>
          <p className="text-sm leading-relaxed text-white/80">
            {t
              .replace(/^🥤\s*/, "")
              .split("**")
              .map((part, j) =>
                j % 2 === 1 ? (
                  <strong key={j} className="text-white">
                    {part}
                  </strong>
                ) : (
                  part
                ),
              )}
          </p>
        </div>
      );
    }
    const buttonMatch = t.match(/^\[BUTTON:\s*(.+)\s*→\s*(.+?)\]$/);
    if (buttonMatch) {
      const label = buttonMatch[1].trim();
      const url = buttonMatch[2].trim();
      const isExternal = /^https?:\/\//i.test(url);
      const buttonClass =
        "inline-flex items-center justify-center rounded-xl bg-sf-primary px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-sf-primary/90 sm:text-base";
      return (
        <div key={i} className="my-10 flex justify-center">
          {isExternal ? (
            <a
              href={url}
              target="_blank"
              rel={
                /(getyourguide|klook|viator|tiqets|tp\.media|tp\.st|travelpayouts)\./i.test(url)
                  ? "sponsored nofollow noopener noreferrer"
                  : "noopener noreferrer"
              }
              className={buttonClass}
            >
              {label}
            </a>
          ) : (
            <Link href={url} className={buttonClass}>
              {label}
            </Link>
          )}
        </div>
      );
    }
    const lines = t.split("\n").filter((l) => l.trim());
    if (
      lines.length > 0 &&
      lines.every((l) => l.trim().startsWith("- "))
    ) {
      return (
        <ul
          key={i}
          className="my-4 list-disc space-y-2 pl-6 text-sf-muted marker:text-sf-primary"
        >
          {lines.map((l, j) => (
            <li key={j}>
              {renderInline(l.replace(/^-\s+/, "").trim())}
            </li>
          ))}
        </ul>
      );
    }
    if (lines.length > 0 && lines.every((l) => /^\d+\.\s/.test(l.trim()))) {
      return (
        <ol
          key={i}
          className="my-4 list-decimal space-y-2 pl-6 text-sf-muted marker:text-sf-primary"
        >
          {lines.map((l, j) => (
            <li key={j}>{renderInline(l.trim().replace(/^\d+\.\s+/, ""))}</li>
          ))}
        </ol>
      );
    }
    if (lines.length > 1 && lines.every((l) => l.trim().startsWith("**"))) {
      return (
        <div key={i} className="mb-6 space-y-1 text-base leading-relaxed text-sf-muted sm:text-lg">
          {lines.map((l, j) => (
            <p key={j}>{renderInline(l.trim())}</p>
          ))}
        </div>
      );
    }
    return (
      <p
        key={i}
        className="mb-6 text-base leading-relaxed text-sf-muted sm:text-lg"
      >
        {renderInline(t.replace(/\n/g, " "))}
      </p>
    );
  });
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  // Related reads: neighbouring servings in the series + the first-timer's
  // guide, otherwise the newest posts.
  const published = BLOG_POSTS.filter((p) => p.slug !== post.slug && !p.comingSoon);
  const bySeries = (n: number) => published.find((p) => p.series?.number === n);
  const newestFirst = [...published].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );
  const candidates = post.series
    ? [
        bySeries(post.series.number + 1),
        bySeries(post.series.number - 1),
        published.find((p) => p.slug === "singapore-hawker-food-guide-first-timers"),
        ...newestFirst,
      ]
    : newestFirst;
  const related = candidates
    .filter((p): p is (typeof BLOG_POSTS)[number] => Boolean(p))
    .filter((p, idx, arr) => arr.findIndex((q) => q.slug === p.slug) === idx)
    .slice(0, 3);
  const paragraphs = renderArticleBody(post.content);
  const url = `https://www.shiokflavour.com/blog/${post.slug}`;
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seoDescription ?? post.excerpt,
    image: post.heroImage.startsWith("http") ? post.heroImage : `https://www.shiokflavour.com${post.heroImage}`,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    inLanguage: "en-SG",
    author: { "@type": "Organization", name: "ShiokFlavour Team", url: "https://www.shiokflavour.com/about#team" },
    publisher: { "@id": "https://www.shiokflavour.com/#org" },
    mainEntityOfPage: url,
    url,
    ...(post.series ? { isPartOf: { "@type": "CreativeWorkSeries", name: post.series.name } } : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />

      <section className="pb-0 pt-16">
        <div className="mx-auto mb-10 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center gap-3">
            <Link
              href="/blog"
              className="text-sm text-sf-muted transition-colors hover:text-white"
            >
              ← The Flavour Files
            </Link>
            <span className="text-white/20">·</span>
            <span className="text-sm font-semibold text-sf-primary">
              {post.category}
            </span>
          </div>
          <h1 className="mb-6 text-4xl font-bold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
            {post.title}
          </h1>
          <p className="mb-8 text-lg leading-relaxed text-sf-muted sm:text-xl">
            {post.subtitle}
          </p>
          <div className="mb-10 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-sf-muted">
            <span>
              By{" "}
              <Link href="/about#team" className="font-semibold text-sf-cream hover:text-sf-primary">
                ShiokFlavour Team
              </Link>
            </span>
            <span>·</span>
            <span>{post.readTime}</span>
            <span>·</span>
            <span>
              {new Date(post.publishedAt).toLocaleDateString("en-SG", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
            {post.updatedAt && post.updatedAt !== post.publishedAt ? (
              <>
                <span>·</span>
                <span className="text-sf-cream/80">
                  Checked and updated{" "}
                  {new Date(post.updatedAt).toLocaleDateString("en-SG", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </>
            ) : null}
          </div>
        </div>

        <div className="relative mb-16 h-64 w-full sm:h-96 lg:h-[500px]">
          <Image
            src={post.heroImage}
            alt={post.title}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent" />
          <AiBadge src={post.heroImage} className="bottom-3 right-4" />
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-12 lg:flex-row">
          <article className="prose-article min-w-0 max-w-3xl flex-1 text-base sm:text-lg">
            {paragraphs}
            {post.content.includes("Illustration created with AI") || isAiImage(post.heroImage) ? (
              <div className="mt-12 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm leading-relaxed text-sf-muted">
                <span className="font-semibold text-sf-cream">About the photos: </span>
                images in this article are AI-generated illustrations, curated
                and checked for accuracy against how the dish is really served
                in Singapore. Stall picks and prices are researched and checked
                by hand.{" "}
                <Link
                  href="/about#our-photos"
                  className="font-semibold text-sf-primary underline decoration-sf-primary/40 underline-offset-4 hover:decoration-sf-primary"
                >
                  Why we use them
                </Link>
              </div>
            ) : null}
          </article>

          <aside className="w-full flex-shrink-0 lg:w-80">
            <div className="flex flex-col gap-6 lg:sticky lg:top-8">
              <div className="rounded-2xl bg-[#1a1a1a] p-6">
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-sf-primary">
                  Go Deeper
                </p>
                <p className="mb-4 text-sm leading-relaxed text-white/60">
                  Read the full heritage story behind each dish.
                </p>
                <div
                  className="flex max-h-80 flex-col gap-2 overflow-y-auto pr-1"
                  style={{
                    scrollbarWidth: "thin",
                    scrollbarColor: "#f97316 #1a1a1a",
                  }}
                >
                  {[
                    {
                      name: "Hainanese Chicken Rice",
                      slug: "hainanese-chicken-rice",
                      img: "/images/food/chicken-rice.png",
                    },
                    {
                      name: "Char Kway Teow",
                      slug: "char-kway-teow",
                      img: "/images/food/char-kway-teow.png",
                    },
                    {
                      name: "Laksa",
                      slug: "laksa",
                      img: "/images/food/laksa.jpg",
                    },
                    {
                      name: "Roti Prata",
                      slug: "roti-prata",
                      img: "/images/food/roti-prata.jpg",
                    },
                    {
                      name: "Satay",
                      slug: "satay",
                      img: "/images/food/satay.jpg",
                    },
                    {
                      name: "Bak Kut Teh",
                      slug: "bak-kut-teh",
                      img: "/images/food/bak-kut-teh.jpg",
                    },
                    {
                      name: "Chilli Crab",
                      slug: "chilli-crab",
                      img: "/images/food/chilli-crab.jpg",
                    },
                    {
                      name: "Hokkien Mee",
                      slug: "hokkien-mee",
                      img: "/images/food/hokkien-mee.jpg",
                    },
                    {
                      name: "Ice Kachang",
                      slug: "ice-kachang",
                      img: "/images/food/ice-kachang.jpg",
                    },
                    {
                      name: "Kaya Toast",
                      slug: "kaya-toast",
                      img: "/images/food/kaya-toast.jpg",
                    },
                  ].map((dish) => (
                    <Link
                      key={dish.slug}
                      href={`/food-heritage/${dish.slug}`}
                      className="group flex items-center gap-3 rounded-xl p-2 transition-all hover:bg-white/5"
                    >
                      <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg">
                        <Image
                          src={dish.img}
                          alt={dish.name}
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-white transition-colors group-hover:text-sf-primary">
                          {dish.name}
                        </p>
                        <p className="text-xs text-white/40">Heritage story →</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-[#1a1a1a] p-6">
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-sf-primary">
                  Find These Dishes
                </p>
                <div className="flex flex-col gap-3">
                  {[
                    {
                      name: "Maxwell Food Centre",
                      region: "Chinatown",
                      slug: "maxwell-food-centre",
                      img: "/images/hawkers/maxwell.jpg",
                    },
                    {
                      name: "Old Airport Road",
                      region: "East",
                      slug: "old-airport-road-food-centre",
                      img: "/images/hawkers/old-airport-road.jpg",
                    },
                    {
                      name: "Lau Pa Sat",
                      region: "CBD",
                      slug: "lau-pa-sat",
                      img: "/images/hawkers/lau-pa-sat.jpg",
                    },
                  ].map((hc) => (
                    <Link
                      key={hc.slug}
                      href={`/hawker/${hc.slug}`}
                      className="group flex items-center gap-3 rounded-xl p-2 transition-all hover:bg-white/5"
                    >
                      <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-xl">
                        <Image
                          src={hc.img}
                          alt={hc.name}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                          sizes="56px"
                        />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white transition-colors group-hover:text-sf-primary">
                          {hc.name}
                        </p>
                        <p className="text-xs text-white/40">{hc.region}</p>
                      </div>
                    </Link>
                  ))}
                  <Link
                    href="/hawker-centres"
                    className="mt-1 text-xs font-semibold text-sf-primary hover:underline"
                  >
                    View all hawker centres →
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl bg-[#1a1a1a] p-6">
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-sf-primary">
                  Latest From The Files
                </p>
                <div className="flex flex-col gap-4">
                  {related.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/blog/${p.slug}`}
                      className="group flex items-start gap-3 rounded-xl p-2 transition-all hover:bg-white/5"
                    >
                      <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-xl">
                        <Image
                          src={p.heroImage}
                          alt={p.title}
                          fill
                          className="object-cover transition-transform group-hover:scale-105"
                          sizes="56px"
                        />
                      </div>
                      <div>
                        <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-sf-primary">
                          {p.category}
                        </p>
                        <p className="line-clamp-2 text-sm font-semibold leading-snug text-white transition-colors group-hover:text-sf-primary">
                          {p.title}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-[#1a1a1a] p-6">
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-sf-primary">
                  Search Heritage Dishes
                </p>
                <p className="mb-3 text-sm leading-relaxed text-white/60">
                  Find the story behind any Singapore dish.
                </p>
                <Link
                  href="/food-heritage"
                  className="block w-full rounded-xl bg-sf-primary py-3 text-center text-sm font-semibold text-white transition-all hover:bg-sf-primary/90"
                >
                  Explore Food Heritage →
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <ChopstickDivider />

      <section className="mx-auto max-w-7xl px-4 pb-32 sm:px-6 lg:px-8">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-sf-primary">
          Keep Reading
        </p>
        <h2 className="mb-8 text-2xl font-bold text-white">
          More From The Flavour Files
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {related.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="group overflow-hidden rounded-2xl bg-[#1a1a1a] transition-all hover:ring-1 hover:ring-sf-primary/30"
            >
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={p.heroImage}
                  alt={p.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
              <div className="p-5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-sf-primary">
                  {p.category}
                </p>
                <h3 className="text-base font-bold leading-snug text-white transition-colors group-hover:text-sf-primary">
                  {p.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

    </>
  );
}
