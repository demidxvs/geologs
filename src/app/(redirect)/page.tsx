import Link from "next/link";

export default function RootPage() {
  return (
    <main className="redirect-page">
      <meta httpEquiv="refresh" content="0;url=/lv/" />
      <h1>GEOLOGS.LV</h1>
      <p>
        <Link href="/lv/">Turpināt latviski</Link>
      </p>
    </main>
  );
}
