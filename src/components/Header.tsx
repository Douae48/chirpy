import "./Header.css";

interface HeaderProps {
  followedCount: number;
}

export function Header({ followedCount }: HeaderProps) {
  return (
    <header className="header">
      <h1 className="header__title">Chirpy</h1>
      <p className="header__tagline">Des idées en quelques mots.</p>
      <p>Vous suivez {followedCount} {followedCount === 1 ? "compte" : "comptes"}</p>
    </header>
  );
}
