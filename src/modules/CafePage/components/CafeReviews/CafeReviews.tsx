import React, { FormEvent, useState } from 'react';

import Rating from '@mui/material/Rating';
import StarIcon from '@mui/icons-material/Star';

import styles from './CafeReviews.module.scss';

import { Review } from '../../../../shared/components/Review';

//eslint-disable-next-line
import PersonImage from '../../../../assets/images/cafe-images/cafe-reviews-image/Picture.png';
//eslint-disable-next-line
import { Reviews } from '../../../../shared/types/serviceTypes/example-cafe-details.type';
import { useAppDispatch, useAppSelector } from '../../../../store/hooks';
import { addNewComment } from '../../../../store/cafeDetailsSlice';
import { addOwnReview } from '../../../../store/UsersSlice';

type Props = {
  reviews: Reviews[];
  cafeId: number;
};

export const CafeReviews: React.FC<Props> = ({ reviews, cafeId }) => {
  const [value, setValue] = useState(3.5);
  const [query, setQuery] = useState('');
  const [reivewId, setReivewId] = useState<number | null>(null);

  const avarageRating = (
    reviews.reduce((acc, el) => acc + el.rating, 0) / reviews.length
  ).toFixed(1);
  const reviewsCount = reviews.length;

  // const [newComment, setNewComment] = useState<Reviews | null>(null);
  // const [addComment, setAddComment] = useState<ReviewComment | null>(null);
  const dispatch = useAppDispatch();
  const { users, activeUserId } = useAppSelector(state => state.users);
  const activeUser = users.find(u => u.id === activeUserId);

  const handleSumbitComment = (event: FormEvent) => {
    event.preventDefault();

    const commentToAdd: Reviews = {
      id: +new Date(),
      cafe_id: cafeId,
      user: {
        id: 104,
        name: 'Олексій Петров',
        avatar_url: 'https://randomuser.me/api/portraits/men/75.jpg',
      },
      rating: value,
      comment: query,
      created_at: new Date().toISOString(),
      comments: [],
      likes_count: 0,
      dislikes_count: 0,
      comments_count: 0,
      is_reported: false,
      reports: [],
      user_reaction: null,
    };

    dispatch(addNewComment(commentToAdd));
    dispatch(
      addOwnReview({
        userId: 1772462862579,
        review: {
          id: +new Date(),
          cafe_id: cafeId,
          user: {
            id: 104,
            name: 'Олексій Петров',
            avatar_url: 'https://randomuser.me/api/portraits/men/75.jpg',
          },
          rating: value,
          comment: query,
          created_at: new Date().toISOString(),
          comments: [],
          likes_count: 0,
          dislikes_count: 0,
          comments_count: 0,
          is_reported: false,
          reports: [],
          user_reaction: null,
        },
      }),
    );
    setQuery(''); // clear input
  };

  return (
    <section className={styles.reviews} aria-labelledby="reviews-title">
      <div className={styles.reviews__container}>
        <div className={styles.reviews__info}>
          <h2 id="reviews-title" className={styles.reviews__title}>
            Reviews
          </h2>
          <p className={styles.reviews__rating}>
            <span className={styles.reviews__icon} aria-hidden="true"></span>
            {`${avarageRating} (${reviewsCount} reviews)`}
          </p>
        </div>

        <article className={styles.reviews__header}>
          <div className={styles.reviews__details}>
            <img
              src={PersonImage}
              alt="Dianne Russell"
              className={styles.reviews__avatar}
            />
            <div className={styles.review__wrapper}>
              <p className={styles.reviews__name}>Dianne Russell</p>
              <Rating
                name="cafe-rating-dianne"
                value={value}
                precision={0.5}
                onChange={(_, newValue) => setValue(newValue || 0)}
                icon={<StarIcon fontSize="inherit" />}
                emptyIcon={<StarIcon fontSize="inherit" />}
                size="medium"
                getLabelText={(v: number) => `${v} зірок`}
                sx={{
                  color: '#0A0A0C',
                  '& .MuiRating-iconEmpty': { color: '#BBBBC9' },
                }}
              />
            </div>
          </div>
          <form
            className={styles.reviews__form}
            aria-label="Додати відгук"
            onSubmit={handleSumbitComment}
          >
            <input
              type="text"
              name="review"
              className={styles.reviews__comment}
              placeholder="Type here"
              value={query}
              onChange={event => setQuery(event.target.value)}
              required
            />
            <button
              type="submit"
              className={styles.reviews__button}
              disabled={!query}
            >
              Post
            </button>
          </form>
        </article>

        <ul className={styles.reviews__comments}>
          {reviews.map(review => (
            <li className={styles.reviews__downComment} key={review.id}>
              <Review review={review} setReivewId={setReivewId} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
