import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import type { Article } from "@/types/article";
import { formatDate } from "@/lib/utils";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-card-hover">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="rounded-md border border-primary/25 bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-primary">
            {article.category}
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
            <Clock className="h-3 w-3" aria-hidden="true" />
            {article.readingTimeMin} min
          </span>
        </div>

        <h3 className="mt-3.5 font-display text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
          <Link href={`/blog/${article.slug}`}>{article.title}</Link>
        </h3>

        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {article.excerpt}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-border/60 pt-3 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
          <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
        </span>
        <Link
          href={`/blog/${article.slug}`}
          className="inline-flex items-center gap-1 font-semibold text-primary underline-offset-4 hover:underline"
        >
          Read guide <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
