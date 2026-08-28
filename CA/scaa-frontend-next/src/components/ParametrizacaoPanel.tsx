'use client';

import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  CAlert,
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CFormTextarea,
  CListGroup,
  CListGroupItem,
  CSpinner,
} from '@coreui/react';
import { apiClient } from '@/lib/api-client';
import { ConfirmDialog } from './ConfirmDialog';

interface CollectionInfo {
  name: string;
}

export function ParametrizacaoPanel() {
  const queryClient = useQueryClient();
  const [commandText, setCommandText] = useState('{\n  "count": "topicos"\n}');
  const [result, setResult] = useState<string | null>(null);
  const [confirmDrop, setConfirmDrop] = useState<string | null>(null);

  const collections = useQuery({
    queryKey: ['parametrizacao', 'collections'],
    queryFn: async () => {
      const { data } = await apiClient.get<CollectionInfo[]>(
        '/configuracao/parametrizacao',
      );
      return data;
    },
  });

  const runCommand = useMutation({
    mutationFn: async (command: unknown) => {
      const { data } = await apiClient.post('/configuracao/parametrizacao', {
        command,
      });
      return data;
    },
    onSuccess: (data) => setResult(JSON.stringify(data, null, 2)),
    onError: () => setResult('Erro ao executar o comando.'),
  });

  const dropCollection = useMutation({
    mutationFn: async (name: string) => {
      const { data } = await apiClient.delete(
        `/configuracao/parametrizacao/${name}`,
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: ['parametrizacao', 'collections'],
      });
    },
  });

  return (
    <div className="d-flex flex-column gap-4">
      <CAlert color="warning">
        Esta área executa comandos diretamente na base de dados MongoDB.
        Utilize com cuidado — ações como eliminar uma coleção são
        irreversíveis.
      </CAlert>

      <CCard>
        <CCardHeader>
          <strong>Coleções</strong>
        </CCardHeader>
        <CCardBody>
          {collections.isLoading ? (
            <CSpinner />
          ) : (
            <CListGroup>
              {collections.data?.map((c) => (
                <CListGroupItem
                  key={c.name}
                  className="d-flex justify-content-between align-items-center"
                >
                  {c.name}
                  <CButton
                    size="sm"
                    color="danger"
                    variant="outline"
                    onClick={() => setConfirmDrop(c.name)}
                  >
                    Eliminar coleção
                  </CButton>
                </CListGroupItem>
              ))}
            </CListGroup>
          )}

          <ConfirmDialog
            visible={!!confirmDrop}
            title="Eliminar coleção"
            message={`Eliminar definitivamente a coleção "${confirmDrop}"? Esta ação é irreversível.`}
            onCancel={() => setConfirmDrop(null)}
            onConfirm={() => {
              if (confirmDrop) dropCollection.mutate(confirmDrop);
              setConfirmDrop(null);
            }}
          />
        </CCardBody>
      </CCard>

      <CCard>
        <CCardHeader>
          <strong>Executar comando MongoDB</strong>
        </CCardHeader>
        <CCardBody>
          <CFormTextarea
            rows={6}
            value={commandText}
            onChange={(e) => setCommandText(e.target.value)}
            className="mb-3 font-monospace"
          />
          <CButton
            color="primary"
            onClick={() => {
              try {
                const parsed = JSON.parse(commandText);
                runCommand.mutate(parsed);
              } catch {
                setResult('JSON inválido.');
              }
            }}
            disabled={runCommand.isPending}
          >
            Executar
          </CButton>

          {result && (
            <pre className="mt-3 bg-light p-3 rounded">{result}</pre>
          )}
        </CCardBody>
      </CCard>
    </div>
  );
}
