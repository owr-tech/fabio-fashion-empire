# Direction de la landing page

**Statut :** direction implémentée; visuels IA finaux à intégrer
**Projet :** Fabio Fashion Empire — plateforme vitrine bilingue FR/EN

## Objectif

Faire ressentir l'univers de la mode dès l'arrivée sur le site et au fil du
scroll, plutôt que de présenter principalement l'académie avec des blocs de
texte et des cartes. La page doit mettre en avant le savoir-faire couture et
conduire naturellement vers les formations de l'académie.

## Direction visuelle

- **Ambiance :** mode africaine contemporaine, traitée comme un éditorial de
  mode.
- **Visuel principal :** une silhouette en tenue couture, créée par IA, pour
  installer immédiatement l'univers de la marque.
- **Savoir-faire :** visuels rapprochés et séquences consacrées au patronage,
  à la coupe, à la corseterie et aux gestes de couture.
- **Galerie :** silhouettes et pièces conceptuelles générées par IA, clairement
  présentées comme des inspirations éditoriales et non comme des réalisations
  réelles d'élèves.
- **Identité existante :** conserver la palette rouge, blanc et bordeaux, ainsi
  que la typographie du site, en laissant les images porter l'essentiel de
  l'expression mode.

Les visuels IA devront être cohérents entre eux en lumière, stylisme et
traitement. Ils ne devront pas être légendés comme des photos d'élèves ou de
réalisations réelles sans validation et matériel authentique.

La génération d'images n'est pas disponible dans les outils de cette session.
La page utilise donc des illustrations SVG originales et temporaires dans
`components/FashionArtwork.tsx`. Elles sont présentées comme des croquis ou des
inspirations, et non comme des photos de mode ou des réalisations d'élèves.

### Briefs pour les futurs visuels IA

- **Hero, portrait éditorial :** modèle noir adulte portant une silhouette de
  couture africaine contemporaine structurée, rouge profond et détails ivoire,
  studio éditorial doux, pose naturelle, cadrage vertical 4:5, sans texte, logo
  ni motif culturel générique.
- **Savoir-faire :** gros plan éditorial sur des mains qui tracent et assemblent
  un corset sur une table de coupe, matières visibles, lumière naturelle,
  cadrage vertical, sans texte ni logo.
- **Étude corseterie :** corset contemporain exposé comme une pièce de mode,
  détails de structure et de couture, fond studio ivoire et rouge, sans
  mannequin identifiable, sans texte ni logo.
- **Étude robe :** robe de cérémonie couture sur mannequin de studio, drapé
  sculptural, palette rouge et terre cuite, lumière éditoriale, sans texte ni
  logo.

## Parcours proposé

1. **Ouverture éditoriale** — silhouette de mode, promesse courte et action
   principale « Découvrir les formations ».
2. **Le geste et la matière** — séquence visuelle sur les textiles et les
   techniques de création, avec des étapes courtes inspirées des modules
   existants.
3. **Silhouettes / inspirations** — galerie éditoriale de pièces conceptuelles,
   avec des légendes qui identifient les coupes ou techniques représentées.
4. **Apprendre à créer** — présentation claire des formations de l'académie et
   lien vers la page Academy.
5. **Masterclasses à venir** — conserver les dates et informations utiles
   actuellement affichées sur la page d'accueil.
6. **Conclusion et action** — rappel de la proposition de l'académie et lien
   vers ses formations. Les sections pays et vidéos pourront être conservées
   plus bas si elles restent prioritaires pour le contenu.

Le parcours doit fonctionner comme un récit visuel, sans imposer de défilement
horizontal ou de scroll « verrouillé ».

## Animations au scroll

Motion pour React (anciennement Framer Motion) est la piste proposée pour les
animations intégrées à Next.js. Les animations envisagées sont :

- apparitions progressives de titres, légendes et images ;
- légers décalages de profondeur ou de position sur quelques visuels ;
- transitions discrètes entre les étapes du savoir-faire ;
- galerie avec animations sobres à l'entrée dans la zone visible.

Les animations resteront secondaires au contenu : pas de scroll-jacking ni de
mouvement continu distrayant. Respecter `prefers-reduced-motion`, préserver la
lisibilité sur mobile et isoler le code interactif dans de petits composants
client plutôt que de transformer toute la page en composant client.

## Contraintes produit et techniques

- Maintenir les versions française et anglaise.
- Garder les liens et contenus existants vers l'académie et les masterclasses.
- Réutiliser les informations déjà présentes dans `lib/data.ts` quand elles
  sont pertinentes, sans inventer de témoignages ni de résultats d'élèves.
- Prévoir des images optimisées et responsives; la qualité et le poids des
  fichiers devront être vérifiés avant intégration.
- Ne pas ajouter de dépendance d'animation avant validation de la direction.

## Implémentation et prochaine étape

La page d'accueil actuelle est composée de sections React dans
`app/[locale]/page.tsx`, avec des textes bilingues centralisés dans
`lib/dict.ts`. Les révélations au scroll et l'indicateur de progression sont
isolés dans `components/ScrollReveal.tsx` et `components/ScrollProgress.tsx`;
ils respectent la préférence de réduction des animations. Le contenu principal,
les masterclasses, les villes et les liens vers l'académie sont conservés.

La dépendance Motion pour React a été ajoutée après validation de la direction.
Remplacer les illustrations temporaires par les visuels IA optimisés, puis
vérifier leur rendu responsive, est la prochaine étape visuelle.
