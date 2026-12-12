Installer sur nouveau PC (avec XAMPP)
1. Logiciels à installer
XAMPP → PHP + MySQL inclus
Node.js
Python 3
2. Je te crée un install.bat qui fait tout automatiquement
Créé
install.bat
+64
-0
Aussi il faut mettre à jour backend/.env pour pointer vers XAMPP MySQL. Vérifions ton .env actuel :

Exécuté
Vérifier config DB actuelle
Parfait — DB_PASSWORD= vide c'est exactement la config XAMPP par défaut. Rien à changer.

Sur le nouveau PC — 3 étapes seulement
1. Installer XAMPP + Node.js + Python
2. Copier le dossier Pointage_Sys
3. Double-cliquer install.bat  →  tout se fait automatiquement
4. Double-cliquer start.bat    →  l'app démarre
Important : Avant install.bat, démarrer Apache et MySQL dans XAMPP Control Panel.