# 🚗 Lamar Rent Car - Application Mobile

Application mobile de location de voitures pour Android, développée avec React Native et Expo.

## 📱 Description

**Lamar Rent Car** est une application mobile professionnelle permettant aux clients de :
- Consulter le catalogue de voitures disponibles
- Voir les détails et photos de chaque véhicule
- Effectuer des réservations
- Contacter l'entreprise directement
- Interface multilingue (Français / Arabe)

## 🛠️ Technologies

- **Framework** : React Native avec Expo SDK 51
- **Langage** : JavaScript
- **UI** : React Native Components
- **Navigation** : React Navigation (si utilisé)
- **Backend** : Flask (Python) - API REST

## 📋 Prérequis

- Node.js 18+ 
- npm ou yarn
- Expo CLI
- Compte Expo (pour build)

## 🚀 Installation

```bash
# Cloner le repository
git clone https://github.com/lamarrentcar/lamar-rent-car-app.git
cd lamar-rent-car-app

# Installer les dépendances
npm install

# Lancer l'application en développement
npm start
```

## 📦 Build APK

### Via Expo Application Services (EAS)

```bash
# Installer EAS CLI
npm install -g eas-cli

# Se connecter
eas login

# Lancer le build Android
eas build --platform android --profile production
```

Le build prend environ 10-15 minutes. L'APK sera disponible sur https://expo.dev

## 📱 Structure du Projet

```
lamar-rent-car-app/
├── App.js              # Point d'entrée principal
├── index.js            # Fichier d'index
├── app.json            # Configuration Expo
├── eas.json            # Configuration EAS Build
├── package.json        # Dépendances npm
├── assets/             # Images, icônes, splash screen
│   ├── icon.png
│   ├── splash.png
│   └── favicon.png
└── README.md           # Ce fichier
```

## 🎨 Fonctionnalités

- ✅ Catalogue de voitures avec photos
- ✅ Détails complets de chaque véhicule
- ✅ Système de réservation
- ✅ Interface multilingue (FR/AR)
- ✅ Contact direct (téléphone/WhatsApp)
- ✅ Design responsive et moderne
- ✅ Paiement en espèces uniquement

## 📞 Contact

- **Entreprise** : Lamar Rent Car
- **Téléphone** : +212644965644
- **Email** : lamarrentcar@gmail.com
- **GitHub** : https://github.com/lamarrentcar

## 📄 Licence

© 2025 Lamar Rent Car. Tous droits réservés.

## 🔧 Configuration

### app.json

Le fichier `app.json` contient la configuration principale de l'application :
- Nom et slug de l'application
- Icône et splash screen
- Permissions Android
- Package name : `com.lamarrentcar.app`

### eas.json

Configuration pour EAS Build :
- Profile de production pour APK
- Version CLI minimale requise

## 🐛 Dépannage

### Erreur de build

Si le build échoue :
1. Vérifier que toutes les dépendances sont installées
2. Vérifier la configuration dans `app.json`
3. Consulter les logs sur https://expo.dev

### Application crash

Si l'application crash :
1. Vérifier les logs avec `npx expo start`
2. Tester sur différents appareils
3. Rebuilder l'APK

## 📈 Roadmap

- [ ] Ajout de paiement en ligne
- [ ] Système de notifications push
- [ ] Historique des réservations
- [ ] Programme de fidélité
- [ ] Version iOS

## 🤝 Contribution

Ce projet est privé et maintenu par Lamar Rent Car.

---

**Développé avec ❤️ pour Lamar Rent Car**
