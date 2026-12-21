import { cx } from '../../lib/cx.js';
import type { BaseProps } from '../../lib/types.js';

export interface CompareRow {
  /** Who is compared, for example a model name. */
  name: string;
  /** The value as shown, already formatted for the page's language. */
  value: string;
  /** The same value as a number; sets the bar's length. */
  amount: number;
}

export interface CompareChart {
  /** What is measured, with the unit or the scale. */
  title: string;
  /** One row per compared thing. The first row takes the accent colour, the others are neutral. */
  rows: ReadonlyArray<CompareRow>;
  /** Value of a full bar. Defaults to the largest amount. Bars always start at zero. */
  max?: number;
}

export interface CompareBarsProps extends BaseProps {
  charts: ReadonlyArray<CompareChart>;
}

/**
 * Small horizontal bar charts, side by side where there is room. Names and values are text; the bars are decorative,
 * so nothing depends on colour or length alone.
 */
export function CompareBars({ charts, className, style }: CompareBarsProps) {
  return (
    <div className={cx('sg-compare', className)} style={style}>
      {charts.map(({ title, rows, max }) => {
        const full = max ?? Math.max(...rows.map((r) => r.amount));
        return (
          <figure key={title}>
            <figcaption>{title}</figcaption>
            <dl>
              {rows.map((r) => (
                <div key={r.name}>
                  <dt>{r.name}</dt>
                  <dd>
                    {r.value}
                    <span className="sg-compare-track" aria-hidden="true">
                      <span style={{ width: `${full > 0 ? Math.round((Math.min(r.amount, full) / full) * 1000) / 10 : 0}%` }} />
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </figure>
        );
      })}
    </div>
  );
}
