'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  CAlert,
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CFormInput,
  CSpinner,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
} from '@coreui/react';
import { ResourceConfig } from '@/lib/resources';
import { useDeleteResource, useResourceList } from '@/lib/use-resource';
import { ConfirmDialog } from './ConfirmDialog';
import { TableFooter } from './TableFooter';

function formatValue(value: unknown) {
  if (typeof value === 'boolean') return value ? 'Sim' : 'Não';
  if (value === null || value === undefined) return '';
  return String(value);
}

export function ResourceList({ resource }: { resource: ResourceConfig }) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState('');
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const { data, isLoading, isError } = useResourceList(resource, page, search, pageSize);
  const deleteMutation = useDeleteResource(resource);

  return (
    <CCard>
      <CCardHeader className="d-flex justify-content-between align-items-center">
        <strong>{resource.title}</strong>
        <Link href={`/app/${resource.slug}/novo`}>
          <CButton color="primary" size="sm">
            Novo
          </CButton>
        </Link>
      </CCardHeader>
      <CCardBody>
        {resource.searchable && (
          <CFormInput
            className="mb-3"
            placeholder="Pesquisar..."
            value={search}
            onChange={(e) => {
              setPage(1);
              setSearch(e.target.value);
            }}
          />
        )}

        {isError && <CAlert color="danger">Falha ao carregar os dados.</CAlert>}

        {isLoading ? (
          <CSpinner />
        ) : (
          <>
            <CTable hover responsive>
              <CTableHead>
                <CTableRow>
                  {resource.columns.map((col) => (
                    <CTableHeaderCell key={col.key}>{col.label}</CTableHeaderCell>
                  ))}
                  <CTableHeaderCell>Ações</CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                {data?.data.map((item) => (
                  <CTableRow key={item.id}>
                    {resource.columns.map((col) => (
                      <CTableDataCell key={col.key}>
                        {formatValue(item[col.key])}
                      </CTableDataCell>
                    ))}
                    <CTableDataCell>
                      <Link href={`/app/${resource.slug}/${item.id}`}>
                        <CButton size="sm" color="info" variant="outline" className="me-2">
                          Editar
                        </CButton>
                      </Link>
                      <CButton
                        size="sm"
                        color="danger"
                        variant="outline"
                        onClick={() => setConfirmId(item.id)}
                      >
                        Eliminar
                      </CButton>
                    </CTableDataCell>
                  </CTableRow>
                ))}
                {data?.data.length === 0 && (
                  <CTableRow>
                    <CTableDataCell colSpan={resource.columns.length + 1}>
                      Nenhum registo encontrado.
                    </CTableDataCell>
                  </CTableRow>
                )}
              </CTableBody>
            </CTable>

            {data && (
              <TableFooter
                page={page}
                pageSize={pageSize}
                total={data.total}
                lastPage={data.lastPage}
                onPageChange={setPage}
                onPageSizeChange={(size) => {
                  setPageSize(size);
                  setPage(1);
                }}
              />
            )}
          </>
        )}

        <ConfirmDialog
          visible={!!confirmId}
          title="Eliminar registo"
          message="Confirma a eliminação deste registo?"
          onCancel={() => setConfirmId(null)}
          onConfirm={() => {
            if (confirmId) deleteMutation.mutate(confirmId);
            setConfirmId(null);
          }}
        />
      </CCardBody>
    </CCard>
  );
}
