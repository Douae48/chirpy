# TP 3 — Chirpy

Le frontend se trouve sur la branche `tp-3`. Le backend du cours tourne dans un dossier voisin.

## Installer le backend

Depuis le dossier du frontend, dans PowerShell :

```powershell
$frontend = (Get-Location).Path
git clone https://github.com/REACT2627/backend.git ../chirpy-backend
Set-Location ../chirpy-backend
git apply "$frontend/docs/tp3-backend.patch"
npm ci
$env:DELAY_MS = '400'
npm run dev
```

Le patch ajoute la liste des utilisateurs et les routes pour modifier, supprimer et marquer un post en favori. Le stockage en mémoire du cours conserve les changements entre deux chargements de la page. Un redémarrage du backend restaure les données de départ.

## Démarrer Chirpy

Dans un deuxième terminal à la racine du frontend :

```powershell
$body = @{ username = 'alice'; password = 'alice123' } | ConvertTo-Json
$session = Invoke-RestMethod -Method Post -Uri 'http://localhost:3001/auth/login' -ContentType 'application/json' -Body $body
@('VITE_API_URL=http://localhost:3001', "VITE_DEV_TOKEN=$($session.token)") | Set-Content .env.local
npm ci
npm run dev
```

`.env.local` est ignoré par Git. Recrée ce fichier après un redémarrage du backend, car les utilisateurs de démonstration reçoivent de nouveaux identifiants.

- [Version TanStack Query](http://localhost:5173/)
- [Version useEffect](http://localhost:5173/?version=1) — lecture seule, avec annulation au démontage.

Pour vérifier la version TanStack Query, crée un post, ajoute un like et un favori, puis recharge la page. Modifie ensuite ton post, recharge et supprime-le. Le bouton **Favoris** filtre le fil sans modifier les données du serveur.
