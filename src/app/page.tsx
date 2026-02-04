import { redirect } from 'next/navigation';

export default function Home() {
  // For this prototype, we'll redirect to the login page.
  // In a real app, you'd check for an active session and redirect
  // to the dashboard if the user is already logged in.
  redirect('/login');
}
