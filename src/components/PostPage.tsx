import type { ReactNode } from 'react';
import { ArticleLayout, Article, ArticleHeader, Breadcrumbs, Prose, TableOfContents, Figure, type Section, type TocItem, type Crumb } from 'chojnicki-design-system';

export interface PostPageProps {
  section: Section;
  /** Section name in the page's language. */
  sectionLabel: string;
  /** Trail above the title; the section name is added as its last step. */
  crumbs: Crumb[];
  crumbsLabel: string;
  title: string;
  lede: string;
  author?: string;
  /** ISO date, YYYY-MM-DD. Omit for undated pages (apps), which pass `meta`. */
  date?: string;
  dateLabel?: string;
  readingTime?: string;
  /** Replaces the author/date/reading-time line (apps: the host name). */
  meta?: ReactNode;
  /** Buttons under the lede (apps: the one primary button). */
  actions?: ReactNode;
  tocTitle: string;
  toc: TocItem[];
  /** Named slot "cover": an optimised <Picture>. */
  cover?: ReactNode;
  /** Named slot "after": what follows the text inside the article (apps: closing link, pager, switcher). */
  after?: ReactNode;
  /** The rendered Markdown. */
  children: ReactNode;
}

/** The article page, composed from the brand components. Rendered at build time only. */
export function PostPage({ section, sectionLabel, crumbs, crumbsLabel, title, lede, author, date, dateLabel, readingTime, meta, actions, tocTitle, toc, cover, after, children }: PostPageProps) {
  return (
    <ArticleLayout section={section} toc={toc.length > 1 ? <TableOfContents items={toc} title={tocTitle} /> : undefined}>
      <Article>
        <ArticleHeader
          section={section}
          breadcrumbs={<Breadcrumbs label={crumbsLabel} items={[...crumbs, { label: sectionLabel }]} />}
          title={title}
          lede={lede}
          {...(author !== undefined && { author })}
          {...(date !== undefined && { date })}
          {...(dateLabel !== undefined && { dateLabel })}
          {...(readingTime !== undefined && { readingTime })}
          {...(meta !== undefined && { meta })}
          {...(actions !== undefined && { actions })}
        />
        {cover && <Figure>{cover}</Figure>}
        <Prose>{children}</Prose>
        {after}
      </Article>
    </ArticleLayout>
  );
}
