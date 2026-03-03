import { useNavigate } from 'react-router-dom';
import styles from './CardCafe.module.scss';

import CardImage from '../../../assets/images/card-images/card-image.png';
//eslint-disable-next-line
import LoactionIcon from '../../../assets/icons/cart-icons/location-pin-icon.svg';
import ClockIcon from '../../../assets/icons/cart-icons/clock-icon.svg';
import FavoritesIcon from '../../../assets/icons/cart-icons/favorites-icon.svg';
import BinIcon from '../../../assets/icons/cafe-icons/bin-icon.svg';
import React from 'react';

import { ExampleCafeType } from '../../types/serviceTypes/example-cafe.type';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { OpeningHoursType } from '../../types/serviceTypes/opening-hours.type';
import { History } from '../../types/serviceTypes/example-user-details.type';
import { addToHistory } from '../../../store/UsersSlice';
import {
  addFavoritesProduct,
  deleteFavoritesProduct,
} from '../../../store/favoritesSlice';

type Props = {
  isFavoritesOpen?: boolean;
  cafe?: ExampleCafeType;
};

export const CardCafe: React.FC<Props> = ({
  isFavoritesOpen = false,
  cafe,
}) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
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

  const { activeUserId } = useAppSelector(state => state.users);

  const handleAddToHistory = (
    userId: number,
    id: number,
    name: string,
    address: string,
    hours: OpeningHoursType[],
  ) => {
    const newHistoryItem: History = {
      id,
      name,
      address,
      opening_hours: hours,
      time: new Date().toISOString(),
    };

    dispatch(
      addToHistory({
        userId,
        historyItem: newHistoryItem,
      }),
    );
  };

  const handleBookNow = () => {
    if (!cafe?.id || !cafe?.name) {
      return;
    }

    if (activeUserId) {
      // Додаємо в історію
      handleAddToHistory(
        activeUserId,
        cafe.id,
        cafe.name,
        cafe.address,
        cafe.opening_hours,
      );

      // Навігація до сторінки кафе
      const slug = cafe.name.toLowerCase().replace(/\s+/g, '-');

      navigate(`/${slug}/${cafe.id}`);
    } else {
      // Користувач не авторизований → редірект на логін
      navigate('/auth/login', { state: { from: window.location.pathname } });
    }
  };

  return (
    <article className={styles.cardCafe__card}>
      <div
        // to="/cafeId"
        className={styles.cardCafe__cardLink}
        aria-label="Go to Black Honey cafe page"
      >
        <img
          src={CardImage}
          alt="Facade of Black Honey cafe"
          className={styles.cardCafe__cardImg}
        />
        <span
          className={styles.cardCafe__cardOverlay}
          aria-hidden="true"
        ></span>
        {/* <span className={styles.cardCafe__cardLabel} aria-hidden="true">
          15% OFF
        </span> */}
      </div>

      <div className={styles.cardCafe__bottom}>
        <p className={styles.cardCafe__cardTitle}>
          {cafe ? cafe.name : 'Black Honey'}
        </p>

        <div className={styles.cardCafe__wrappInfo}>
          <div className={styles.cardCafe__wrappLocation}>
            <img
              src={LoactionIcon}
              alt="Cafe location"
              className={styles.cardCafe__locationIcon}
            />
            <p className={styles.cardCafe__locationInfo}>
              {cafe ? cafe.address : 'Lviv'}
            </p>
          </div>
          <div className={styles.cardCafe__wrappTime}>
            <img
              src={ClockIcon}
              alt="Cafe opening hours"
              className={styles.cardCafe__timeIcon}
            />
            <p className={styles.cardCafe__timeInfo}>
              {currentDayWorking?.open_time && currentDayWorking.close_time
                ? `${openTime}-${closeTime}`
                : 'The cafe is closed today'}
            </p>
          </div>
        </div>

        <div className={styles.cardCafe__buttons}>
          <button
            className={styles.cardCafe__button}
            aria-label="Book a table at Black Honey cafe"
            onClick={handleBookNow}
          >
            Book now
          </button>

          {isFavoritesOpen ? (
            <button
              className={styles.cardCafe__deleteBtn}
              aria-label="Remove Black Honey from favorites"
              onClick={() =>
                dispatch(deleteFavoritesProduct(cafe?.id as number))
              }
            >
              <img
                src={BinIcon}
                alt=""
                className={styles.cardCafe__deleteBtnImg}
                aria-hidden="true"
              />
            </button>
          ) : (
            <button
              className={styles.cardCafe__favoriteBtn}
              aria-label="Add Black Honey to favorites"
              onClick={() => dispatch(addFavoritesProduct(cafe!))}
            >
              <img
                src={FavoritesIcon}
                alt=""
                className={styles.cardCafe__favoriteBtnImg}
                aria-hidden="true"
              />
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
