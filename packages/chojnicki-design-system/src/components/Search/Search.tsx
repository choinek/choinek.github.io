import { cx } from '../../lib/cx.js';
import type { BaseProps } from '../../lib/types.js';
import { Icon } from '../Icon/index.js';

/** Texts the search behaviour writes at runtime. `{count}`, `{query}`, `{title}` and `{suggestions}` are replaced. */
export interface SearchStrings {
  /** One result. Default "1 result". */
  resultOne?: string;
  /** Several results. Default "{count} results". */
  resultMany?: string;
  /** Status line when nothing matches. Default "No results". */
  none?: string;
  /** Text of the empty option. Default "No posts match “{query}”.{suggestions}" */
  noMatch?: string;
  /** Appended to the empty option when suggestions exist. Default " Try {suggestions}." */
  suggest?: string;
  /** Status line when a result is opened. Default "Opening {title}". */
  opening?: string;
}

export interface SearchProps extends BaseProps {
  /** Id of the input. List, hint and status ids derive from it (`${id}-list`, `${id}-hint`, `${id}-status`). */
  id: string;
  /** Visually hidden label. Default "Search the blog". */
  label?: string;
  placeholder?: string;
  /** Visually hidden instructions linked with aria-describedby. */
  hint?: string;
  /** Accessible name of the results list. Default "Search results". */
  resultsLabel?: string;
  /** Fallback page the form submits to without JavaScript (a `/search/` page). Default "/search/". */
  action?: string;
  /** Query parameter name. Default "q". */
  name?: string;
  /** Searches that work, offered when nothing matches (for example ["RAG", "mixing"]). */
  suggestions?: ReadonlyArray<string>;
  /** Where the Pagefind module lives. Default "/pagefind/pagefind.js". */
  pagefindSrc?: string;
  /** Runtime texts, for translation. */
  strings?: SearchStrings;
}

/**
 * Pagefind combobox search. Without JavaScript it is a plain GET form that opens the fallback search page.
 * behaviors/search loads Pagefind on first focus and fills the listbox.
 */
export function Search({
  id,
  label = 'Search the blog',
  placeholder,
  hint = 'Type to see results. Use the up and down arrow keys to move through them and Enter to open one.',
  resultsLabel = 'Search results',
  action = '/search/',
  name = 'q',
  suggestions,
  pagefindSrc,
  strings,
  className,
  style,
}: SearchProps) {
  return (
    <form
      className={cx('sg-search', className)}
      role="search"
      action={action}
      method="get"
      style={style}
      data-sg-search
      data-pagefind-src={pagefindSrc}
      data-suggestions={suggestions && suggestions.length ? JSON.stringify(suggestions) : undefined}
      data-strings={strings ? JSON.stringify(strings) : undefined}
    >
      <label className="sg-visually-hidden" htmlFor={id}>
        {label}
      </label>
      <div className="sg-search-box">
        <Icon name="search" />
        <input
          className="sg-input"
          id={id}
          name={name}
          type="search"
          placeholder={placeholder}
          autoComplete="off"
          role="combobox"
          aria-expanded="false"
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          aria-describedby={`${id}-hint`}
        />
        <kbd aria-hidden="true">/</kbd>
      </div>
      <p id={`${id}-hint`} className="sg-visually-hidden">
        {hint}
      </p>
      <ul className="sg-results" id={`${id}-list`} role="listbox" aria-label={resultsLabel} hidden />
      <p id={`${id}-status`} role="status" className="sg-visually-hidden" />
    </form>
  );
}
