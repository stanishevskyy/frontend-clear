import React, { useEffect, useState } from 'react';

import classNames from 'classnames';

import styles from './Review.module.scss';

//eslint-disable-next-line
import PersonImage from '../../../assets/images/cafe-images/cafe-reviews-image/Picture.png';
//eslint-disable-next-line
import HeartIcon from '../../../assets/icons/reviews-icons/heart-icon.svg';
//eslint-disable-next-line
import HeartBrokenIcon from '../../../assets/icons/reviews-icons/heart-broken-icon.svg';
//eslint-disable-next-line
import CommentIcon from '../../../assets/icons/reviews-icons/comment-icon.svg';
//eslint-disable-next-line
import DotsIcon from '../../../assets/icons/reviews-icons/dots-icon.svg';
//eslint-disable-next-line
import Arrow from '../../../assets/icons/reviews-icons/arrow-down.svg';
//eslint-disable-next-line
import FlagIcon from '../../../assets/icons/reviews-icons/flag-outline-icon.svg';
import { ReviewSkeleton } from '../ReviewSkeleton';
import { useLocation } from 'react-router-dom';

import { timeAgo } from './utils/getTime';
import { Reviews } from '../../types/serviceTypes/example-cafe-details.type';

type Props = {
  review: Reviews;
  setReivewId?: (value: number | null) => void;
};

export const Review: React.FC<Props> = ({ review, setReivewId = () => {} }) => {
  const [isAnswerOpen, setIsAnswerOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { pathname } = useLocation();

  useEffect(() => {
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
    }, 300);
  }, [pathname]);

  if (isLoading) {
    return <ReviewSkeleton />;
  }

  return (
    <article className={styles.review}>
      {/* header of review */}
      <header className={styles.review__info}>
        <img
          // src={PersonImage}
          src={review.user.avatar_url}
          alt="User avatar Darlene Robertson"
          className={styles.review__img}
        />

        <div className={styles.review__userInfo}>
          <p className={styles.review__user}>{review.user.name}</p>

          <div className={styles.review__userRate}>
            <p className={styles.review__rate}>
              <span className={styles.review__icon} aria-hidden="true"></span>
              {Number.isInteger(review.rating)
                ? `${review.rating}.0`
                : review.rating}
            </p>

            <time
              className={styles.review__rateDate}
              dateTime={review.created_at}
            >
              {timeAgo(review.created_at)}
            </time>
          </div>
        </div>
      </header>

      {/* review text */}
      <p className={styles.review__comment}>{review.comment}</p>

      {/* actions */}
      <footer className={styles.review__action}>
        <button
          type="button"
          className={styles.review__actionInfo}
          aria-label="Like review"
        >
          <img
            src={HeartIcon}
            alt=""
            className={styles.review__actionIcon}
            aria-hidden="true"
          />
          {review.likes_count}
        </button>

        <button
          type="button"
          className={styles.review__actionInfo}
          aria-label="Dislike review"
        >
          <img
            src={HeartBrokenIcon}
            alt=""
            className={styles.review__actionIcon}
            aria-hidden="true"
          />
          {review.dislikes_count}
        </button>

        <button
          type="button"
          className={styles.review__actionInfo}
          aria-label="Comment on review"
          onClick={() => setReivewId(review.id)}
        >
          <img
            src={CommentIcon}
            alt=""
            className={styles.review__actionIcon}
            aria-hidden="true"
          />
          {review.comments_count}
        </button>

        <div className={styles.review__dropWrapper}>
          <button
            type="button"
            className={styles.review__dropDown}
            aria-haspopup="menu"
            aria-expanded={false}
            aria-label="Open review actions menu"
          >
            <img src={DotsIcon} alt="" aria-hidden="true" />
          </button>
          {false && (
            <div className={styles.review__menu} role="menu">
              <ul>
                <li>
                  <button role="menuitem" className={styles.review__menuItem}>
                    <img
                      src={FlagIcon}
                      alt=""
                      className={styles.review__iconItem}
                    />
                    Report
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </footer>

      {isAnswerOpen &&
        review.comments?.map(reviewAnswer => (
          <article className={styles.reviewAsnwer} key={reviewAnswer.id}>
            {/* header of answer */}
            <header className={styles.review__info}>
              <img
                // src={PersonImage}
                src={reviewAnswer.user.avatar_url}
                alt="User avatar Darlene Robertson"
                className={styles.review__img}
              />

              <div className={styles.review__userInfo}>
                <p className={styles.review__user}>{reviewAnswer.user.name}</p>

                <div className={styles.review__userRate}>
                  <time
                    className={styles.review__rateDate}
                    dateTime="2025-01-24"
                  >
                    {timeAgo(reviewAnswer.created_at)}
                  </time>
                </div>
              </div>
            </header>

            {/* answer text */}
            <p className={styles.review__comment}>{reviewAnswer.comment}</p>

            {/* actions */}
            <footer className={styles.review__action}>
              <button
                type="button"
                className={styles.review__actionInfo}
                aria-label="Like review"
              >
                <img
                  src={HeartIcon}
                  alt=""
                  className={styles.review__actionIcon}
                  aria-hidden="true"
                />
                {reviewAnswer.likes_count}
              </button>

              <button
                type="button"
                className={styles.review__actionInfo}
                aria-label="Dislike review"
              >
                <img
                  src={HeartBrokenIcon}
                  alt=""
                  className={styles.review__actionIcon}
                  aria-hidden="true"
                />
                {reviewAnswer.dislikes_count}
              </button>

              {/* <button
                type="button"
                className={styles.review__actionInfo}
                aria-label="Comment on review"
              >
                <img
                  src={CommentIcon}
                  alt=""
                  className={styles.review__actionIcon}
                  aria-hidden="true"
                />
              </button> */}

              <div className={styles.review__dropWrapper}>
                <button
                  type="button"
                  className={styles.review__dropDown}
                  aria-haspopup="menu"
                  aria-expanded={false}
                  aria-label="Open review actions menu"
                >
                  <img src={DotsIcon} alt="" aria-hidden="true" />
                </button>
                {false && (
                  <div className={styles.review__menu} role="menu">
                    <ul>
                      <li>
                        <button
                          role="menuitem"
                          className={styles.review__menuItem}
                        >
                          <img
                            src={FlagIcon}
                            alt=""
                            className={styles.review__iconItem}
                          />
                          Report
                        </button>
                      </li>
                    </ul>
                  </div>
                )}
              </div>
            </footer>
          </article>
        ))}

      {review.comments?.length !== 0 && (
        <button
          type="button"
          aria-label={isAnswerOpen ? 'Hide answer' : 'Show answer'}
          className={styles.review__answer}
          onClick={() => setIsAnswerOpen(!isAnswerOpen)}
        >
          <span>{`${review.comments_count} answer`}</span>
          <img
            src={Arrow}
            className={classNames(`${styles.review__answerIcon}`, {
              [styles.review__answerIconActive]: isAnswerOpen,
            })}
            alt=""
            aria-hidden="true"
          />
        </button>
      )}
    </article>
  );
};
