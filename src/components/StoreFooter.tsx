import Link from 'next/link';

const columns = [
  {
    title: 'Boutique',
    links: [
      { href: '/', label: 'Accueil' },
      { href: '/#categories', label: 'Catégories' },
      { href: '/#new-arrivals', label: 'Nouveautés' },
      { href: '/#catalogue', label: 'Catalogue' },
    ],
  },
  {
    title: 'Mon espace',
    links: [
      { href: '/auth', label: 'Se connecter' },
      { href: '/favorites', label: 'Mes favoris' },
    ],
  },
];

export function StoreFooter() {
  return (
    <footer className="ap-footer">
      <div className="ap-wrap">
        <div className="ap-footer-grid">
          <div>
            <p className="ap-footer-brand">D.H-maker</p>
            <p className="ap-footer-note">Accessoires et équipements du quotidien : maison, automobile, jardin et professionnels.</p>
          </div>
          {columns.map(column => (
            <nav key={column.title} aria-label={column.title}>
              <p className="ap-footer-title">{column.title}</p>
              <ul>
                {column.links.map(link => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}
              </ul>
            </nav>
          ))}
        </div>
        <p className="ap-footer-legal">D.H-maker · Tous droits réservés.</p>
      </div>
    </footer>
  );
}
