# TaskFlow

Application de gestion de projets et de tâches, construite TP après TP
(module React + Next.js, M2 ESIEE-IT).

## Démo en ligne

| TP  | Branche | Site |
| --- | ------- | ---- |
| TP1 | tp1 | https://taskflow-tp1-imzilen.vercel.app |
| TP2 | tp2 | https://taskflow-tp2-imzilen.vercel.app |
| TP3 | tp3 | https://taskflow-tp3-imzilen.vercel.app |
| TP4 | tp4 | https://taskflow-tp4-imzilen.vercel.app |

API du TP3 (Render) : https://taskflow-api-imzilen.onrender.com/projects
(offre gratuite : la première visite peut prendre environ une minute, le temps que le service se réveille)

## Lancer le projet

```bash
npm install
npm run dev       # API http://localhost:3001 + site http://localhost:5173
npm run build     # vérifie que le projet compile
npm run reset-db  # remet db.json à son état initial (copie de db.seed.json)
```

## TP1 — TaskFlow v0 : une liste de tâches typée

- `src/types.ts` : types `Status`, `Priority`, `Task`, `Filter`, libellés et `nextStatus`
- `src/components/Card.tsx` : conteneur réutilisable (titre, actions, contenu)
- `src/components/TaskForm.tsx` : formulaire contrôlé, bouton désactivé si vide, erreur au-delà de 80 caractères
- `src/components/FilterBar.tsx` : quatre filtres, `aria-pressed` sur le filtre actif
- `src/components/TaskItem.tsx`, `TaskList.tsx` : une ligne par tâche, message si la liste est vide
- `src/App.tsx` : l'état (`tasks`, `filter`), les valeurs dérivées, `add` / `cycle` / `remove` sans mutation

## TP2 — TaskFlow v1 : persistance, minuteur et thème

- `src/hooks/useLocalStorage.ts` : comme `useState`, mais sauvegardé (clé `taskflow-tasks`)
- `src/App.tsx` : titre de l'onglet « (n) TaskFlow » avec `useEffect`
- `src/components/TaskForm.tsx` : focus automatique (`useRef`) et choix de la priorité
- `src/components/FocusTimer.tsx` : minuteur 25:00, `setInterval` / `clearInterval`
- `src/context/ThemeContext.tsx`, `src/components/ThemeToggle.tsx` : thème clair / sombre mémorisé

## TP3 — TaskFlow multi-pages, connecté à une API

- `db.json` / `db.seed.json` : les données de json-server (`/projects`, `/tasks`)
- `src/api.ts` : `request()` commune, `ApiError`, une fonction par opération
- `src/main.tsx`, `src/App.tsx`, `src/components/Layout.tsx` : `BrowserRouter`, routes, `NavLink`, `<Outlet />`
- `src/pages/ProjectsPage.tsx` : liste des projets (chargement, erreur, nombre de tâches terminées)
- `src/pages/ProjectPage.tsx` : un projet et ses tâches (POST, PATCH, DELETE)
- `src/pages/NewProjectPage.tsx` : formulaire validé, redirection vers le projet créé
- `src/pages/NotFoundPage.tsx` : adresse inconnue ou projet inexistant

**Mise en ligne** : API sur Render (branche `tp3`, start `npx json-server db.json --host 0.0.0.0`),
site sur Vercel avec la variable `VITE_API_URL` = adresse Render. `vercel.json` renvoie toutes les
adresses vers `index.html`.

## TP4 — TaskFlow en Next.js

Projet Next.js dans le sous-dossier [`taskflow-next/`](taskflow-next/README.md) ; le projet React
des TP1 à TP3 reste à la racine. Sur Vercel : Root Directory = `taskflow-next`.
