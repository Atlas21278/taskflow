import { useEffect, useState } from "react";
import { Link } from "react-router";
import { api } from "../api";
import { ErrorMessage, Loading } from "../components/Status";
import type { ProjectWithTasks } from "../types";

export function ProjectsPage() {
  // Les trois états d'un chargement : en cours, erreur, données
  const [projects, setProjects] = useState<ProjectWithTasks[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false; // true si la page est quittée avant la réponse
    api
      .getProjects()
      .then((data) => {
        if (!ignore) setProjects(data);
      })
      .catch(() => {
        if (!ignore) setError("Impossible de charger les projets. L'API est-elle démarrée ?");
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, []); // [] : une seule fois, à l'arrivée sur la page

  // Retours anticipés : chargement ou erreur, avant la liste
  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <section>
      <h1>Projets</h1>
      {projects.length === 0 && <p className="empty">Aucun projet pour l'instant.</p>}
      <ul className="project-grid">
        {projects.map((p) => {
          // Valeur dérivée : le nombre de tâches terminées
          const done = p.tasks.filter((t) => t.status === "done").length;
          return (
            <li key={p.id}>
              <Link to={`/projects/${p.id}`} className="project-card">
                <h2>{p.name}</h2>
                <p className="muted">{p.description}</p>
                <p className="small">
                  {done} / {p.tasks.length} tâche(s) terminée(s)
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
