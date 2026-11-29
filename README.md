# TaskFlow

Application de gestion de projets et de tâches, construite TP après TP
(module React + Next.js, M2 ESIEE-IT).

## Démo en ligne

| TP  | Branche | Site |
| --- | ------- | ---- |
| TP1 | tp1 | _à compléter_ |
| TP2 | tp2 | _à compléter_ |
| TP3 | tp3 | _à compléter_ |
| TP4 | tp4 | _à compléter_ |

## Lancer le projet

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # vérifie que le projet compile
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
