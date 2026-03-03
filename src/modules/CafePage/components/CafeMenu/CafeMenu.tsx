import { Link } from 'react-router-dom';

import styles from './CafeMenu.module.scss';

import { CafeCardMenu } from '../CafeCardMenu';

import ArrowIcon from '../../../../assets/icons/menu-icons/arrow-icon.svg';
//eslint-disable-next-line
import { Cafe } from '../../../../shared/types/serviceTypes/example-cafe-details.type';
import { LoadingState } from '../../../../store/cafeDetailsSlice';
import React from 'react';

type Props = {
  cafe: Cafe & LoadingState;
};

export const CafeMenu: React.FC<Props> = ({ cafe }) => {
  return (
    <section className={styles.cardContainer}>
      <div className={styles.cardContainer__wrapper}>
        <div>
          <h4 className={styles.cardContainer__title}>Menu</h4>
          <p className={styles.cardContainer__info}>
            Pre-order is required to reserve a table
          </p>
        </div>

        <Link
          // to="/cafeName/cafeId/menu"
          to={`/${cafe.name}/${cafe.id}/menu`}
          className={styles.cardContainer__btnWrapper}
        >
          <p className={styles.cardContainer__btnInfo}>See all</p>
          <img
            src={ArrowIcon}
            alt="Cafe"
            className={styles.cardContainer__btnInfoImage}
          />
        </Link>
      </div>
      <div className={styles.cardContainer__cards}>
        <CafeCardMenu />
        <CafeCardMenu />
        <CafeCardMenu />
        <CafeCardMenu />
        <CafeCardMenu />
        <CafeCardMenu />
      </div>
    </section>
  );
};
