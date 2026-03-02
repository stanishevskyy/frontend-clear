import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { format } from 'date-fns';

import styles from './History.module.scss';

import CardImage from '../../../../assets/images/history-images/card-image.png';
import CardImageLarge from '../../../../assets/images/history-images/card-image-tablet-more.png';
import LocationIcon from '../../../../assets/icons/history-icons/location-pin-icon.svg';
import ClockIcon from '../../../../assets/icons/history-icons/clock-icon.svg';
import BinIcon from '../../../../assets/icons/history-icons/bin-icon.svg';
import { HistoryCafeSkeleton } from '../../../../shared/components/HistoryCafeSkeleton';
import { useAppDispatch, useAppSelector } from '../../../../store/hooks';
import { History as HistoryType } from '../../../../shared/types/serviceTypes/example-user-details.type';
import { removeFromHistory } from '../../../../store/UsersSlice';

export const History = () => {
  const { users, activeUserId } = useAppSelector(state => state.users);
  const [isLoading, setIsLoading] = useState(true);
  const dispatch = useAppDispatch();

  // Беремо історію активного користувача
  const activeUser = users.find(u => u.id === activeUserId);
  const historyItems: HistoryType[] = activeUser?.historyItems || [];

  // Групуємо по даті
  const groupHistoryByDate = (items: HistoryType[]) => {
    const grouped: Record<string, HistoryType[]> = {};

    items.forEach(item => {
      const dateKey = item.time.slice(0, 10); // yyyy-MM-dd

      if (!grouped[dateKey]) {
        grouped[dateKey] = [];
      }

      grouped[dateKey].push(item);
    });

    return grouped;
  };

  const groupedHistory = groupHistoryByDate(historyItems);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 300);
  }, []);

  return (
    <>
      {Object.entries(groupedHistory).map(([date, items]) => (
        <section className={styles.history} key={date}>
          <h4 className={styles.history__date}>
            {format(new Date(date), 'EEEE, dd.MM.yyyy')}
          </h4>

          <div className={styles.history__cards}>
            {items.map(item =>
              isLoading ? (
                <HistoryCafeSkeleton key={item.id} />
              ) : (
                <article
                  key={item.id}
                  className={styles.history__card}
                  role="article"
                  aria-labelledby={`history-${item.id}-title`}
                  aria-describedby={`history-${item.id}-desc`}
                >
                  <NavLink
                    to={`/cafe/${item.id}`}
                    className={styles.history__cardLink}
                    aria-label={`Go to ${item.name} cafe page`}
                  >
                    <picture>
                      <source
                        media="(min-width: 639px)"
                        srcSet={CardImageLarge}
                      />
                      <img
                        src={CardImage}
                        alt={`Exterior of ${item.name}`}
                        className={styles.history__cardImg}
                      />
                    </picture>
                    <span
                      className={styles.history__cardOverlay}
                      aria-hidden="true"
                    ></span>
                    <span
                      className={styles.history__cardLabel}
                      aria-hidden="true"
                    >
                      15% OFF
                    </span>
                  </NavLink>

                  <div className={styles.history__bottom}>
                    <div className={styles.history__wrapper}>
                      <p
                        id={`history-${item.id}-title`}
                        className={styles.history__cardTitle}
                      >
                        {item.name}
                      </p>
                      <button
                        className={styles.history__btnBin}
                        aria-label="Delete history entry"
                        onClick={() =>
                          dispatch(
                            removeFromHistory({
                              userId: activeUserId as number,
                              historyItemId: item.id,
                            }),
                          )
                        }
                      >
                        <img
                          src={BinIcon}
                          alt=""
                          aria-hidden="true"
                          className={styles.history__bin}
                        />
                      </button>
                    </div>

                    <div
                      id={`history-${item.id}-desc`}
                      className={styles.history__wrappInfo}
                    >
                      <div className={styles.history__wrappLocation}>
                        <img
                          src={LocationIcon}
                          alt="Cafe location"
                          className={styles.history__locationIcon}
                        />
                        <p className={styles.history__locationInfo}>
                          {item.address || 'No address'}
                        </p>
                      </div>
                      <div className={styles.history__wrappTime}>
                        <img
                          src={ClockIcon}
                          alt="Cafe hours"
                          className={styles.history__timeIcon}
                        />
                        <p className={styles.history__timeInfo}>
                          {item.opening_hours[0]?.open_time?.slice(0, 5)}-
                          {item.opening_hours[0]?.close_time?.slice(0, 5)}
                        </p>
                      </div>
                    </div>

                    <div className={styles.history__buttons}>
                      <NavLink
                        to={`/cafe/${item.id}`}
                        className={styles.history__button}
                        aria-label={`Go to ${item.name} cafe page`}
                      >
                        Go to cafe page
                      </NavLink>
                      <p className={styles.history__time}>
                        {item.time.slice(11, 16)}
                      </p>
                    </div>
                  </div>
                </article>
              ),
            )}
          </div>
        </section>
      ))}
    </>
  );
};
