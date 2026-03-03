import React from 'react';

import classNames from 'classnames';

import styles from './DetailsSeats.module.scss';
import { useAppDispatch, useAppSelector } from '../../../../../store/hooks';
import { setSeats } from '../../../../../store/tableReservationSlice';

type Props = {
  // seats: number | null;
  // setSeats: React.Dispatch<React.SetStateAction<number | null>>;
  isSeatsOpen: boolean;
  setIsSeatsOpen: (value: boolean) => void;
};

export const DetailsSeats: React.FC<Props> = ({
  // seats,
  // setSeats,
  isSeatsOpen,
  setIsSeatsOpen,
}) => {
  const tableReservation = useAppSelector(state => state.tableReservation);
  const dispatch = useAppDispatch();

  return (
    <div className={styles.seats}>
      <p className={styles.seats__title} id="seats-label">
        Seats amount
      </p>

      <button
        type="button"
        className={classNames(`${styles.seats__button}`, {
          [styles.seats__buttonActive]: isSeatsOpen,
        })}
        onClick={() => setIsSeatsOpen(!isSeatsOpen)}
        aria-label="Select number of seats"
        aria-expanded={isSeatsOpen}
        aria-controls="seats-options"
      >
        {/* {seats ? `${seats} seat` : `1 seat`}
         */}
        {`${tableReservation.seats} seat`}
        <span
          className={classNames(`${styles.seats__icon}`, {
            [styles.seats__iconActive]: isSeatsOpen,
          })}
        ></span>
      </button>

      <div
        id="seats-options"
        className={classNames(`${styles.seats__radios}`, {
          [styles.seats__radiosActive]: isSeatsOpen,
        })}
        role="radiogroup"
        aria-labelledby="seats-label"
      >
        {['1 seat', '2 seat', '3 seat'].map(seat => {
          const seatNumber = parseInt(seat);

          return (
            <label key={seat} className={styles.seats__label}>
              <input
                type="radio"
                name="seats"
                checked={tableReservation.seats === seatNumber}
                className={styles.seats__radio}
                value={seat}
                // onChange={() => {
                //   setSeats(+seat.slice(0, 1));
                //   setIsSeatsOpen(false);
                // }}
                onChange={() => {
                  dispatch(setSeats(seatNumber));
                  setIsSeatsOpen(false);
                }}
              />
              {seat}
            </label>
          );
        })}
      </div>
    </div>
  );
};
