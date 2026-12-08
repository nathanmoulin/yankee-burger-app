import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useDemo } from "@/store/demo-store";
import type { Role } from "@/data/meta";
import { ROLE_HOME, roleOfPath } from "@/lib/routes";

/** Une route qui n'appartient pas au rôle actif renvoie à l'accueil de ce rôle. */
export function RoleGuard({ role }: { role: Role }) {
  const current = useDemo((s) => s.role);
  const navigate = useNavigate();

  useEffect(() => {
    // lu au moment de l'effet : pendant une bascule de rôle, l'URL pointe déjà vers la nouvelle route
    const active = useDemo.getState().role;
    // l'URL du navigateur porte le préfixe de publication (BASE_URL), que les routes ignorent
    const path = window.location.pathname.slice(import.meta.env.BASE_URL.length - 1) || "/";
    if (roleOfPath(path) !== active) navigate(ROLE_HOME[active], { replace: true });
  }, [current, role, navigate]);

  return current === role ? <Outlet /> : null;
}
