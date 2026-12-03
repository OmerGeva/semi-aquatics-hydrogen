// Sale announcement bar (Black Friday 2026, then Cyber Week to Sun 6 Dec). To remove after the sale: delete this
// folder, its <SaleBanner /> line in layout.component.tsx and the
// "Sale banner" block in tailwind.css.
const SEGMENTS = [
  'Cyber Week',
  '30% off Drop 1 and Main Line',
  'Ends Sunday 11:59 pm ET',
];

export const SALE_BANNER_TEXT = `${SEGMENTS.join('. ')}.`;

const styles = {
  saleBanner: 'saleBanner',
  saleBannerTrack: 'saleBannerTrack',
  saleBannerGroup: 'saleBannerGroup',
  saleBannerItem: 'saleBannerItem',
  saleBannerSpacer: 'saleBannerSpacer',
} as const;

// The line is rendered twice so it can loop as a ticker on narrow screens;
// the second copy is hidden on wide screens and from screen readers.
const Group: React.FC<{ duplicate?: boolean }> = ({ duplicate = false }) => (
  <span className={styles.saleBannerGroup} aria-hidden={duplicate || undefined}>
    {SEGMENTS.map((segment) => (
      <span key={segment} className={styles.saleBannerItem}>
        {segment}
      </span>
    ))}
  </span>
);

const SaleBanner: React.FC = () => (
  <>
    <div className={styles.saleBanner} role="note" aria-label={SALE_BANNER_TEXT}>
      <div className={styles.saleBannerTrack}>
        <Group />
        <Group duplicate />
      </div>
    </div>
    <div className={styles.saleBannerSpacer} aria-hidden="true" />
  </>
);

export default SaleBanner;
