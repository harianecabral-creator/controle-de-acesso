'use client';

import { useState } from 'react';
import {
  CButton,
  CForm,
  CFormLabel,
  CFormTextarea,
  CFormInput,
  CModal,
  CModalBody,
  CModalFooter,
  CModalHeader,
  CModalTitle,
} from '@coreui/react';

interface TestSmsDialogProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (values: { message: string; destNumber: string }) => void;
}

export function TestSmsDialog({ visible, onClose, onSubmit }: TestSmsDialogProps) {
  const [message, setMessage] = useState('');
  const [destNumber, setDestNumber] = useState('');

  return (
    <CModal visible={visible} onClose={onClose} alignment="center">
      <CModalHeader>
        <CModalTitle>Testar Conexão</CModalTitle>
      </CModalHeader>
      <CModalBody>
        <CForm>
          <div className="mb-3">
            <CFormLabel htmlFor="destNumber">Número de destino</CFormLabel>
            <CFormInput
              id="destNumber"
              value={destNumber}
              onChange={(e) => setDestNumber(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <CFormLabel htmlFor="message">Mensagem</CFormLabel>
            <CFormTextarea
              id="message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </div>
        </CForm>
      </CModalBody>
      <CModalFooter>
        <CButton color="secondary" onClick={onClose}>
          Cancelar
        </CButton>
        <CButton
          color="primary"
          disabled={!message || !destNumber}
          onClick={() => {
            onSubmit({ message, destNumber });
            setMessage('');
            setDestNumber('');
          }}
        >
          Enviar teste
        </CButton>
      </CModalFooter>
    </CModal>
  );
}
