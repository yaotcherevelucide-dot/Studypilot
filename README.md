# StudyPilot

StudyPilot est une première interface responsive pour un assistant scolaire destiné aux élèves. Ce dépôt partait de zéro ; cette version pose les bases visuelles et des interactions locales pour le tableau de bord, les matières, un quiz et l’assistant.

## Démarrer

Prérequis : Node.js 18+ et npm.

```bash
npm install
npm run dev
```

Pour vérifier le build de production :

```bash
npm run build
npm run preview
```

## État actuel

- Interface adaptative pour ordinateur et téléphone, construite avec React et Vite.
- Choix de langue initialisé selon la langue du navigateur, avec quelques exemples de langues dans le sélecteur. L’interface et le contenu ne sont pas encore traduits automatiquement.
- Assistant et tableau de bord en mode démonstration ; aucune requête n’est envoyée à un modèle IA.
- Quiz local de démonstration avec correction et explication.
- Aucun compte, abonnement ou paiement n’est activé. TMoney, Flooz et les paiements internationaux ne sont pas intégrés.

## Suite recommandée

1. Définir les niveaux scolaires, programmes et langues à prendre en charge.
2. Ajouter un backend avec authentification, autorisations, stockage des profils et protection des données des élèves.
3. Connecter un fournisseur IA depuis le serveur uniquement, avec limites d’usage, validation des entrées et contrôles de sécurité adaptés aux mineurs.
4. Concevoir les abonnements et intégrer un prestataire de paiement compatible avec chaque marché. Pour TMoney et Flooz, vérifier les opérateurs et agrégateurs disponibles au Togo avant de choisir une intégration. Ne jamais exposer de clés secrètes dans le navigateur.
5. Ajouter des tests automatisés, traductions vérifiées et contrôles d’accessibilité.
