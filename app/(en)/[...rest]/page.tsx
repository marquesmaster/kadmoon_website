import { notFound } from 'next/navigation';

// With two root layouts (English and French) there is no global not-found
// page, so every unknown address lands here and shows the 404 page.
export default function UnknownPage() {
  notFound();
}
