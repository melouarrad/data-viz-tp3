# Visualisation interactive des déchets DEEE en France (2009–2021)

**Université Claude Bernard Lyon 1 · Master 2 (2026–2027)**  
**UE :** Visualisation interactive de données — **TP3 : Visualisation de données spatiales avec D3.js**

## Auteurs
* **YAGBASAN Aleyna**
* **EL OUARRAD Mariam**

## Aperçu en ligne
La visualisation est hébergée et accessible directement via GitHub Pages :  
👉 **[https://melouarrad.github.io/data-viz-tp3/](https://melouarrad.github.io/data-viz-tp3/)**

---

## Objectif du projet
Réaliser une carte choroplèthe interactive de la France métropolitaine illustrant l'évolution des tonnages de **Déchets d'Équipements Électriques et Électroniques (DEEE)** collectés en déchèterie par département entre **2009 et 2021**.

## Fonctionnalités implémentées
* **Projection cartographique :** Configuration d'une projection conique conforme de Lambert (`d3.geoConicConformal`) centrée sur la France métropolitaine.
* **Traitement et jointure multi-années :** Filtrage des données de l'ADEME sur la catégorie `DEEE`, nettoyage du typage numérique (`parseFloat` avec gestion des séparateurs décimaux) et indexation des tonnages par code département (`C_DEPT`) et par année.
* **Échelle chromatique dynamique :** Calcul automatique des bornes minimale et maximale (`d3.extent`) sur l'ensemble de la période afin d'assurer une comparaison cohérente d'une année à l'autre (`d3.scaleSequential(d3.interpolateBlues)`).
* **Navigation temporelle :** Curseur interactif (`<input type="range">`) permettant de parcourir les années d'observation (`2009`, `2011`, `2013`, `2015`, `2017`, `2019`, `2021`) avec transitions fluides (`400 ms`).
* **Info-bulle dynamique (Tooltip) :** Affichage au survol du nom du département, de son code et du tonnage exact correspondant à l'année sélectionnée.

---

## Structure du dépôt
```text
├── index.html                                # Structure de la page web et import de D3.js v7
├── style.css                                 # Mise en page, style de la carte et de l'info-bulle
├── script.js                                 # Chargement des données, jointure et rendu D3.js
├── departements-version-simplifiee.geojson   # Fond de carte des départements français
├── mesDonnees.csv                            # Jeu de données des tonnages de déchets (ADEME)
└── README.md                                 # Documentation du projet
