import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient, Paginated } from './api-client';
import { ResourceConfig } from './resources';

export interface ResourceRecord {
  id: string;
  [key: string]: unknown;
}

export function useResourceList(
  resource: ResourceConfig,
  page: number,
  search: string,
  pageSize: number = 10,
) {
  return useQuery({
    queryKey: [resource.slug, 'list', page, search, pageSize],
    queryFn: async () => {
      const { data } = await apiClient.get<Paginated<ResourceRecord>>(
        `/${resource.apiPath}`,
        { params: { page, pageSize, search } },
      );
      return data;
    },
  });
}

export function useResourceOne(resource: ResourceConfig, id: string) {
  return useQuery({
    queryKey: [resource.slug, 'one', id],
    queryFn: async () => {
      const { data } = await apiClient.get<ResourceRecord>(
        `/${resource.apiPath}/${id}`,
      );
      return data;
    },
    enabled: !!id,
  });
}

export function useCreateResource(resource: ResourceConfig) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: Record<string, unknown>) => {
      const { data } = await apiClient.post(`/${resource.apiPath}`, payload);
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: [resource.slug] });
    },
  });
}

export function useUpdateResource(resource: ResourceConfig) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      payload,
    }: {
      id: string;
      payload: Record<string, unknown>;
    }) => {
      const { data } = await apiClient.patch(
        `/${resource.apiPath}/${id}`,
        payload,
      );
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: [resource.slug] });
    },
  });
}

export function useDeleteResource(resource: ResourceConfig) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { data } = await apiClient.delete(`/${resource.apiPath}/${id}`);
      return data;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: [resource.slug] });
    },
  });
}
