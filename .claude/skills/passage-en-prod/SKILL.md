---
name: passage-en-prod
description: Transformer la maquette en vrai site de la commune.
disable-model-invocation: true
---

# De la maquette au vrai site

Travailler sur une branche. Ne rien inventer pour faire passer une vérification : une information manquante se demande ou se retire.

1. **Accord et périmètre.** Demander à l'utilisateur : la commune a-t-elle donné son accord ? Quelles rubriques garder (actualités, alertes, journal) ? Qui publiera ?
2. **Contenu.** Retirer les rubriques abandonnées et tous les exemples, PDF de `public/journal/` compris (skill `contenu`). Parcourir `A-COMPLETER.md` avec l'utilisateur.
3. **Mentions légales.** Éditeur, directeur de la publication, hébergeur, droits sur les photos et le logo.
4. **Accessibilité.** Un site public a des obligations (RGAA, déclaration d'accessibilité) : vérifier les règles en vigueur, puis ajouter la page.
5. **Alertes, si elles sont gardées.** Elles apparaissent grâce à la republication de nuit, qui a deux limites : GitHub la lance parfois avec plusieurs heures de retard, et la désactive après 60 jours sans activité sur un dépôt public. Régler ce point avant le lancement, par exemple en incluant les alertes à venir dans la page et en les affichant par script à leur date.
6. **Bascule.** Passer `MAQUETTE` à `false`, puis `npm run verif` : la commande liste le contenu provisoire restant. Mettre à jour `AGENTS.md`, `README.md` et ces skills, qui parlent encore de maquette.
7. **Domaine.** L'utilisateur le configure dans GitHub (Settings > Pages > Custom domain). Adapter `BASE_PATH` dans `verif.yml`.
8. **Après publication.** Vérifier en ligne : pas de bandeau ni de `noindex`, sitemap présent, liens valides.
