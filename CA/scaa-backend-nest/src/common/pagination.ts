export interface PaginationQuery {
  page?: string;
  pageSize?: string;
  search?: string;
}

export interface PaginatedResult<T> {
  total: number;
  perPage: number;
  page: number;
  lastPage: number;
  data: T[];
}

export function parsePagination(qs: PaginationQuery) {
  const page = Math.max(1, parseInt(qs.page ?? '1', 10) || 1);
  const pageSize = Math.max(1, parseInt(qs.pageSize ?? '10', 10) || 10);
  const search = qs.search ?? '';

  return {
    page,
    pageSize,
    search,
    skip: (page - 1) * pageSize,
    take: pageSize,
  };
}

export function buildPaginatedResult<T>(
  data: T[],
  total: number,
  page: number,
  pageSize: number,
): PaginatedResult<T> {
  return {
    total,
    perPage: pageSize,
    page,
    lastPage: Math.max(1, Math.ceil(total / pageSize)),
    data,
  };
}
