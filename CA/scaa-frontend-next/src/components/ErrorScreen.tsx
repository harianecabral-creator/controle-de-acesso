'use client';

import { CButton, CCol, CContainer, CFormInput, CInputGroup, CInputGroupText, CRow } from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilMagnifyingGlass } from '@coreui/icons';

interface ErrorScreenProps {
  code: string;
  title: string;
  message: string;
}

export function ErrorScreen({ code, title, message }: ErrorScreenProps) {
  return (
    <div className="min-vh-100 d-flex align-items-center">
      <CContainer>
        <CRow className="justify-content-center">
          <CCol md={6}>
            <div className="clearfix mb-3">
              <h1 className="float-start display-3 me-4">{code}</h1>
              <h4 className="pt-3">{title}</h4>
              <p className="text-body-secondary">{message}</p>
            </div>
            <CInputGroup>
              <CInputGroupText>
                <CIcon icon={cilMagnifyingGlass} />
              </CInputGroupText>
              <CFormInput placeholder="O que está a procurar?" />
              <CButton color="info">Pesquisar</CButton>
            </CInputGroup>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  );
}
