SAPIN D'OR 2026 — INSTALLATION GRATUITE

Le site permet de noter chaque sapin de 1 à 10, de façon anonyme.
Les votes sont partagés entre les téléphones grâce à Supabase.

1) AJOUTER LES PHOTOS
- Remplace les exemples dans le dossier photos/ par tes photos.
- Ouvre config.js et adapte la liste window.SAPINS :
  id doit être unique, name est le nom affiché, photo est le chemin du fichier.
- Exemple :
  { id: "sapin-noemie", name: "Sapin de Noémie", photo: "photos/noemie.jpg" }

2) CRÉER LA BASE DE DONNÉES GRATUITE
- Crée un compte sur https://supabase.com/ puis un projet gratuit.
- Dans le projet, ouvre SQL Editor, colle le contenu de supabase-schema.sql et exécute-le.
- Dans Project Settings > API, copie Project URL et la clé anon/public.
- Colle-les dans config.js à la place de COLLE_ICI_URL_SUPABASE et COLLE_ICI_CLE_PUBLIQUE_ANON.
  N'utilise JAMAIS la clé service_role dans un site public.

3) PUBLIER GRATUITEMENT
- Crée un compte sur https://github.com/
- Crée un nouveau dépôt public nommé sapin-or-2026.
- Envoie tous les fichiers du dossier (index.html, style.css, App.js, config.js,
  supabase-schema.sql, README.txt et le dossier photos).
- Dans Settings > Pages, choisis Deploy from a branch, branche main, dossier /root,
  puis Save.
- GitHub donnera une adresse publique à partager dans WhatsApp.

ANONYMAT ET LIMITES
- Le site ne demande aucun nom ni e-mail. Chaque navigateur reçoit un identifiant
  aléatoire enregistré localement pour reconnaître ses propres notes.
- Un visiteur peut modifier sa note sur un même téléphone/navigateur.
- Ce système n'empêche pas techniquement une personne de voter plusieurs fois
  depuis plusieurs appareils ou en effaçant les données de son navigateur.
- Les notes et le classement sont visibles par les visiteurs pendant le concours.
  Si tu veux garder le classement secret jusqu'à la fin, il faudra ajouter un mode
  administrateur et masquer les résultats publics.
- Les identifiants publics Supabase sont prévus pour le navigateur ; la sécurité
  repose sur les règles RLS du fichier SQL.
