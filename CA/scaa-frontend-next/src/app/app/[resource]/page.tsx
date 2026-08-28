import { notFound } from 'next/navigation';
import { getResource } from '@/lib/resources';
import { ResourceList } from '@/components/ResourceList';

export default async function ResourceListPage({
  params,
}: {
  params: Promise<{ resource: string }>;
}) {
  const { resource: slug } = await params;
  const resource = getResource(slug);

  if (!resource) {
    notFound();
  }

  return <ResourceList resource={resource} />;
}
