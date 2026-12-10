# Guide : gérer ton site toi-même

Ton site a une **page d'administration** (`admin.html`) : tu y ajoutes tes démos audio, tes vidéos YouTube et tes photos avec un simple formulaire, depuis ton téléphone ou ton ordinateur. Pas de code, et pas besoin de demander à quelqu'un.

---

## Le plan en 4 étapes (à faire une seule fois, environ 20 minutes)

### Étape 1 : créer ton compte GitHub
1. Va sur **github.com** et crée un compte gratuit.
2. Choisis bien ton **nom d'utilisateur** : il fera partie de l'adresse de ton site. Par exemple, avec `amirharrouche`, ton site sera **amirharrouche.github.io**.

### Étape 2 : mettre le site en ligne
1. Sur GitHub, clique sur **+** (en haut à droite), puis **New repository**.
2. **Repository name** : écris exactement `ton-nom-utilisateur.github.io` (par exemple `amirharrouche.github.io`).
3. Choisis **Public**, puis **Create repository**.
4. Clique sur **uploading an existing file**.
5. Décompresse le zip du site sur ton ordinateur, ouvre le dossier `portfolio` et glisse **tout son contenu** (les fichiers et les dossiers `css`, `js`, `data`, `media`) dans la page GitHub.
6. Clique sur **Commit changes** et attends la fin de l'envoi.
7. Va dans **Settings → Pages**. Sous « Branch », choisis **main** puis **Save**.
8. Après 1 à 2 minutes, ton site est en ligne : `https://ton-nom-utilisateur.github.io` 🎉

### Étape 3 : créer ta « clé » pour l'espace admin (jeton GitHub)
1. Sur GitHub, clique sur ta photo (en haut à droite), puis **Settings**.
2. Tout en bas à gauche : **Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
3. Remplis le formulaire :
   - **Token name** : `Admin portfolio`
   - **Expiration** : la durée la plus longue proposée
   - **Repository access** : **Only select repositories**, puis choisis ton dépôt `….github.io`
   - **Permissions → Repository permissions → Contents** : **Read and write**
4. Clique sur **Generate token** et **copie** le jeton (il commence par `github_pat_`). GitHub ne te le montrera qu'une fois.

### Étape 4 : te connecter à ton espace admin
1. Ouvre `https://ton-nom-utilisateur.github.io/admin.html`. Ajoute cette page aux favoris ou sur l'écran d'accueil de ton téléphone.
2. Ton nom d'utilisateur et ton dépôt sont déjà remplis : colle ton jeton et clique sur **Se connecter**.
3. C'est fait. Ton appareil reste connecté.

> 🔒 Le jeton est comme un mot de passe : il reste seulement sur ton appareil. Ne le partage avec personne. S'il expire, crée-en un nouveau (étape 3), puis va dans Réglages → Se déconnecter et reconnecte-toi.

---

## Au quotidien : ajouter un travail (1 minute)

Ouvre **admin.html**, onglet **➕ Ajouter un travail** :
1. Choisis le **talent** (Voix off, UGC, MediaFace).
2. Choisis la **catégorie** (Fusha, Darja, Français…).
3. Choisis le **type** :
   - 🎙️ **Audio** : ta démo voix off (MP3 de préférence) ;
   - ▶️ **Lien YouTube** : colle le lien (vidéo normale ou Shorts) ;
   - 📷 **Photo** : elle est allégée automatiquement ;
   - 🎬 **Fichier vidéo** : seulement pour les petits clips (moins de 40 Mo).
4. Écris le **titre en français**. Les titres en arabe et en anglais sont facultatifs : sans eux, le titre français s'affiche.
5. Choisis s'il apparaît **en premier** ou **à la fin**.
6. Clique sur **Publier sur le site**. Il apparaît sur ton site **1 à 2 minutes** plus tard.

## Changer l'ordre ou supprimer
Onglet **📂 Mes travaux** : ↑ ↓ pour déplacer, ✕ pour supprimer (↺ pour annuler), puis **Enregistrer les changements**. Les fichiers supprimés sont aussi retirés de ton site.

## La galerie « Coulisses »
Onglet **🖼️ Galerie** : ajoute une photo avec sa légende, choisis la partie à garder visible (haut, centre ou bas), puis publie. Tu peux aussi changer l'ordre et supprimer, comme pour les travaux.

---

## Conseils pour tes vidéos

| Ta vidéo | Que faire |
|---|---|
| Vidéo UGC ou MediaFace (la plupart des cas) | La mettre sur **YouTube** en **« Non répertoriée »**, puis ajouter le **lien** |
| Petit clip de quelques secondes (moins de 40 Mo) | Tu peux envoyer le **fichier** directement |
| Grosse vidéo (plus de 40 Mo) | **Toujours YouTube** : GitHub refuse les gros fichiers, et le site deviendrait lent |

« Non répertoriée » veut dire que la vidéo n'apparaît ni sur ta chaîne ni dans les recherches YouTube : on la voit uniquement sur ton site.

## Conseils pour tes démos audio
- **30 à 60 secondes** par démo : les clients écoutent rarement plus longtemps.
- Commence par **ton meilleur passage** dès la première seconde.
- **MP3 à 128 ou 192 kbps** : léger et de bonne qualité.
- Mets tes **meilleures démos en premier** dans chaque catégorie.

---

## Modifier ta présentation, tes chiffres ou tes contacts (plus rare)

Ces informations sont dans le fichier **`contenu.js`**. Sur GitHub, ouvre-le, clique sur le **crayon ✏️**, modifie le texte entre guillemets, puis **Commit changes**.
- `profil` : nom, photo, bio, statistiques
- `contact` : WhatsApp, Telegram, email, téléphone
- `reseaux` : Instagram, TikTok, YouTube…
- `talents` : les catégories et les photos des cartes

⚠️ Dans ce fichier, garde bien les **guillemets** `"…"` et les **virgules** en fin de ligne. En cas d'erreur, ouvre **History** sur GitHub pour revenir à la version d'avant : rien n'est jamais perdu.

Les couleurs du site sont dans les premières lignes de `css/style.css`.
