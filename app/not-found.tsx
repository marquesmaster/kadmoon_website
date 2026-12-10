import { Button, Container, Eyebrow, Heading, Lead } from '@/components/ui';

export default function NotFound() {
  return (
    <Container className="py-28 md:py-40">
      <Eyebrow>Error 404</Eyebrow>
      <Heading as="h1" size="lg" className="mt-5">
        Page not found
      </Heading>
      <Lead className="mt-6 max-w-xl">The address may have changed or the page no longer exists.</Lead>
      <div className="mt-9 flex flex-wrap gap-4">
        <Button href="/">Go to the home page</Button>
        <Button href="/services" variant="ghost">
          See what we build
        </Button>
      </div>
    </Container>
  );
}
