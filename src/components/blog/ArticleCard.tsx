import Link from "next/link";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import type { Article } from "@/types/article";
import { formatDate } from "@/lib/utils";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="group flex flex-col justify-between rounded-xl border border-border bg-card p-5 shadow-card transition-all hover:border-primary/40 hover:shadow-card-hover">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="rounded-full bg-accent px-2.5 py-0.5 font-medium text-accent-foreground">
            {article.category}
          </span>
          <span className="inline-flex items-center gap-1 text-muted-foreground">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {article.readingTimeMin} min read
          </span>
        </div>

        <h3 className="mt-3 text-lg font-semibold leading-snug text-foreground group-hover:text-primary transition-colors">
          <Link href={`/blog/${article.slug}`}>{article.title}</Link>
        </h3>

        <p className="mt-2 text-sm text-muted-foreground line-clamp-3 leading-relaxed">
          {article.excerpt}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-border/60 pt-3 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
          <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
        </span>
        <Link
          href={`/blog/${article.slug}`}
          className="inline-flex items-center gap-1 font-medium text-primary hover:underline underline-offset-4"
        >
          Read guide <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
