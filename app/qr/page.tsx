import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "QR-kód | Katalin & Zsombor",
};

export default function QrPage() {
  return (
    <main className="qr-page">
      <section className="qr-panel" aria-labelledby="qr-title">
        <p className="section-kicker">Save the date</p>
        <h1 id="qr-title">Katalin &amp; Zsombor</h1>
        <p className="qr-date">2027. augusztus 14. · Esztergom</p>
        <Image
          src="/qr-birokovacs.svg"
          alt="QR-kód a kezdőoldal megnyitásához"
          className="qr-code"
          width={330}
          height={330}
          priority
        />
        <p className="qr-caption">QR-kód a kezdőoldalhoz</p>
      </section>
    </main>
  );
}
