import { request } from './apiServices';

import { ExampleCafesType } from '../types/serviceTypes/example-cafes.type';
import { CafeDetail } from '../types/serviceTypes/example-cafe-details.type';

export const cafeServices = {
  list: (params?: Record<string, string>) => {
    const newParams = params
      ? '?' + new URLSearchParams(params).toString()
      : '';

    return request<ExampleCafesType>(`/exampleCafes.json${newParams}`);
  },
  detail: () => {
    return request<CafeDetail>('/exampleCafeDetails.json');
  },
};
