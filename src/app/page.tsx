import { redirect } from "next/navigation";

/** Redirect root to the main billing/register screen */
export default function HomePage() {
  redirect("/register");
}
