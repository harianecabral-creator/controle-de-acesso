import { notFound } from 'next/navigation';
import { getResource } from '@/lib/resources';
import { ResourceForm } from '@/components/ResourceForm';

export default async function ResourceEditPage({
  params,
}: {
  params: Promise<{ resource: string; id: string }>;
}) {
  const { resource: slug, id } = await params;
  const resource = getResource(slug);

  if (!resource) {
    notFound();
  }

  return <ResourceForm resource={resource} id={id} />;
}
