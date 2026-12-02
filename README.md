# Kata · Afficher une durée

> Dépôt modèle du tronc commun Bloc 2 · Ada Tech School. Clique sur **Use this template** pour avoir ta propre copie.

**Niveau** : 1 · **Durée** : 30 minutes · **Usage de l'IA** : non autorisé · **Notions** : fonctions TypeScript, conditions, tests

## L'énoncé

Une médiathèque affiche la durée de ses ateliers. Écris la fonction `formaterDuree(minutes)` dans `src/kata.ts`.

| Entrée             | Sortie attendue         |
| ------------------ | ----------------------- |
| `45`               | `"45 min"`              |
| `60`               | `"1 h"`                 |
| `90`               | `"1 h 30"`              |
| `65`               | `"1 h 05"`              |
| `0`, `-10`, `12.5` | une erreur `RangeError` |

Les tests sont dans `tests/kata.test.ts`, rangés par étapes. Fais-les passer **dans l'ordre**, une étape à la fois.

## Démarrer

1. En haut de cette page : **Use this template › Create a new repository**, sur ton compte.
2. Clone ta copie, puis :

```bash
npm install
npm run test:watch   # relance les tests à chaque enregistrement
```

3. Écris ton code jusqu'à ce que tout soit vert. Commite à chaque étape réussie :

```bash
git add src/kata.ts
git commit -m "feat: étape 2, heures pile"
git push
```

Sur GitHub, une coche verte à côté de ton dernier commit veut dire que tous les tests passent.

## Pour aller plus loin

- Accepte aussi les durées de plus de 24 heures : `1 j 2 h` ?
- Écris la fonction inverse : `lireDuree("1 h 30")` renvoie `90`.

---

## Pour l'équipe pédagogique : créer un nouveau starter

Ce dépôt sert de modèle pour tous les starters de katas et d'entraînements.

1. **Use this template › Create a new repository**, propriétaire `adatechschool`, nom `bloc2-starter-<sujet>`, visibilité publique.
2. Remplacer `src/kata.ts`, `tests/kata.test.ts` et ce README (énoncé, niveau, durée, usage de l'IA). Supprimer cette section.
3. Vérifier que la version de départ **échoue** (`npm test`) et qu'une solution la fait passer. La solution va dans la track Moodle, pas dans ce dépôt.
4. Dans **Settings › General**, cocher **Template repository**.
5. Ajouter le lien dans la séquence Moodle et dans Notion.
