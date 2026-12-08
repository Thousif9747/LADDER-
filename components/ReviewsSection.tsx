import { ArrowRight } from "lucide-react";
import { business } from "@/config/business";
import { reviews } from "@/data/reviews";
import { Intro } from "./UI";

export function ReviewsSection() {
  const hasReviews = reviews.length > 0;
  const hasLinks = Boolean(business.reviews || business.leaveReview);
  if (!hasReviews && !hasLinks) return null;

  return <section className="section band"><div className="wrap">
    <Intro label="CUSTOMER REVIEWS" title="Genuine feedback from DB Ladders customers">
      Reviews are shown here only when authorised testimonials are available.
    </Intro>
    {hasReviews
      ? <div className="grid three review-grid">{reviews.map(review => <article className="plain-card" key={`${review.name}-${review.text}`}>
          <p>“{review.text}”</p><strong>{review.name}</strong>
          {review.source && <small>Published on {review.source}</small>}
        </article>)}</div>
      : <p>Verified customer reviews will be displayed here once genuine, authorised feedback is available.</p>}
    <div className="actions review-links">
      {business.reviews && <a className="button secondary" href={business.reviews} target="_blank" rel="noopener noreferrer" data-event="review_click">View Google Reviews <ArrowRight size={16} /></a>}
      {business.leaveReview && <a className="text-link" href={business.leaveReview} target="_blank" rel="noopener noreferrer" data-event="review_click">Leave a Google Review</a>}
      <a className="text-link" href={business.profile} target="_blank" rel="noopener noreferrer" data-event="google_profile_click">DB Ladders Google Business Profile</a>
    </div>
  </div></section>;
}
