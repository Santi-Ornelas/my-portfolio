import Page from '../components/Page';
import Button from '../components/Button';
import { notFound } from '../content';

export default function NotFound() {
  return (
    <Page meta={notFound.meta} heading={notFound.heading}>
      <Button to="/">{notFound.cta}</Button>
    </Page>
  );
}
