# Portfolio — Aymeric Deroudilhe

Portfolio d'étudiant en 2ᵉ année à **Epitech Marseille**, orienté cybersécurité, mis en scène comme les bureaux d'une entreprise de papier tout droit sortie de *The Office* : réception, bureau, archives, service RH et pense-bête « While You Were Out ».

🔗 **En ligne :** https://aymeric-deroudilhe.netlify.app

---

## Aperçu

| Pièce | Contenu |
| --- | --- |
| **Réception** | Écran d'accueil : on signe la feuille des visiteurs avec le prénom « Aymeric » pour entrer. |
| **Bureau** | Présentation, recherche de stage, photo « Employee of the Month », mug et Dundie. |
| **Archives** | Les projets, classés dans un classeur à tiroirs (filtres) et des dossiers kraft cliquables. |
| **RH** | Les compétences, sous forme de *performance review*. |
| **Messages** | Contact : email, LinkedIn, GitHub et CV à télécharger. |

**Easter eggs :** taper `dwight` au clavier ouvre la fiche employé confidentielle, `bears` affiche un message bien connu. `Échap` ferme les fenêtres.

## Stack

- [React 19](https://react.dev) avec [Create React App](https://create-react-app.dev) (`react-scripts` 5)
- [Framer Motion](https://www.framer.com/motion/) pour les animations
- CSS pur (aucun framework), polices Google Fonts : Inter Tight, Oswald, Special Elite, Caveat
- Déploiement sur [Netlify](https://www.netlify.com)

## Lancer le projet en local

### Prérequis

- [Node.js](https://nodejs.org) **20 ou plus récent** (`node --version`)
- npm (fourni avec Node.js)
- Git

### Installation

```bash
git clone https://github.com/aymericd941/my-portfolio.git
cd my-portfolio/Portfolio_react/my-app
npm install
```

### Serveur de développement

```bash
npm start
```

Le site s'ouvre sur [http://localhost:3000](http://localhost:3000) et se recharge automatiquement à chaque modification dans `src/`.

### Version de production

```bash
npm run build
```

Le site optimisé est généré dans `Portfolio_react/my-app/build/`. Pour le tester localement :

```bash
npx serve -s build
```

## Structure

```
my-portfolio/
├── netlify.toml                 # Configuration du déploiement Netlify
└── Portfolio_react/my-app/
    ├── public/
    │   ├── index.html           # Titre, description, polices
    │   ├── cv-aymeric.pdf       # CV téléchargeable
    │   └── photo-aymeric.jpg    # Photo de profil
    └── src/
        ├── App.jsx              # Toutes les pièces du bureau (mise en page)
        ├── App.css              # Le style du décor
        ├── data.js              # ✏️ Le contenu : liens, projets, compétences
        └── assets/              # Image du Dundie, polices
```

## Modifier le contenu

Tout le texte se trouve dans **`src/data.js`** — pas besoin de toucher à la mise en page :

- **`LINKS`** : email, GitHub, LinkedIn et chemin du CV
- **`PROJETS`** : un objet par projet (`titre`, `categorie`, `resume`, `texte`, `role`, `techs`). Les deux premiers sont mis en avant avec le tampon « Top secret ».
- **`CATEGORIES`** : les tiroirs du classeur (`cyber`, `data`, `dev`)
- **`SKILLS`** : les lignes de la *performance review*

Pour changer le CV ou la photo, remplacez simplement `public/cv-aymeric.pdf` ou `public/photo-aymeric.jpg` en gardant le même nom.

## Déploiement

Le dépôt est relié à Netlify : **chaque `git push` sur `main` redéploie le site automatiquement** (1 à 2 minutes). La configuration est dans `netlify.toml` :

- dossier de base : `Portfolio_react/my-app`
- commande : `npm run build`
- dossier publié : `build`
- Node 20

## Dépannage

**`sh: react-scripts: Exec format error` ou `react-scripts: not found`**
Le dossier `node_modules` vient d'une autre machine ou est corrompu. Réinstallez les dépendances :

```bash
rm -rf node_modules
npm install
```

**Le port 3000 est déjà utilisé**
Lancez sur un autre port : `PORT=3001 npm start`.

**Le build échoue sur Netlify mais pas en local**
Vérifiez les logs du déploiement dans le tableau de bord Netlify ; `netlify.toml` désactive déjà le mode `CI` qui transforme les warnings en erreurs.

---

*Projet personnel, inspiré de la série The Office. Aucune affiliation avec NBC ou Dunder Mifflin.*
