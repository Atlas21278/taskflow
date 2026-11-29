# TaskFlow — version Next.js (TP4)

La partie « lecture » du TP3 refaite avec Next.js (App Router) : liste des projets, page d'un
projet avec ses tâches filtrables, écran de chargement et page 404. Les données (`db.json`, copie
de `db.seed.json` du TP3) sont lues sur le serveur : ni React Router, ni json-server, ni useEffect.

```bash
cd taskflow-next
npm install
npm run dev     # http://localhost:3000
npm run build
```

| Fichier | Rôle |
| ------- | ---- |
| `src/app/layout.tsx` | Mise en page commune, `metadata`, navigation avec `Link` |
| `src/app/about/page.tsx` | Page `/about` (un dossier = une adresse) |
| `src/lib/data.ts` | `getProjects()` et `getProject(id)` lisent `db.json` |
| `src/app/page.tsx` | Server Component `async` : `await getProjects()` |
| `src/app/projects/[id]/page.tsx` | `await params`, `notFound()` |
| `src/components/TaskBoard.tsx` | Seul composant client (`"use client"`) : les filtres |
| `src/app/loading.tsx`, `src/app/not-found.tsx` | Écrans automatiques |

Mise en ligne sur Vercel : **Root Directory = `taskflow-next`** (framework Next.js détecté).
