import { Review } from '../../../../../shared/components/Review';
import { useAppSelector } from '../../../../../store/hooks';

export const MyReviews = () => {
  const { users, activeUserId } = useAppSelector(state => state.users);

  const activeUser = users.find(u => u.id === activeUserId);

  return (
    <>
      {activeUser?.reviews.ownReview.map(review => (
        <Review key={review.id} review={review} />
      ))}
    </>
  );
};
