import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="ap-page ap-auth">
      <div className="ap-empty" style={{ maxWidth: 520 }}>
        <p className="ap-eyebrow">Erreur 404</p>
        <h1 className="ap-h2">Page introuvable.</h1>
        <p className="ap-lead ap-lead-sm" style={{ textAlign: 'center' }}>Le lien est peut-être incorrect ou la page a été déplacée.</p>
        <Link href="/" className="ap-btn" style={{ marginTop: 24 }}>Retour à l’accueil</Link>
      </div>
    </main>
  );
}
