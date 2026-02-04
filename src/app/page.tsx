import { redirect } from 'next/navigation';

export default function Home() {
  // For this prototype, we'll redirect to the dashboard page.
  // In a real app, you'd check for an active session and redirect
  // to the dashboard if the user is already logged in, or to login if not.
  redirect('/dashboard');
}
