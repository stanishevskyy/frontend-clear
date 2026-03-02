import { useEffect, useState } from 'react';

import classNames from 'classnames';

import styles from './HomePageCafes.module.scss';

import { cardFilters } from '../../shared/constants/cardFilters';
import { Filters } from '../../shared/components/Filters';
import { FormWrapper } from '../../shared/components/FormWrapper';
import { CurrentView } from '../../shared/components/CurrentView';
import { FormSkeleton } from '../../shared/components/FormSkeleton';
import { CardCafeSkeleton } from '../../shared/components/CardCafeSkeleton';
import { FiltersSkeleton } from '../../shared/components/FiltersSkeleton';
import { CardCafe } from '../../shared/components/CardCafe';
import { Pagination } from '../../shared/components/Pagination';

// get data
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchCafesData } from '../../store/cafesSlice';
import { FiltersType } from '../../shared/types/FiltersType';
import useMediaQuery from '../../shared/hooks/useMediaQuery';
import { getItemPerPage } from './utils/getItemPerPage';
import { getPageNumber } from './utils/getPageNumber';
import { useSearchParams } from 'react-router-dom';
import { getVisiblePages } from './utils/getVisiblePages';
import { handlePageChange } from './utils/handlePageChange';
//eslint-disable-next-line

export const HomePageCafes = () => {
  const [filters, setFilters] = useState<FiltersType>({});
  const [isSideFiltersOpen, setIsSideFiltersOpen] = useState(false);

  // const get Cafes Data
  const dispatch = useAppDispatch();
  const cafesData = useAppSelector(state => state.cafes);
  const isTablet = useMediaQuery('(min-width: 640px) and (max-width: 1022px)');
  const isDesktop = useMediaQuery('(min-width: 1023px)');
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = searchParams.get('page') || '1';
  const query = searchParams.get('query') || '';
  const [isFiltering, setIsFiltering] = useState(false);

  useEffect(() => {
    dispatch(fetchCafesData());
  }, []);

  const filteredByQuery = cafesData.cafes.filter(el =>
    el.name.toLowerCase().includes(query.toLowerCase().trim()),
  );

  const filteredCafes = filteredByQuery.filter(cafe => {
    let shouldInclude = false;

    if (!filters || Object.values(filters).every(arr => arr.length === 0)) {
      return true;
    }

    for (const [category, values] of Object.entries(filters)) {
      if (!values.length) {
        continue;
      }

      switch (category) {
        case 'Workspaces':
          if (values.every(val => cafe.workspaces.includes(val))) {
            shouldInclude = true;
          }

          break;
        case 'Amenities':
          if (values.every(val => cafe.amenities.includes(val))) {
            shouldInclude = true;
          }

          break;
        case 'Menu & Food':
          if (values.every(val => cafe.menu_food_options.includes(val))) {
            shouldInclude = true;
          }

          break;
        case 'Status':
          if (values.every(val => cafe.status.includes(val))) {
            shouldInclude = true;
          } else {
            const currentDayIndex = ((new Date().getDay() + 6) % 7) + 1;

            const findedCafe = cafe.opening_hours.find(
              el => el.weekday === currentDayIndex,
            );

            shouldInclude = findedCafe?.is_open || false;
          }

          break;
      }
    }

    return shouldInclude;
  });

  const ItemPerPage = getItemPerPage(isTablet, isDesktop);

  const lastOfindex = ItemPerPage * +currentPage;
  const firstOfindex = lastOfindex - ItemPerPage;
  const itemsPerPages = filteredCafes.slice(firstOfindex, lastOfindex);

  const pageItem = Math.ceil(filteredCafes.length / ItemPerPage);

  const pagesPerPage = getPageNumber(pageItem);
  const visilbePages = getVisiblePages(currentPage, pagesPerPage);

  const handlePage = (direction: string) => {
    handlePageChange(
      direction,
      searchParams,
      setSearchParams,
      currentPage,
      pagesPerPage,
    );
  };

  useEffect(() => {
    if (!cafesData.loading) {
      setIsFiltering(true);
      const timer = setTimeout(() => {
        setIsFiltering(false);
      }, 300); // 500 мс для плавного лоадера

      return () => clearTimeout(timer);
    }
  }, [filters, query]);

  return (
    <div className={styles.searchPage} role="main">
      <div className={styles.searchPage__container}>
        <section
          className={classNames(`${styles.searchPage__filters}`, {
            [styles.searchPage__filtersActive]: isSideFiltersOpen,
          })}
          aria-label="Filters"
        >
          {cafesData.loading ? (
            <FiltersSkeleton
              isSideFiltersOpen={isSideFiltersOpen}
              currentFilters={cardFilters}
            />
          ) : (
            <Filters
              filters={filters}
              isSideFiltersOpen={isSideFiltersOpen}
              currentFilters={cardFilters}
              setIsSideFiltersOpen={setIsSideFiltersOpen}
              setFilters={setFilters}
            />
          )}
        </section>

        <section className={styles.searchPage__form} aria-label="Search form">
          {cafesData.loading ? (
            <FormSkeleton />
          ) : (
            <FormWrapper setIsSideFiltersOpen={setIsSideFiltersOpen} />
          )}
        </section>

        <section
          className={classNames(`${styles.searchPage__currentView}`, {
            [styles.searchPage__currentViewExist]: true,
          })}
          aria-label="Current view settings"
        >
          <CurrentView filters={filters} setFilters={setFilters} />
        </section>

        {cafesData.loading || isFiltering
          ? Array.from({ length: ItemPerPage }).map((_, index) => (
              <div
                className={styles.searchPage__cafe}
                aria-label={`Cafe card skeleton ${index + 1}`}
                key={index}
              >
                <CardCafeSkeleton />
              </div>
            ))
          : itemsPerPages.map(cafe => (
              <div
                className={styles.searchPage__cafe}
                aria-label={`Cafe card ${cafe.name}`}
                key={cafe.id}
              >
                <CardCafe cafe={cafe} />
              </div>
            ))}

        <nav
          className={styles.searchPage__pagination}
          aria-label="Pagination navigation"
        >
          {pagesPerPage.length > 1 && (
            <Pagination
              currentPage={currentPage}
              visilbePages={visilbePages}
              searchParams={searchParams}
              handlePage={handlePage}
            />
          )}
        </nav>
      </div>
    </div>
  );
};
