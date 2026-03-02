import { IMaskInput } from 'react-imask';

import styles from './UserProfile.module.scss';

//eslint-disable-next-line
import ArrowDown from '../../../../assets/icons/form-icons-validation/arrow-down.svg';
import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../../../store/hooks';
import { updateProfile } from '../../../../store/UsersSlice';

const countries = [
  'Ukraine',
  'Poland',
  'Germany',
  'France',
  'Spain',
  'Italy',
  'United Kingdom',
  'United States',
];

export const UserProfile = () => {
  const [isLoading, setIsLoading] = useState(true);
  const { users, activeUserId } = useAppSelector(state => state.users);
  const dispatch = useAppDispatch();
  const activeUser = users.find(u => u.id === activeUserId);
  const [phoneValue, setPhoneValue] = useState(activeUser?.phone);
  const [emailValue, setEmailValue] = useState(activeUser?.email);
  const [passwordValue, setPasswordValue] = useState(activeUser?.password);

  const [isEditingPhone, setIsEditingPhone] = useState({
    phone: false,
    email: false,
    password: false,
  });
  const [errors, setErrors] = useState({
    phone: '',
    email: '',
    password: '',
  });

  const validateEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regex.test(email)) {
      return 'Invalid email format';
    }

    return '';
  };

  const validatePassword = (password: string) => {
    if (password.length < 8) {
      return 'Password must be at least 8 characters';
    }

    if (!/[A-Z]/.test(password)) {
      return 'Password must contain at least one uppercase letter';
    }

    if (!/\d/.test(password)) {
      return 'Password must contain at least one number';
    }

    return '';
  };

  const validatePhone = (phone: string) => {
    const cleaned = phone.replace(/\D/g, '');

    if (cleaned.length !== 12) {
      return 'Phone number must contain 9 digits after +380';
    }

    if (!cleaned.startsWith('380')) {
      return 'Phone must start with 380';
    }

    return '';
  };

  const handleSave = () => {
    const phoneError = phoneValue ? validatePhone(phoneValue) : '';
    const emailError = emailValue ? validateEmail(emailValue) : '';
    const passwordError = passwordValue ? validatePassword(passwordValue) : '';

    setErrors({
      phone: phoneError,
      email: emailError,
      password: passwordError,
    });

    if (phoneError || emailError || passwordError) {
      return;
    }

    if (!activeUser) {
      return;
    }

    dispatch(
      updateProfile({
        id: activeUser.id as number,
        data: {
          phone: phoneValue,
          email: emailValue,
          password: passwordValue,
        },
      }),
    );

    setTimeout(() => {
      setIsLoading(true);
    }, 300);
  };

  const formatPhoneUA = (phone: string) => {
    const cleaned = phone.replace(/\D/g, '');

    if (cleaned.length !== 9) {
      return '+380';
    }

    return `+380 ${cleaned.slice(0, 3)} ${cleaned.slice(3, 5)} ${cleaned.slice(5, 7)} ${cleaned.slice(7, 9)}`;
  };

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 300);
  }, [isLoading]);

  return (
    <>
      <form className={styles.user}>
        <fieldset className={styles.user__fieldset}>
          <p className={styles.user__legend}>Your data</p>

          <div className={styles.user__fieldWrapper}>
            <label className={styles.user__label} htmlFor="firstName">
              First name
            </label>
            {isLoading ? (
              <div className={styles.user__inputSkeleton}></div>
            ) : (
              <input
                type="text"
                id="firstName"
                className={styles.user__input}
                defaultValue={activeUser?.firstName}
              />
            )}
          </div>

          <div className={styles.user__fieldWrapper}>
            <label className={styles.user__label} htmlFor="lastName">
              Last name
            </label>
            {isLoading ? (
              <div className={styles.user__inputSkeleton}></div>
            ) : (
              <input
                type="text"
                id="lastName"
                className={styles.user__input}
                defaultValue={activeUser?.lastName}
              />
            )}
          </div>

          <div className={styles.user__fieldWrapper}>
            <label className={styles.user__label} htmlFor="phone">
              Phone number
            </label>
            <div className={styles.user__phone}>
              {isLoading ? (
                <div className={styles.user__inputSkeletonSpec}></div>
              ) : isEditingPhone.phone ? (
                <IMaskInput
                  value={phoneValue || ''}
                  mask="+{380} 000 00 00 00"
                  unmask={true}
                  lazy={true}
                  className={styles.user__input}
                  placeholder="+380"
                  onAccept={value => {
                    setPhoneValue(value);
                    // if (!activeUser) {
                    //   return;
                    // }
                    // dispatch(
                    //   updateProfile({
                    //     id: activeUser.id as number,
                    //     data: { phone: value },
                    //   }),
                    // );
                  }}
                />
              ) : (
                <div className={styles.user__inputText}>
                  {phoneValue ? formatPhoneUA(phoneValue.slice(3)) : `+380`}
                </div>
              )}
              <button
                type="button"
                className={styles.user__changeBtn}
                aria-label="Change phone number"
                onClick={() =>
                  setIsEditingPhone(prev => ({ ...prev, phone: !prev.phone }))
                }
              >
                {isEditingPhone.phone ? 'Save' : 'Change number'}
              </button>
            </div>
            {errors.phone && (
              <p className={styles.user__error}>{errors.phone}</p>
            )}
          </div>
        </fieldset>

        <fieldset className={styles.user__fieldset}>
          <p className={styles.user__legend}>Account details</p>

          <div className={styles.user__fieldWrapper}>
            <label className={styles.user__label} htmlFor="email">
              E-mail
            </label>
            <div className={styles.user__phone}>
              {isLoading ? (
                <div className={styles.user__inputSkeletonSpec}></div>
              ) : isEditingPhone.email ? (
                <input
                  type="email"
                  id="email"
                  className={styles.user__input}
                  value={emailValue}
                  onChange={event => setEmailValue(event.target.value)}
                />
              ) : (
                <div className={styles.user__inputText}>{emailValue}</div>
              )}
              <button
                type="button"
                className={styles.user__changeBtn}
                aria-label="Change e-mail"
                onClick={() =>
                  setIsEditingPhone(prev => ({ ...prev, email: !prev.email }))
                }
              >
                {isEditingPhone.email ? 'Save' : ' Change e-mail'}
              </button>
            </div>
            {errors.email && (
              <p className={styles.user__error}>{errors.email}</p>
            )}
          </div>

          <div className={styles.user__fieldWrapper}>
            <label className={styles.user__label} htmlFor="password">
              Password
            </label>
            <div className={styles.user__phone}>
              {isLoading ? (
                <div className={styles.user__inputSkeletonSpec}></div>
              ) : (
                <input
                  type="password"
                  id="password"
                  className={styles.user__input}
                  defaultValue="********"
                  onChange={event => setPasswordValue(event.target.value)}
                />
              )}
              <button
                type="button"
                className={styles.user__changeBtn}
                aria-label="Change password"
                onClick={() =>
                  setIsEditingPhone(prev => ({
                    ...prev,
                    password: !prev.password,
                  }))
                }
              >
                {isEditingPhone.password ? 'Save' : 'Change password'}
              </button>
            </div>
            {errors.password && (
              <p className={styles.user__error}>{errors.password}</p>
            )}
          </div>
          <div className={styles.user__fieldWrapper}>
            <label className={styles.user__label} htmlFor="country">
              Country/region
            </label>

            {isLoading ? (
              <div className={styles.user__inputSkeleton}></div>
            ) : (
              <div className={styles.user__wrapper}>
                <button
                  type="button"
                  id="country"
                  role="combobox"
                  aria-controls="country-listbox"
                  aria-haspopup="listbox"
                  className={styles.user__countryBtn}
                >
                  {activeUser?.country}
                  <img src={ArrowDown} alt="" aria-hidden="true" />
                </button>

                {false && (
                  <ul
                    id="country-listbox"
                    role="listbox"
                    className={styles.user__list}
                  >
                    {countries.map(country => (
                      <li
                        key={country}
                        role="option"
                        tabIndex={0}
                        className={styles.user__item}
                      >
                        {country}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </fieldset>
      </form>

      <div className={styles.user__bottom}>
        <div className={styles.user__twoFactor}>
          <div className={styles.user__twoFactorText}>
            <p className={styles.user__twoFactorTitle}>
              Two-factor authentication
            </p>
            <p className={styles.user__twoFactorDescription}>
              Add an extra layer of security to your account by requiring a
              verification code in addition to your password
            </p>
          </div>

          <label className={styles.user__switch}>
            <input
              type="checkbox"
              className={styles.user__checkbox}
              aria-checked="false"
            />
            <span
              className={`${styles.user__slider} ${styles.user__round}`}
            ></span>
          </label>
        </div>

        <button className={styles.user__saveBtn} onClick={handleSave}>
          Save changes
        </button>
      </div>
    </>
  );
};
