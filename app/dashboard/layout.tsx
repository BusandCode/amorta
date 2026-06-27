import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { NavBar } from "../components/nav-bar"

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-paper">
      <NavBar name={session.user.name ?? "Borrower"} role={session.user.role} />
      <main className="mx-auto max-w-5xl px-6 py-10">{children}</main>
    </div>
  );
}