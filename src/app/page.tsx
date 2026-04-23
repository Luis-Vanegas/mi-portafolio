import HomePage from "./HomePage";

/**
 * Root page — Server Component.
 * Delegates the interactive scrollytelling experience to the HomePage client component.
 *
 * This separation follows the RSC boundary pattern:
 * - page.tsx (Server) → handles metadata, static content, data fetching
 * - HomePage.tsx (Client) → handles scroll state, animations, interactivity
 */
export default function Page() {
  return <HomePage />;
}
