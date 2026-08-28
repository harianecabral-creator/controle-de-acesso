import { notFound } from 'next/navigation';
import { getResource } from '@/lib/resources';
import { ResourceForm } from '@/components/ResourceForm';

export default async function ResourceCreatePage({
  params,
}: {
  params: Promise<{ resource: string }>;
}) {
  const { resource: slug } = await params;
  const resource = getResource(slug);

  if (!resource) {
    notFound();
  }

  return <ResourceForm resource={resource} />;
}
