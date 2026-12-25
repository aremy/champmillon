---
name: contenu
description: Ajouter ou modifier du contenu du site (actualité, rendez-vous, alerte, journal, page, menu, accueil), ou retirer une rubrique entière. À utiliser dès qu'une demande porte sur les textes, photos ou PDF du site.
---

# Contenu du site

1. Lire `MAQUETTE` dans `src/config.ts`, le schéma dans `src/content.config.ts` et une entrée existante du même type.
2. Écrire le fichier :

   | Type | Emplacement |
   | --- | --- |
   | Actualité, rendez-vous | `src/content/actualites/AAAA-MM-JJ-titre-court.md` |
   | Alerte | `src/content/alertes/AAAA-MM-titre-court.md` |
   | Journal | `src/content/journal/AAAA.md`, PDF dans `public/journal/` |
   | Page | `src/content/pages/nom.md`, puis le menu dans `reglages/site.yaml` |

3. Lancer `npm run verif`.

## Ce qui est vrai et ce qui ne l'est pas

- Reprendre seulement les faits fournis par l'utilisateur. S'il manque une date, un lieu ou un montant, le demander ou écrire « à compléter ».
- Maquette : un contenu inventé est permis s'il commence par `*Exemple fictif*`. Pour une alerte, le mettre aussi dans `resume`, affiché seul dans le bandeau.
- Production : aucun contenu inventé.

## Style

Phrases courtes, vouvoiement, l'information utile d'abord (quoi, quand, où, qui contacter). Heures au format « 14 h 30 ».
Photos dans `src/assets/images/`, avec leur source dans `CREDITS.md`.

## Retirer une rubrique

Supprimer ses fichiers, ses entrées dans `menu` et `liens_utiles` (`reglages/site.yaml`), et ses tuiles dans `reglages/accueil.yaml`. L'accueil et le pied de page s'adaptent seuls. Demander confirmation avant de supprimer du contenu non fictif.
