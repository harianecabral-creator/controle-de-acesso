'use client';

import { CFormSelect, CPagination, CPaginationItem } from '@coreui/react';

interface TableFooterProps {
  page: number;
  pageSize: number;
  total: number;
  lastPage: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
}

export function TableFooter({
  page,
  pageSize,
  total,
  lastPage,
  onPageChange,
  onPageSizeChange,
}: TableFooterProps) {
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);

  const pages = Array.from({ length: lastPage }, (_, i) => i + 1);

  return (
    <div className="row mt-3 align-items-center">
      <div className="col-md-6">
        {lastPage > 1 && (
          <CPagination size="sm">
            <CPaginationItem
              disabled={page === 1}
              style={{ cursor: 'pointer' }}
              onClick={() => onPageChange(page - 1)}
            >
              &lsaquo;
            </CPaginationItem>
            {pages.map((p) => (
              <CPaginationItem
                key={p}
                active={p === page}
                style={{ cursor: 'pointer' }}
                onClick={() => onPageChange(p)}
              >
                {p}
              </CPaginationItem>
            ))}
            <CPaginationItem
              disabled={page === lastPage}
              style={{ cursor: 'pointer' }}
              onClick={() => onPageChange(page + 1)}
            >
              &rsaquo;
            </CPaginationItem>
          </CPagination>
        )}
      </div>
      <div className="col-md-6 d-flex justify-content-end align-items-center">
        <CFormSelect
          size="sm"
          className="fw-bold me-4 border-0 bg-light"
          style={{ width: 75 }}
          value={pageSize}
          onChange={(e) => onPageSizeChange(Number(e.target.value))}
        >
          {[5, 10, 20, 30, 50, 100].map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </CFormSelect>
        <span className="text-body-secondary">
          Exibindo {from} - {to} de {total} registos
        </span>
      </div>
    </div>
  );
}
