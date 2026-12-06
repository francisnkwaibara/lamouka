# Lamouka · site de l'association

Site statique codé à la main (HTML, CSS, JavaScript), sans framework ni dépendance.
Code tiré de la maquette Claude Design « Lamouka, nouveau site » du 6 décembre 2026 : la planche « Accueil · bureau » pour le bureau, « Accueil · mobile » pour le téléphone. La source de la maquette est dans `../maquette/`.

Identité « le cahier d'école » : rouge du logo #C21C3A (le stylo du maître), fond blanc et lignes Seyès, photos posées comme des tirages scotchés. Titres en Bricolage Grotesque, texte en Figtree, annotations en Caveat.

## Structure

```
index.html      la page unique (accueil, association, actions, parrainage, école, moments, aider, contact)
css/style.css   style, mobile d'abord, bureau à partir de 821 px, menu complet à partir de 1024 px
js/main.js      menu mobile, compteurs, jauge, moments épinglés (bureau) et points (mobile)
assets/img/     photos en WebP (grande version + version -800), logos, icônes, image d'aperçu
```

## Voir le site en local

```bash
npx http-server site -p 5190 -c-1
```

Puis ouvrir http://127.0.0.1:5190

## Animations

| Section | Ce qui bouge |
|---|---|
| Accueil | les tirages se posent puis se balancent ; diaporama de 3 photos en fondu avec légende manuscrite ; le soulignement de « tous » et la flèche se tracent en boucle |
| Bandeau rouge | défile en continu, étoiles qui tournent |
| Chiffres | comptent jusqu'à leur valeur, une fois, à l'arrivée à l'écran |
| Photos | révélées par un masque qui monte, puis zoom lent continu |
| Nos actions | cercles tracés au stylo (bureau), numéros qui apparaissent en tournant (mobile) ; cartes qui se soulèvent au survol |
| Parrainage | l'affiche flotte |
| École | la jauge se remplit, une fois |
| Moments | bureau : section épinglée, le défilement fait avancer les cartes ; mobile : rangée à glisser avec points |
| Titres | montent à l'arrivée à l'écran |

Le réglage « réduire les animations » du téléphone coupe tout et laisse la page lisible.

## À confirmer avec la cliente (entre crochets sur le site)

1. Numéros Mobile Money (MTN, Airtel) et lien de don pour la diaspora.
2. Montant collecté, objectif et état d'avancement de l'école communautaire.
3. Adresse et ville.
4. Chiffres actuels (ceux affichés datent de septembre 2021).
5. Partenaires actuels (Mixwel en 2020).
6. E-mail officiel : le site affiche contact@lamouka.org (l'ancien site disait contact@lamouka.com).
7. Le +242 06 875 6800 est-il bien sur WhatsApp ?
8. Photos récentes et logo en vectoriel (le logo actuel fait 442 px de large).

## Après chaque modification du CSS ou du JS

Changer le numéro `?v=` dans `index.html`, sinon les téléphones gardent l'ancienne version.

```bash
sed -i -E 's/\?v=[0-9]+/?v=20261207/g' index.html
```

## Mise en ligne sur lamouka.org (OVH)

1. Créer la zone DNS du domaine dans l'espace client OVH (elle n'existe pas, c'est pour ça que le site ne s'ouvre pas).
2. Si la cliente a un hébergement web OVH : envoyer le contenu de ce dossier `site/` dans le dossier `www` par FTP (FileZilla), vérifier `lamouka.org` et `www.lamouka.org` dans l'onglet Multisite et activer le certificat SSL.
3. Sans hébergement : GitHub Pages ou Netlify (gratuits), puis relier lamouka.org dans la zone DNS.

En ligne pour l'instant sur GitHub Pages : https://francisnkwaibara.github.io/lamouka/ (dépôt public `francisnkwaibara/lamouka`).
Le jour où lamouka.org est relié, remplacer `https://francisnkwaibara.github.io/lamouka/` par `https://lamouka.org/` dans les balises `og:url` et `og:image` de `index.html` (aperçu WhatsApp et Facebook).
