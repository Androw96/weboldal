import type { Metadata } from "next";
import AdminResponses from "./AdminResponses";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin | Katalin & Zsombor",
};

export default function AdminPage() {
  return (
    <main className="admin-page">
      <section className="admin-hero">
        <p className="section-kicker">Admin</p>
        <h1>Visszajelzések</h1>
        <p>
          Itt láthatók a szállásigényre beérkezett válaszok. A lista jelszóval
          védett, a vendégek számára nem jelenik meg.
        </p>
      </section>
      <AdminResponses />
    </main>
  );
}

