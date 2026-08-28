import { ErrorScreen } from '@/components/ErrorScreen';

export default function NotFound() {
  return (
    <ErrorScreen
      code="404"
      title="Oops! Está perdido."
      message="A página que procura não foi encontrada."
    />
  );
}
