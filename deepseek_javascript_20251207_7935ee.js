// Script d'optimisation des images (à exécuter avant upload)
const imageOptimization = {
    format: 'WebP',      // Format moderne
    quality: 75,         // Compression optimale
    maxWidth: 1200,      // Largeur maximale
    maxHeight: 800,      // Hauteur maximale
    resolution: 72,      // DPI pour web
    lazyLoad: true       // Chargement différé
};