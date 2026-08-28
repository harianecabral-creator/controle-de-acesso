'use client';

import { CAlert, CCard, CCardBody, CCardHeader } from '@coreui/react';

export function EmConstrucao({ title }: { title: string }) {
  return (
    <CCard>
      <CCardHeader>
        <strong>{title}</strong>
      </CCardHeader>
      <CCardBody>
        <CAlert color="info" className="mb-0">
          Este módulo ainda não foi implementado. Ele existia apenas como item de
          menu no sistema anterior (Angular), sem tela nem backend por trás.
        </CAlert>
      </CCardBody>
    </CCard>
  );
}
