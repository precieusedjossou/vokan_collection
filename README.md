# VOKAN — Des créations. Une identité.

Site vitrine React + Vite avec présentation des sacs, panier et commande via WhatsApp.

## Lancer le site

1. Ouvrir le dossier dans VS Code.
2. Dans le terminal, exécuter `npm install`.
3. Exécuter `npm run dev` puis ouvrir l'adresse locale indiquée par Vite.

## Personnalisation

- **Numéro WhatsApp :** dans `src/App.jsx`, remplacer `229XXXXXXXX` par le numéro WhatsApp de la marque, sans `+` ni espaces.
- **Prix :** dans `src/data/products.js`, modifier uniquement la valeur `price` de chaque sac. Saisir le montant en FCFA ; le site calcule et affiche automatiquement l'équivalent en euros.
- **Photos :** les six photos actuelles se trouvent dans `public/images/`.
- **Logo et bannière :** les chemins et URL des logos et de la bannière sont définis au début de `src/App.jsx`.

## Ajouter un nouveau sac

1. Placer la nouvelle photo dans `public/images/`.
2. Ouvrir `src/data/products.js`.
3. Ajouter un nouvel objet au tableau `products` : un identifiant unique (`id`), un nom (`name`), un prix en FCFA (`price`), le chemin de la photo (`image`) et une description (`description`).
4. Enregistrer : la carte du nouveau sac apparaîtra automatiquement avec les autres.

Un exemple complet est disponible dans `AJOUTER-MODIFIER-LES-PRODUITS.txt`.
