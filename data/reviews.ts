export type Review = {
  name: string;
  text: string;
  source?: string;
};

// Publish only genuine, authorised testimonials here. This list stays empty until
// verified review text and permission have been supplied by the business owner.
export const reviews: Review[] = [];
