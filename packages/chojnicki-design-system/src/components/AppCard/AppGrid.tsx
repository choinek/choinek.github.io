import { cx } from '../../lib/cx.js';
import type { BaseProps } from '../../lib/types.js';
import { AppCard, type AppCardProps } from './AppCard.js';

export interface AppGridProps extends BaseProps {
  /** In display order. The first is shown as the lead card unless `lead` is false. */
  apps: ReadonlyArray<AppCardProps>;
  /** Show the first app as a wide lead card. Default true. */
  lead?: boolean;
}

/** The showcase: a lead app across the full width, the rest in equal-height columns (one column on a phone). */
export function AppGrid({ apps, lead = true, className, style }: AppGridProps) {
  return (
    <ul className={cx('sg-app-grid', className)} style={style} role="list">
      {apps.map((app, i) => (
        <li key={app.href} className={lead && i === 0 ? 'sg-app-grid-lead' : undefined}>
          <AppCard {...app} lead={lead && i === 0} />
        </li>
      ))}
    </ul>
  );
}
