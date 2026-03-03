import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import classNames from 'classnames';

import styles from './CafePage.module.scss';

import { CafeMenu } from './components/CafeMenu';
import { Details } from '../../shared/components/Details';
import { CafeReviews } from './components/CafeReviews';

import ArrowLeft from '../../assets/icons/search-icons/left-arrow.svg';
//eslint-disable-next-line
import CardImage from '../../assets/images/cafe-images/cafe-image/cafe-image-mobile.png';
//eslint-disable-next-line
import CardImageTablet from '../../assets/images/cafe-images/cafe-image/cafe-image-tablet.png';
//eslint-disable-next-line
import CardImageDesktop from '../../assets/images/cafe-images/cafe-image/cafe-image-desktop.png';
import { BackSkeleton } from '../../shared/components/BackSkeleton';
import { CafeHeaderSkeleton } from '../../shared/components/CafeHeaderSkeleton';
import { CafeMenuSkeleton } from '../../shared/components/CafeMenuSkeleton';
//eslint-disable-next-line
import { CafeReviewsSkeleton } from '../../shared/components/CafeReviewsSkeleton';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchCafeDetails } from '../../store/cafeDetailsSlice';

export const CafePage = () => {
  const navigate = useNavigate();
  const [isCommentsOpen, setIsCommentsOpen] = useState(false);

  const placeId = 'ChIJp9ELiGzdOkcRjRrpNz4JwL0';

  const openPlace = () => {
    const url = `https://www.google.com/maps/place/?q=place_id:${placeId}`;

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const cafe = useAppSelector(state => state.cafeDetails);
  const dispatch = useAppDispatch();

  const avarageRating = (
    cafe.reviews.reduce((acc, el) => acc + el.rating, 0) / cafe.reviews.length
  ).toFixed(1);
  const reviewsCount = cafe.reviews.length;

  const currentDayIndex = ((new Date().getDay() + 6) % 7) + 1;

  const currentDayWorking = cafe?.opening_hours.find(
    el => el.weekday === currentDayIndex,
  );
  const openTime = currentDayWorking?.open_time
    ? currentDayWorking.open_time.slice(0, 5)
    : '';
  const closeTime = currentDayWorking?.close_time
    ? currentDayWorking.close_time.slice(0, 5)
    : '';

  useEffect(() => {
    dispatch(fetchCafeDetails());
  }, []);

  return (
    <div className={styles.cafe}>
      {cafe.loading ? (
        <BackSkeleton />
      ) : (
        <button
          className={styles.cafe__back}
          aria-label="Back to prev page"
          onClick={() => navigate(-1)}
        >
          <img src={ArrowLeft} alt="" aria-hidden="true" />
          Back
        </button>
      )}

      <div className={styles.cafe__container}>
        {cafe.loading ? (
          <CafeHeaderSkeleton />
        ) : (
          <section className={styles.cafe__header}>
            <div className={styles.cafe__image}>
              <picture>
                <source media="(min-width: 639px)" srcSet={CardImageTablet} />
                <source media="(min-width: 1023px)" srcSet={CardImageDesktop} />

                <img
                  loading="lazy"
                  className={styles.cafe__mainImage}
                  src={CardImage}
                  alt="Cafe image"
                />
              </picture>
              <span className={styles.cafe__label}>See all photos</span>
            </div>

            <div className={styles.cafe__info}>
              <div className={styles.cafe__details}>
                <h2 className={styles.cafe__title}>{cafe.name}</h2>
                <div className={styles.cafe__infoWrapper}>
                  <div className={styles.cafe__detailsWrapper}>
                    <p className={styles.cafe__information}>
                      <span className={styles.cafe__iconStar}></span>
                      {`${avarageRating} (${reviewsCount} reviews)`}
                    </p>
                    <p className={styles.cafe__information}>
                      <span className={styles.cafe__iconClcok}></span>{' '}
                      {currentDayWorking?.open_time &&
                      currentDayWorking.close_time
                        ? `${openTime}-${closeTime}`
                        : 'Closed today'}
                    </p>
                  </div>
                  <div className={styles.cafe__detailsWrapper}>
                    <p className={styles.cafe__information}>
                      <span className={styles.cafe__iconPin}></span>
                      {cafe.address}
                    </p>
                    <p className={styles.cafe__information}>
                      <span className={styles.cafe__iconPhone}></span>
                      {cafe.phone}
                    </p>
                  </div>
                </div>
              </div>

              <div className={styles.cafe__descriptions}>
                <article
                  className={classNames(`${styles.cafe__descriptionsDetails}`, {
                    [styles.cafe__descriptionsDetailsActive]: isCommentsOpen,
                  })}
                >
                  {cafe.description}
                </article>
                <button
                  className={styles.cafe__viewAll}
                  onClick={() => setIsCommentsOpen(prev => !prev)}
                >
                  VIew all
                </button>
              </div>

              <button
                className={styles.cafe__viewOnMap}
                onClick={() => openPlace()}
              >
                View on map
              </button>
            </div>
          </section>
        )}

        {cafe.loading ? <CafeMenuSkeleton /> : <CafeMenu cafe={cafe} />}

        <div className={styles.cafe__reservations}>
          <Details isModifiedDetails={true} cafe={cafe} />
          <button className={styles.cafe__apply}>Book</button>
        </div>

        {cafe.loading ? (
          <CafeReviewsSkeleton />
        ) : (
          <CafeReviews reviews={cafe.reviews} cafeId={cafe.id} />
        )}
      </div>
    </div>
  );
};
