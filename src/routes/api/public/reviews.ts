import { createFileRoute } from "@tanstack/react-router";

import { apiGet, apiHandlers } from "@/lib/api-route";
import { ReviewList } from "@/lib/api-schemas/booking";
import { allReviews, EXTRA_RATINGS_NOTE, GOOGLE_REVIEWS_URL, REVIEW_COUNT, REVIEW_RATING } from "@/lib/reviews";

export const Route = createFileRoute("/api/public/reviews")({
  server: {
    handlers: apiHandlers(
      apiGet({
        name: "listReviews",
        summary: "The Google reviews shown on the website, newest first, word for word.",
        public: true,
        output: ReviewList,
        handler: () => ({
          rating: REVIEW_RATING,
          count: REVIEW_COUNT,
          googleUrl: GOOGLE_REVIEWS_URL,
          note: EXTRA_RATINGS_NOTE,
          reviews: allReviews.map((r, i) => ({ id: `review-${i}`, name: r.name, event: r.event, paragraphs: r.paragraphs })),
        }),
      }),
    ),
  },
});
