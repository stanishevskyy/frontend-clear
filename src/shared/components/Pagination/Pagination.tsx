import React from 'react';
import { Link } from 'react-router-dom';

import styles from './Pagination.module.scss';

import { getClassLink } from '../../utils/getActiveClass';
import { getSearchWith } from '../../utils/getSearchWith';

import LeftArrow from '../../../assets/icons/search-icons/left-arrow.svg';
import RightArrow from '../../../assets/icons/search-icons/right-arrow.svg';

type Props = {
  currentPage: string;
  visilbePages: number[];
  searchParams: URLSearchParams;
  handlePage: (value: string) => void;
};

export const Pagination: React.FC<Props> = ({
  currentPage,
  visilbePages,
  searchParams,
  handlePage,
}) => {
  return (
    <div
      className={styles.pagination}
      role="navigation"
      aria-label="Pagination"
    >
      <button
        aria-label="Go to previous page"
        className={styles.pagination__LeftBtn}
        onClick={() => handlePage('prev')}
      >
        <img
          src={LeftArrow}
          alt=""
          className={styles.pagination__BtnImg}
          aria-hidden="true"
        />
      </button>

      {visilbePages.map(page => (
        <Link
          to={{
            search: getSearchWith(searchParams, { page: page.toString() }),
          }}
          className={getClassLink({
            isActive: page === +currentPage,
            baseClass: styles.pagination__paginationNums,
            activeClass: styles.pagination__paginationNumsActive,
          })}
          onClick={() => scrollTo(0, 0)}
          key={page}
        >
          {page}
        </Link>
      ))}
      <button
        className={styles.pagination__rightBtn}
        aria-label="Go to next page"
        onClick={() => handlePage('next')}
      >
        <img
          src={RightArrow}
          alt=""
          className={styles.pagination__BtnImg}
          aria-hidden="true"
        />
      </button>
    </div>
  );
};
