// BistroIQ - Acceso del personal. Para otro restaurante se cambian estos UID.
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

export const ROLES = {
  "4sgWh5gLCohIN4v94jpzJ1JUg3V2": "soporte",
  "x0kAg1ki4IfCd6YgERwA6WgTron2": "admin",
  "j51HnWUnNCdlwfh0ui8deA93ux92": "cocina",
  "plPfgdcjKBZe1LM9K5nWlAZ9MRB3": "mesera"
};

export const PANELES = { admin: "administrador.html", cocina: "Cocina.html", mesera: "mesera.html" };

// Muestra el panel solo si entró el rol correcto (soporte entra a todos)
export function protegerPanel(app, rolDelPanel) {
  const auth = getAuth(app);
  document.body.style.visibility = "hidden";

  return new Promise((resolver) => {
    onAuthStateChanged(auth, (usuario) => {
      const rol = usuario ? ROLES[usuario.uid] : null;
      if (rol !== rolDelPanel && rol !== "soporte") {
        window.location.replace("index.html");
        return;
      }
      document.body.style.visibility = "visible";

      window.volverInicio = async function() {
        if (rol !== "soporte") {
          if (!confirm("¿Cerrar la sesión de este equipo? Habrá que escribir la contraseña otra vez.")) return;
          await signOut(auth);
        }
        window.location.href = "index.html";
      };
      resolver(rol);
    });
  });
}
