import axios from 'axios';

export const apiClient = axios.create({
  baseURL: '/api/backend',
});

export interface Paginated<T> {
  total: number;
  perPage: number;
  page: number;
  lastPage: number;
  data: T[];
}
