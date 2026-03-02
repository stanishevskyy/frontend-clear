import { useEffect, useState } from 'react';
import Rating from '@mui/material/Rating';
import StarIcon from '@mui/icons-material/Star';
import styles from './Reviews.module.scss';
import ArrowIcon from '../../../../assets/icons/reviews-icons/arrow-down.svg';
import classNames from 'classnames';
import { NavLink, Outlet } from 'react-router-dom';
import { getClassLink } from '../../../../shared/utils/getActiveClass';
import { RatingSkeleton } from '../../../../shared/components/RatingSkeleton';
import { useAppSelector } from '../../../../store/hooks';
//eslint-disable-next-line

export const Reviews = () => {
  const [isRatingOpen, setIsRatingOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const { users, activeUserId } = useAppSelector(state => state.users);
  const currentUser = users.find(user => user.id === activeUserId);

  const reviews = currentUser?.reviews.ownReview || [];
  const totalReviews = reviews.length;

  const ratingCounts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };

  reviews.forEach(r => {
    const rating = Math.round(r.rating);

    ratingCounts[rating] = (ratingCounts[rating] || 0) + 1;
  });

  const ratingPercentages: Record<number, number> = {};

  for (let i = 1; i <= 5; i++) {
    ratingPercentages[i] = totalReviews
      ? (ratingCounts[i] / totalReviews) * 100
      : 0;
  }

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 300);
  }, []);

  return (
    <section className={styles.reviews}>
      <div className={styles.reviews__header}>
        <button
          className={classNames(`${styles.reviews__button}`, {
            [styles.reviews__buttonActive]: isRatingOpen,
          })}
          onClick={() => setIsRatingOpen(prev => !prev)}
        >
          Rating
          <img
            src={ArrowIcon}
            alt=""
            className={classNames(`${styles.reviews__buttonIcon}`, {
              [styles.reviews__buttonIconActive]: isRatingOpen,
            })}
          />
        </button>

        {isLoading ? (
          <RatingSkeleton />
        ) : (
          <div
            className={classNames(`${styles.reviews__summary}`, {
              [styles.reviews__summaryActive]: isRatingOpen,
            })}
          >
            <p className={styles.reviews__title}>Rating</p>

            {[5, 4, 3, 2, 1].map(star => (
              <div key={star} className={styles.reviews__rating}>
                <div className={styles.reviews__wrapper}>
                  <p className={styles.reviews__score}>
                    {Math.round(ratingPercentages[star])}%
                    <span className={styles.reviews__count}>
                      ({ratingCounts[star]} Reviews)
                    </span>
                  </p>

                  <Rating
                    name={`cafe-rating-${star}`}
                    value={star}
                    precision={0.5}
                    readOnly
                    icon={<StarIcon fontSize="inherit" />}
                    emptyIcon={<StarIcon fontSize="inherit" />}
                    size="medium"
                    getLabelText={v => `${v} зірок`}
                    sx={{
                      color: '#FFCA00',
                      '& .MuiRating-iconEmpty': { color: '#BBBBC9' },
                    }}
                  />
                </div>
                <div className={styles.reviews__divider}>
                  <div
                    className={styles.reviews__fill}
                    style={{ width: `${ratingPercentages[star]}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className={styles.reviews__reviewsWrapper}>
        <nav className={styles.reviews__nav}>
          <ul className={styles.reviews__list}>
            <li className={styles.reviews__item}>
              <NavLink
                to="/profile/reviews"
                end
                className={({ isActive }) =>
                  getClassLink({
                    isActive,
                    baseClass: styles.reviews__link,
                    activeClass: styles.reviews__linkActive,
                  })
                }
              >
                My reviews
              </NavLink>
            </li>
            <li className={styles.reviews__item}>
              <NavLink
                to="/profile/reviews/answer"
                end
                className={({ isActive }) =>
                  getClassLink({
                    isActive,
                    baseClass: styles.reviews__link,
                    activeClass: styles.reviews__linkActive,
                  })
                }
              >
                Answer
              </NavLink>
            </li>
            <li className={styles.reviews__item}>
              <NavLink
                to="/profile/reviews/reports"
                end
                className={({ isActive }) =>
                  getClassLink({
                    isActive,
                    baseClass: styles.reviews__link,
                    activeClass: styles.reviews__linkActive,
                  })
                }
              >
                Reports
              </NavLink>
            </li>
          </ul>
        </nav>

        <Outlet />
      </div>
    </section>
  );
};
