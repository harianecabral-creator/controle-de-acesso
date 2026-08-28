'use client';

import { ErrorScreen } from '@/components/ErrorScreen';

export default function Error() {
  return (
    <ErrorScreen
      code="500"
      title="Houston, temos um problema!"
      message="A página que procura está temporariamente indisponível."
    />
  );
}
