import { findNavLabel } from '@/lib/nav';
import { EmConstrucao } from '@/components/EmConstrucao';

export default async function EmConstrucaoPage({
  params,
}: {
  params: Promise<{ modulo: string }>;
}) {
  const { modulo } = await params;
  const title = findNavLabel(`/app/em-construcao/${modulo}`) ?? 'Módulo';

  return <EmConstrucao title={title} />;
}
