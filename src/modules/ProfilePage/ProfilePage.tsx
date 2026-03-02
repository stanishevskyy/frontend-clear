import { useEffect, useState } from 'react';
import { Navigate, NavLink, Outlet } from 'react-router-dom';

import classNames from 'classnames';

import styles from './ProfilePage.module.scss';

import { getClassLink } from '../../shared/utils/getActiveClass';

//eslint-disable-next-line
import { ProfileDropDownSkeleton } from '../../shared/components/ProfileDropDownSkeleton';
//eslint-disable-next-line
import { ProfileAccountSkeleton } from '../../shared/components/ProfileAccountSkeleton';

import AvatarMobile from '../../assets/images/profile-images/avatar-mobile.png';
//eslint-disable-next-line
import AvatarAll from '../../assets/images/profile-images/avatar-tablet-more.png';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { loadUsersFromStorage } from '../../store/UsersSlice';

export const ProfilePage = () => {
  const [isNavSelectOpen, setIsNavSelectOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const { users, activeUserId } = useAppSelector(state => state.users);
  const dispatch = useAppDispatch();
  const activeUser = users.find(u => u.id === activeUserId);

  useEffect(() => {
    dispatch(loadUsersFromStorage());

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [dispatch]);

  if (!activeUserId) {
    return <Navigate to="/auth/login" replace />;
  }

  return (
    <main className={styles.profile}>
      <section className={styles.profile__header}>
        {/* Mobile dropdown */}
        {isLoading ? (
          <ProfileDropDownSkeleton />
        ) : (
          <article className={styles.profile__dropDown}>
            <button
              className={styles.profile__select}
              onClick={() => setIsNavSelectOpen(prev => !prev)}
              aria-haspopup="menu"
              aria-expanded={isNavSelectOpen}
              aria-label="Open profile navigation menu"
            >
              Profile
              <span
                className={classNames(`${styles.profile__selectIcon}`, {
                  [styles.profile__selectIconActive]: isNavSelectOpen,
                })}
              />
            </button>

            {isNavSelectOpen && (
              <nav
                className={styles.profile__navSelectMobile}
                role="menu"
                aria-label="Profile menu"
              >
                <ul className={styles.profile__listSelect}>
                  <li role="none" className={styles.profile__itemSelect}>
                    <NavLink
                      to="/profile"
                      end
                      role="menuitem"
                      className={({ isActive }) =>
                        getClassLink({
                          isActive,
                          baseClass: styles.profile__linkSelect,
                          activeClass: styles.profile__linkSelectMobileActive,
                        })
                      }
                    >
                      Profile
                    </NavLink>
                  </li>
                  <li role="none" className={styles.profile__itemSelect}>
                    <NavLink
                      to="/profile/reviews"
                      end
                      role="menuitem"
                      className={({ isActive }) =>
                        getClassLink({
                          isActive,
                          baseClass: styles.profile__linkSelect,
                          activeClass: styles.profile__linkSelectMobileActive,
                        })
                      }
                    >
                      Reviews
                    </NavLink>
                  </li>
                  <li role="none" className={styles.profile__itemSelect}>
                    <NavLink
                      to="/profile/history"
                      end
                      role="menuitem"
                      className={({ isActive }) =>
                        getClassLink({
                          isActive,
                          baseClass: styles.profile__linkSelect,
                          activeClass: styles.profile__linkSelectMobileActive,
                        })
                      }
                    >
                      History
                    </NavLink>
                  </li>
                  <li role="none" className={styles.profile__itemSelect}>
                    <NavLink
                      to="/profile/settings"
                      end
                      role="menuitem"
                      className={({ isActive }) =>
                        getClassLink({
                          isActive,
                          baseClass: styles.profile__linkSelect,
                          activeClass: styles.profile__linkSelectMobileActive,
                        })
                      }
                    >
                      Settings
                    </NavLink>
                  </li>
                </ul>
              </nav>
            )}
          </article>
        )}

        {/* Desktop navigation */}
        <nav className={styles.profile__navSelectDesktop}>
          <ul className={styles.profile__listSelect}>
            <li className={styles.profile__itemSelect}>
              <NavLink
                to="/profile"
                end
                className={({ isActive }) =>
                  getClassLink({
                    isActive,
                    baseClass: styles.profile__linkSelect,
                    activeClass: styles.profile__linkSelectActive,
                  })
                }
              >
                Profile
              </NavLink>
            </li>
            <li className={styles.profile__itemSelect}>
              <NavLink
                to="/profile/reviews"
                className={({ isActive }) =>
                  getClassLink({
                    isActive,
                    baseClass: styles.profile__linkSelect,
                    activeClass: styles.profile__linkSelectActive,
                  })
                }
              >
                Reviews
              </NavLink>
            </li>
            <li className={styles.profile__itemSelect}>
              <NavLink
                to="/profile/history"
                end
                className={({ isActive }) =>
                  getClassLink({
                    isActive,
                    baseClass: styles.profile__linkSelect,
                    activeClass: styles.profile__linkSelectActive,
                  })
                }
              >
                History
              </NavLink>
            </li>
            <li className={styles.profile__itemSelect}>
              <NavLink
                to="/profile/settings"
                end
                className={({ isActive }) =>
                  getClassLink({
                    isActive,
                    baseClass: styles.profile__linkSelect,
                    activeClass: styles.profile__linkSelectActive,
                  })
                }
              >
                Settings
              </NavLink>
            </li>
          </ul>
        </nav>

        {/* Account info */}
        {isLoading ? (
          <ProfileAccountSkeleton />
        ) : (
          <article className={styles.profile__accountInfo}>
            {activeUser?.avatar_url ? (
              <img
                src={activeUser.avatar_url}
                srcSet={`${AvatarAll} 640w, ${AvatarAll} 1200w`}
                sizes="(max-width: 640px) 100vw, 1200px"
                alt="User avatar"
                className={styles.profile__img}
              />
            ) : (
              <img
                src={AvatarMobile}
                srcSet={`${AvatarAll} 640w, ${AvatarAll} 1200w`}
                sizes="(max-width: 640px) 100vw, 1200px"
                alt="User avatar"
                className={styles.profile__img}
              />
            )}

            <div className={styles.profile__acoountWprapper}>
              <p className={styles.profile__accountName}>
                <span>{activeUser?.firstName}</span>{' '}
                <span>{activeUser?.lastName}</span>
              </p>
              <p className={styles.profile__accountEmail}>
                {activeUser?.email}
              </p>
              <button className={styles.profile__changePhoto}>
                Change photo
              </button>
            </div>
          </article>
        )}
      </section>

      <Outlet />
    </main>
  );
};
