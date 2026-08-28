'use client';

import {
  CButton,
  CModal,
  CModalBody,
  CModalFooter,
  CModalHeader,
  CModalTitle,
} from '@coreui/react';

interface ConfirmDialogProps {
  visible: boolean;
  title?: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  visible,
  title = 'Confirmação',
  message,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <CModal visible={visible} onClose={onCancel} alignment="center">
      <CModalHeader>
        <CModalTitle>{title}</CModalTitle>
      </CModalHeader>
      <CModalBody>{message}</CModalBody>
      <CModalFooter>
        <CButton size="sm" color="danger" onClick={onCancel}>
          Cancelar
        </CButton>
        <CButton size="sm" color="success" onClick={onConfirm}>
          Confirmar
        </CButton>
      </CModalFooter>
    </CModal>
  );
}
