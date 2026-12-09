import { redirect } from 'next/navigation';

/** Redirects the root route to the problems practice list. */
export default function HomePage() {
  redirect('/practice');
}
