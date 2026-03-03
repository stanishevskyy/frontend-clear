import React, { useState } from 'react';

import styles from './Details.module.scss';

import classNames from 'classnames';
import { DetailsHeader } from './components/DetailsHeader';
import { DetailsButtons } from './components/DetailsButtons';
import { DetailsSeats } from './components/DetailsSeats';
import { DetailsCalendar } from './components/DetailsCalendar';
import { DetailsTimeButton } from './components/DetailsTimeButton';

import { DetailsType } from '../../types/DetailsType';
import { Cafe } from '../../types/serviceTypes/example-cafe-details.type';
import { LoadingState } from '../../../store/cafeDetailsSlice';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { setSelectedTable } from '../../../store/tableReservationSlice';

type Props = {
  cafe: Cafe & LoadingState;
  isModifiedDetails: boolean;
  onClose?: (value: React.SetStateAction<DetailsType>) => void;
};

export const Details: React.FC<Props> = ({
  cafe,
  onClose = () => {},
  isModifiedDetails,
}) => {
  const [isSeatsOpen, setIsSeatsOpen] = useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isTimeOpen, setIsTimeOpen] = useState(false);

  // Logic
  // const [seats, setSeats] = useState<number | null>(1);
  // const [date, setDate] = useState('');
  // const [time, setTime] = useState('');

  const getAvailableSlots = (
    currentCafe: Cafe,
    currentDate: string,
    currentSeats: number | null,
    currentTime: string,
  ) => {
    if (!currentDate || !currentSeats) {
      return [];
    }

    // 1️⃣ Фільтруємо по даті
    const tablesForDate = currentCafe.available_tables?.find(
      el => el.date === currentDate,
    );

    if (!tablesForDate) {
      return [];
    }

    // 2️⃣ Фільтруємо по кількості місць
    const tablesMatchingSeats = tablesForDate.tables.filter(
      el => el.seats === currentSeats,
    );

    if (tablesMatchingSeats.length === 0) {
      return [];
    }

    // 3️⃣ Фільтруємо слоти по часу та доступності
    const result = tablesMatchingSeats.flatMap(table => {
      const slots = table.available_slots.filter(
        slot => !currentTime || slot.start_time.includes(currentTime),
      );

      return slots.map(slot => ({
        table_id: table.id,
        table_name: table.name,
        seats: table.seats,
        start_time: slot.start_time,
        end_time: slot.end_time,
      }));
    });

    return result;
  };

  // const availableTimeSlots = getAvailableSlots(cafe, date, seats, time);

  // type Slots = {
  //   table_id: number;
  //   table_name: string;
  //   seats: number;
  //   start_time: string;
  //   end_time: string;
  // };

  // const [chooseTable, setChosseTable] = useState<Slots | null>(null);

  //  NEW LOGIC WITH SLICE
  const tableReservation = useAppSelector(state => state.tableReservation);
  const dispatch = useAppDispatch();
  const availableTimeSlots = getAvailableSlots(
    cafe,
    tableReservation.date,
    tableReservation.seats,
    tableReservation.time,
  );

  return (
    <section
      className={classNames(`${styles.details}`, {
        [styles.detailsActive]: isSeatsOpen || isCalendarOpen || isTimeOpen,
        [styles.detailsOnCafePage]: isModifiedDetails,
      })}
      role="region"
      aria-labelledby="details-section-title"
    >
      <div className={styles.details__container}>
        <DetailsHeader
          isModifiedDetails={isModifiedDetails}
          onClose={onClose}
        />

        <form
          className={styles.details__form}
          onSubmit={e => e.preventDefault()}
        >
          <div className={styles.details__wrapper}>
            <DetailsSeats
              // seats={seats}
              // setSeats={setSeats}
              isSeatsOpen={isSeatsOpen}
              setIsSeatsOpen={setIsSeatsOpen}
            />
            <DetailsCalendar
              // date={date}
              // setDate={setDate}
              isCalendarOpen={isCalendarOpen}
              setIsCalendarOpen={setIsCalendarOpen}
            />
            <DetailsTimeButton
              availableTimeSlots={availableTimeSlots}
              // chooseTable={chooseTable}
              // setChosseTable={setChosseTable}
              // time={time}
              // setTime={setTime}
              isTimeOpen={isTimeOpen}
              setIsTimeOpen={setIsTimeOpen}
            />
          </div>

          <div className={styles.details__times}>
            <h3
              id="details-section-title"
              className={styles.details__timesTitle}
            >
              Closest time slots
            </h3>
            <div
              className={styles.details__timesContainer}
              role="list"
              aria-labelledby="details-section-title"
            >
              {availableTimeSlots.map(slot => (
                <button
                  key={`${slot.table_id}-${slot.start_time}`}
                  type="button"
                  // className={classNames(styles.details__button, {
                  //   [styles.details__buttonActive]:
                  //     chooseTable?.start_time === slot.start_time,
                  // })}
                  className={classNames(styles.details__button, {
                    [styles.details__buttonActive]:
                      tableReservation.selectedTable?.start_time ===
                      slot.start_time,
                  })}
                  aria-label={`${slot.start_time}, Table №${slot.table_id}, ${slot.seats} seats`}
                  // onClick={() => setChosseTable(slot)}
                  onClick={() => dispatch(setSelectedTable(slot))}
                >
                  {slot.start_time}
                  <span className={styles.details__buttonSpec}>
                    Table №{slot.table_id}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <DetailsButtons isModifiedDetails={isModifiedDetails} />
        </form>
      </div>
    </section>
  );
};
