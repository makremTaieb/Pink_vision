# 🏥 E-Health Platform - Frontend React

Plateforme médicale pour la gestion et l'analyse du cancer du sein avec intégration IA.

## 📋 Description

Application React TypeScript moderne pour la gestion complète d'une plateforme médicale spécialisée dans le dépistage du cancer du sein. Cette interface frontend communique avec les microservices backend pour offrir une expérience utilisateur complète et intuitive.

## ✨ Fonctionnalités

### 🎯 Pages Principales

- **Dashboard** - Vue d'ensemble avec statistiques et activités récentes
- **Gestion des Patients** - Liste, recherche et gestion des dossiers patients
- **Rendez-vous** - Planification et gestion des consultations médicales
- **Dossiers Médicaux** - Accès aux résultats d'analyses et diagnostics avec visualisation des prédictions IA
- **Notifications** - Système de notifications en temps réel pour les alertes et rappels
- **Upload & Analyse** - Interface pour télécharger des mammographies (réservé aux médecins et patients)
- **Résultats** - Consultation des résultats d'analyses

### 🎨 Design System

- **Palette de couleurs thématique**: Bleu (primaire) et Rose (sensibilisation au cancer du sein)
- **Composants réutilisables**: Buttons, Cards, Badges, StatCards
- **Animations fluides**: Transitions et micro-animations pour une meilleure UX
- **Design responsive**: Compatible mobile, tablette et desktop
- **Typographie moderne**: Police Inter avec hiérarchie claire

### 🔒 Authentification & Sécurité

- Authentification JWT
- Routes protégées avec gestion des rôles (Doctor, Patient, Admin)
- Context API pour la gestion de l'état global
- Redirection automatique après connexion

## 🛠️ Technologies Utilisées

- **React 19** - Framework UI
- **TypeScript** - Typage statique
- **Vite** - Build tool ultra-rapide
- **React Router** - Navigation et routing
- **Axios** - Client HTTP pour API calls
- **Lucide React** - Icônes modernes
- **CSS Custom Properties** - Variables CSS pour le design system

## 📦 Installation

```bash
# Installation des dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build pour production
npm run build

# Aperçu du build de production
npm run preview
```

## 🌐 Configuration

Créer un fichier `.env` à la racine du projet :

```env
VITE_API_URL=http://localhost:8000
```

## 📁 Structure du Projet

```
src/
├── assets/              # Images et ressources statiques
├── components/          # Composants réutilisables
│   ├── Badge.tsx
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Sidebar.tsx
│   ├── StatCard.tsx
│   └── ProtectedRoute.tsx
├── context/             # Context API (AuthContext)
├── layouts/             # Layouts de pages (MainLayout)
├── pages/               # Pages de l'application
│   ├── auth/           # Pages d'authentification
│   ├── dashboard/      # Dashboard principal
│   ├── patients/       # Gestion des patients
│   ├── appointments/   # Gestion des rendez-vous
│   ├── medical-records/# Dossiers médicaux
│   ├── notifications/  # Notifications
│   └── medical/        # Upload et résultats
├── services/           # Services API
├── types/              # Types TypeScript
├── App.tsx             # Composant racine
├── main.tsx            # Point d'entrée
└── index.css           # Styles globaux & design system
```

## 🎯 Prochaines Étapes

### Fonctionnalités à Implémenter

1. **Intégration API Backend**
   - Remplacer les données mock par de vraies appels API
   - Gestion des erreurs et états de chargement

2. **Visualisations Avancées**
   - Intégrer Chart.js ou Recharts pour les graphiques
   - Calendrier interactif pour les rendez-vous (FullCalendar)

3. **Upload & Analyse d'Images**
   - Drag & drop pour les mammographies
   - Prévisualisation des images
   - Affichage des résultats d'analyse IA

4. **Notifications en Temps Réel**
   - WebSocket pour notifications push
   - Son et vibrations pour alertes critiques

5. **Messagerie & Chat**
   - Chat médecin-patient
   - Partage de documents sécurisé

6. **Rapports & Exports**
   - Génération de rapports PDF
   - Export de données en CSV/Excel

## 👥 Rôles Utilisateurs

- **Doctor** - Accès complet, gestion patients, analyses
- **Patient** - Consultation dossier personnel, rendez-vous
- **Admin** - Gestion utilisateurs et configuration système

## 🚀 Scripts Disponibles

```bash
npm run dev       # Démarrer le serveur de développement
npm run build     # Build de production
npm run preview   # Prévisualiser le build
npm run lint      # Vérifier le code avec ESLint
```

## 📝 Conventions de Code

- **Composants**: PascalCase avec exports par défaut
- **Fichiers**: snake_case pour les fichiers, PascalCase pour les composants
- **CSS**: Variables CSS pour toutes les valeurs de design
- **Types**: Interfaces TypeScript pour toutes les props

## 🎨 Système de Design

### Couleurs Principales

```css
--primary-600: #0284c7  /* Bleu médical */
--secondary-600: #db2777 /* Rose sensibilisation */
--success-600: #16a34a   /* Vert validation */
--warning-600: #ea580c   /* Orange attention */
--error-600: #dc2626     /* Rouge erreur */
```

### Espacement

```css
--space-1 à --space-16  /* Système d'espacement cohérent */
```

### Typographie

```css
--text-xs à --text-5xl  /* Échelle typographique */
--font-light à --font-extrabold /* Poids de police */
```

## 🤝 Contribution

1. Fork le projet
2. Créer une branche (`git checkout -b feature/amazing-feature`)
3. Commit les changements (`git commit -m 'Add amazing feature'`)
4. Push vers la branche (`git push origin feature/amazing-feature`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT.

## 👨‍💻 Auteur

E-Health Platform Team

---

💡 **Note**: Cette application frontend est conçue pour fonctionner avec les microservices backend (Auth, Patient, Imaging, AI Diagnosis, etc.)
