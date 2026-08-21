import ReviewsDashboardPage from '@/components/ReviewsDashboardPage';

export const metadata = { title: 'Glassdoor Reviews — ScoreClick' };

export default function GlassdoorReviewsPage() {
  return (
    <ReviewsDashboardPage
      source="Glassdoor"
      title="Glassdoor Reviews"
      accent="#0CAA8F"
      emptyMessage="No Glassdoor reviews have been imported yet."
      badge={
        <span className="rounded-full bg-glassdoor-bg px-2.5 py-1 text-xs font-semibold text-glassdoor-dark">
          🏢 Glassdoor
        </span>
      }
    />
  );
}
