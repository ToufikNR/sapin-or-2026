// Configuration Supabase : remplace ces deux valeurs après avoir créé ton projet.
window.SAPIN_CONFIG = {
  supabaseUrl: "COLLE_ICI_URL_SUPABASE",
  supabaseAnonKey: "COLLE_ICI_CLE_PUBLIQUE_ANON",
  // Laisse false pendant le concours ; passe à true pour dévoiler le classement.
  showResults: false
};

// Ajoute les candidats ici. Mets les photos dans le dossier photos/.
// Exemple : { id: "sapin-1", name: "Sapin de Mamie", photo: "photos/mamie.jpg" }
window.SAPINS = [
  { id: "sapin-1", name: "Sapin n°1", photo: "photos/sapin-1.jpg" },
  { id: "sapin-2", name: "Sapin n°2", photo: "photos/sapin-2.jpg" },
  { id: "sapin-3", name: "Sapin n°3", photo: "photos/sapin-3.jpg" }
];