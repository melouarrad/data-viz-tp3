const width = 800;
const height = 650;

const svg = d3.select("#map")
  .append("svg")
  .attr("width", width)
  .attr("height", height);

const projection = d3.geoConicConformal()
  .center([2.454071, 46.279229])
  .scale(2800)
  .translate([width / 2, height / 2]);

const path = d3.geoPath().projection(projection);

// Échelle de couleur séquentielle
const color = d3.scaleSequential(d3.interpolateBlues);

// Sélection du tooltip (Étape 5)
const tooltip = d3.select("#tooltip");

// Liste des années disponibles sur le slider (Étape 8)
const annees = ["2009", "2011", "2013", "2015", "2017", "2019", "2021"];
let anneeActuelle = "2009";

Promise.all([
  d3.json("departements-version-simplifiee.geojson"),
  d3.csv("mesDonnees.csv")
]).then(function([json, data]) {

  // 1. Filtrer uniquement les déchets DEEE
  const deeeData = data.filter(row => row.L_TYP_REG_DECHET === "DEEE");

  // 2. Calculer le domaine dynamique min/max
  const [minVal, maxVal] = d3.extent(deeeData, row => {
    const val = parseFloat(String(row.TONNAGE_T).replace(",", "."));
    return isNaN(val) ? 0 : val;
  });
  color.domain([minVal, maxVal]);

  // 3. Jointure des données par département et par année
  json.features.forEach(feature => {
    const codeDept = String(feature.properties.code).trim().padStart(2, "0");
    feature.properties.valeursParAnnee = {};

    const lignesDept = deeeData.filter(row => {
      return row.C_DEPT && String(row.C_DEPT).trim().padStart(2, "0") === codeDept;
    });

    lignesDept.forEach(row => {
      const val = parseFloat(String(row.TONNAGE_T).replace(",", "."));
      feature.properties.valeursParAnnee[row.ANNEE.trim()] = isNaN(val) ? 0 : val;
    });
  });

  // 4. Création initiale des tracés et gestion du survol (Tooltip - Étape 5)
  svg.selectAll("path")
    .data(json.features)
    .join("path")
    .attr("d", path)
    .on("mouseover", function(event, d) {
      const val = d.properties.valeursParAnnee[anneeActuelle];
      const texteTonnage = val !== undefined ? val.toLocaleString("fr-FR") + " t" : "Donnée indisponible";

      tooltip.style("opacity", 1)
        .html(`<strong>${d.properties.nom} (${d.properties.code})</strong><br>Année ${anneeActuelle} : ${texteTonnage}`);
    })
    .on("mousemove", function(event) {
      tooltip.style("left", (event.pageX + 12) + "px")
        .style("top", (event.pageY - 20) + "px");
    })
    .on("mouseout", function() {
      tooltip.style("opacity", 0);
    });

  // 5. Fonction de mise à jour des couleurs de la carte (Étape 7)
  function drawMap(annee) {
    anneeActuelle = annee;

    svg.selectAll("path")
      .transition()
      .duration(400)
      .style("fill", function(d) {
        const val = d.properties.valeursParAnnee[annee];
        return val ? color(val) : "#eee";
      });
  }

  // Affichage initial sur 2009
  drawMap(anneeActuelle);

  // 6. Écouteur sur le slider HTML (Étape 8)
  d3.select("#slider").on("input", function() {
    const anneeChoisie = annees[this.value];
    d3.select("#annee-label").text(anneeChoisie);
    drawMap(anneeChoisie);
  });

}).catch(function(error) {
  console.error("Erreur lors du chargement :", error);
});