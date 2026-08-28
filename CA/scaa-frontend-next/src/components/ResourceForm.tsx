'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import {
  CAlert,
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CForm,
  CFormCheck,
  CFormInput,
  CFormLabel,
} from '@coreui/react';
import { apiClient } from '@/lib/api-client';
import { ResourceConfig } from '@/lib/resources';
import {
  useCreateResource,
  useResourceOne,
  useUpdateResource,
} from '@/lib/use-resource';
import { TestSmsDialog } from './TestSmsDialog';

interface ResourceFormProps {
  resource: ResourceConfig;
  id?: string;
}

function buildDefaultValues(resource: ResourceConfig) {
  const values: Record<string, unknown> = {};
  for (const field of resource.fields) {
    values[field.name] = field.type === 'checkbox' ? false : '';
  }
  return values;
}

export function ResourceForm({ resource, id }: ResourceFormProps) {
  const router = useRouter();
  const isEdit = !!id;

  const existing = useResourceOne(resource, id ?? '');
  const createMutation = useCreateResource(resource);
  const updateMutation = useUpdateResource(resource);

  const [testResult, setTestResult] = useState<{ ok: boolean; message: string } | null>(null);
  const [testing, setTesting] = useState(false);
  const [smsDialogOpen, setSmsDialogOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    getValues,
    formState: { errors },
  } = useForm<Record<string, unknown>>({
    defaultValues: buildDefaultValues(resource),
  });

  async function runTest(path: string) {
    setTesting(true);
    setTestResult(null);
    try {
      const values = getValues();
      const payload: Record<string, unknown> = {};
      for (const field of resource.fields) {
        const raw = values[field.name];
        payload[field.name] =
          field.type === 'number' ? Number(raw) : field.type === 'checkbox' ? !!raw : raw;
      }
      await apiClient.post(`/${resource.apiPath}/${path}`, payload);
      setTestResult({ ok: true, message: 'Teste concluído com sucesso.' });
    } catch {
      setTestResult({ ok: false, message: 'Teste falhou.' });
    } finally {
      setTesting(false);
    }
  }

  useEffect(() => {
    if (existing.data) {
      reset(existing.data);
    }
  }, [existing.data, reset]);

  async function runSmsTest(values: { message: string; destNumber: string }) {
    setSmsDialogOpen(false);
    setTesting(true);
    setTestResult(null);
    try {
      const form = getValues();
      await apiClient.post(`/${resource.apiPath}/test`, {
        accountSID: form.accountSID,
        authToken: form.authToken,
        numberPhone: form.numberPhone,
        ...values,
      });
      setTestResult({ ok: true, message: 'SMS de teste enviado com sucesso.' });
    } catch {
      setTestResult({ ok: false, message: 'Falha ao enviar o SMS de teste.' });
    } finally {
      setTesting(false);
    }
  }

  const mutation = isEdit ? updateMutation : createMutation;

  const onSubmit = handleSubmit((values) => {
    const payload: Record<string, unknown> = {};
    for (const field of resource.fields) {
      const raw = values[field.name];
      payload[field.name] =
        field.type === 'number' ? Number(raw) : field.type === 'checkbox' ? !!raw : raw;
    }

    const onDone = () => router.push(`/app/${resource.slug}`);

    if (isEdit) {
      updateMutation.mutate({ id: id!, payload }, { onSuccess: onDone });
    } else {
      createMutation.mutate(payload, { onSuccess: onDone });
    }
  });

  return (
    <CCard>
      <CCardHeader>
        <strong>
          {isEdit ? `Editar ${resource.singularTitle}` : `Novo ${resource.singularTitle}`}
        </strong>
      </CCardHeader>
      <CCardBody>
        {mutation.isError && (
          <CAlert color="danger">Operação falhou. Verifique os dados.</CAlert>
        )}

        <CForm onSubmit={onSubmit}>
          {resource.fields.map((field) => (
            <div className="mb-3" key={field.name}>
              {field.type === 'checkbox' ? (
                <CFormCheck
                  id={field.name}
                  label={field.label}
                  {...register(field.name)}
                />
              ) : (
                <>
                  <CFormLabel htmlFor={field.name}>{field.label}</CFormLabel>
                  <CFormInput
                    id={field.name}
                    type={field.type === 'password' ? 'password' : field.type === 'number' ? 'number' : 'text'}
                    step={field.type === 'number' ? 'any' : undefined}
                    invalid={!!errors[field.name]}
                    {...register(field.name, { required: field.required })}
                  />
                  {errors[field.name] && (
                    <div className="text-danger small mt-1">Campo obrigatório</div>
                  )}
                </>
              )}
            </div>
          ))}

          <CButton type="submit" color="primary" disabled={mutation.isPending}>
            Guardar
          </CButton>{' '}
          <CButton color="secondary" variant="outline" onClick={() => router.push(`/app/${resource.slug}`)}>
            Cancelar
          </CButton>
          {resource.testActions?.map((action) => (
            <CButton
              key={action.path}
              type="button"
              color="info"
              variant="outline"
              className="ms-2"
              disabled={testing}
              onClick={() => runTest(action.path)}
            >
              {action.label}
            </CButton>
          ))}
          {resource.smsTestDialog && (
            <CButton
              type="button"
              color="info"
              variant="outline"
              className="ms-2"
              disabled={testing}
              onClick={() => setSmsDialogOpen(true)}
            >
              Testar conexão
            </CButton>
          )}
        </CForm>

        {testResult && (
          <CAlert color={testResult.ok ? 'success' : 'danger'} className="mt-3">
            {testResult.message}
          </CAlert>
        )}
      </CCardBody>

      {resource.smsTestDialog && (
        <TestSmsDialog
          visible={smsDialogOpen}
          onClose={() => setSmsDialogOpen(false)}
          onSubmit={runSmsTest}
        />
      )}
    </CCard>
  );
}
