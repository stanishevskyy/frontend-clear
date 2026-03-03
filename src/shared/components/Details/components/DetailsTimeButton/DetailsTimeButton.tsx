import React from 'react';

import classNames from 'classnames';

import styles from './DetailsTimeButton.module.scss';
import { IMask, IMaskInput } from 'react-imask';
import { useAppDispatch, useAppSelector } from '../../../../../store/hooks';
import {
  setSelectedTable,
  setTime,
} from '../../../../../store/tableReservationSlice';

type Props = {
  availableTimeSlots: {
    table_id: number;
    table_name: string;
    seats: number;
    start_time: string;
    end_time: string;
  }[];
  // chooseTable: {
  //   table_id: number;
  //   table_name: string;
  //   seats: number;
  //   start_time: string;
  //   end_time: string;
  // } | null;
  // setChosseTable: React.Dispatch<
  //   React.SetStateAction<{
  //     table_id: number;
  //     table_name: string;
  //     seats: number;
  //     start_time: string;
  //     end_time: string;
  //   } | null>
  // >;
  // time: string;
  // setTime: React.Dispatch<React.SetStateAction<string>>;
  isTimeOpen: boolean;
  setIsTimeOpen: (value: boolean) => void;
};

export const DetailsTimeButton: React.FC<Props> = ({
  availableTimeSlots,
  // setChosseTable,
  // chooseTable,
  // time,
  // setTime,
  isTimeOpen,
  setIsTimeOpen,
}) => {
  const tableReservation = useAppSelector(state => state.tableReservation);
  const dispatch = useAppDispatch();

  return (
    <div className={styles.times}>
      <p className={styles.times__title} id="time-label">
        Time
      </p>

      <button
        type="button"
        className={classNames(`${styles.times__button}`, {
          [styles.times__buttonActive]: isTimeOpen,
        })}
        onClick={() => setIsTimeOpen(!isTimeOpen)}
        aria-label="Select reservation time"
        aria-expanded={isTimeOpen}
        aria-controls="time-options"
      >
        {/* {chooseTable?.start_time
          ? chooseTable.start_time
          : time
            ? time
            : 'Choose your time'} */}
        {tableReservation.selectedTable?.start_time
          ? tableReservation.selectedTable?.start_time
          : 'Choose your time'}
        <span
          className={classNames(`${styles.times__icon}`, {
            [styles.times__iconActive]: isTimeOpen,
          })}
        ></span>
      </button>

      <div className={styles.times__wrapper}>
        <IMaskInput
          mask="HH:MM"
          definitions={{
            H: /[0-2]/,
            M: /[0-5]/,
          }}
          blocks={{
            HH: {
              mask: IMask.MaskedRange,
              from: 0,
              to: 23,
              maxLength: 2,
            },
            MM: {
              mask: IMask.MaskedRange,
              from: 0,
              to: 59,
              maxLength: 2,
            },
          }}
          placeholder="12:00"
          // value={time}
          // onAccept={(value: string) => setTime(value)}
          value={tableReservation.time}
          onAccept={(value: string) => dispatch(setTime(value))}
          className={classNames(styles.times__input, {
            [styles.times__inputActive]: isTimeOpen,
          })}
          aria-label="Select reservation time"
          aria-expanded={false}
          aria-controls="time-options"
        />
      </div>

      {isTimeOpen && (
        <div
          id="time-options"
          className={classNames(`${styles.times__container}`, {
            [styles.times__containerActive]: isTimeOpen,
          })}
          role="list"
          aria-labelledby="time-label"
        >
          {availableTimeSlots.map(slot => (
            <button
              key={`${slot.table_id}-${slot.start_time}`}
              type="button"
              // className={classNames(styles.times__avaibleButton, {
              //   [styles.details__buttonActive]:
              //     chooseTable?.start_time === slot.start_time,
              // })}
              className={classNames(styles.times__avaibleButton, {
                [styles.details__buttonActive]:
                  tableReservation.selectedTable?.start_time ===
                  slot.start_time,
              })}
              aria-label={`${slot.start_time}, Table №${slot.table_id}, ${slot.seats} seats`}
              // onClick={() => setChosseTable(slot)}
              onClick={() => dispatch(setSelectedTable(slot))}
            >
              {slot.start_time}
              <span className={styles.times__buttonSpec}>
                Table №{slot.table_id}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
