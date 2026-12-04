const produits = [
    { id: 1, nom: "Huile d'argan cosmétique", categorie: "beauté", prix: 120, stock: 14 },
    { id: 2, nom: "Huile d'argan alimentaire", categorie: "cuisine", prix: 150, stock: 8 },
    { id: 3, nom: "Amlou", categorie: "cuisine", prix: 72, stock: 0 },
    { id: 4, nom: "Savon à l'argan", categorie: "beauté", prix: 25, stock: 40 },
    { id: 5, nom: "Miel de thym", categorie: "cuisine", prix: 90, stock: 6 },
    { id: 6, nom: "Crème à l'argan", categorie: "beauté", prix: 60, stock: 0 },
    { id: 7, nom: "Ghassoul", categorie: "beauté", prix: 35, stock: 22 },
    { id: 8, nom: "Huile de figue de Barbarie", categorie: "beauté", prix: 220, stock: 3 }
];

// Fonction 1 : afficherCatalogue(produits)
function afficherCatalogue(produits) {
    for (const p of produits) {
        console.log(p.id + ". " + p.nom + " : " + p.prix + " DH (" + p.stock + " en stock)");
    }
}

// Fonction 2 : produitsDisponibles(produits)
function produitsDisponibles(produits) {
    return produits.filter(function (p) {
        return p.stock > 0;
    });
}

// Fonction 3 : chercher(produits, mot)
function chercher(produits, mot) {
    const motMinuscule = mot.toLowerCase();
    return produits.filter(function (p) {
        return p.nom.toLowerCase().includes(motMinuscule);
    });
}

// Fonction 4 : valeurDuStock(produits)
function valeurDuStock(produits) {
    let total = 0;
    for (const p of produits) {
        total = total + (p.prix * p.stock);
    }
    return total;
}

// Fonction 5 : plusCher(produits)
function plusCher(produits) {
    let max = produits[0];
    for (const p of produits) {
        if (p.prix > max.prix) {
            max = p;
        }
    }
    return max;
}

// Fonction 6 : parCategorie(produits, categorie)
function parCategorie(produits, categorie) {
    const filtres = produits.filter(function (p) {
        return p.categorie === categorie;
    });
    const tries = filtres.slice().sort(function (a, b) {
        return a.prix - b.prix;
    });
    return tries.map(function (p) {
        return p.nom;
    });
}

// Fonction 7 : commander(produits, id, quantite)
function commander(produits, id, quantite) {
    const produit = produits.find(function (p) {
        return p.id === id;
    });
    if (!produit) {
        return "Produit introuvable";
    }
    if (quantite > produit.stock) {
        return "Stock insuffisant";
    }
    produit.stock = produit.stock - quantite;
    return "Commande validée : " + (produit.prix * quantite) + " DH";
}

// Fonction 8 : rapportJSON(produits)
function rapportJSON(produits) {
    const ruptures = produits
        .filter(function (p) {
            return p.stock === 0;
        })
        .map(function (p) {
            return p.nom;
        });
    return JSON.stringify({
        nbProduits: produits.length,
        valeurStock: valeurDuStock(produits),
        ruptures: ruptures
    });
}

// Tests
afficherCatalogue(produits);
console.log("Disponibles :", produitsDisponibles(produits).length);
console.log("Recherche ARGAN :", chercher(produits, "ARGAN"));
console.log("Recherche pizza :", chercher(produits, "pizza"));
console.log("Valeur du stock :", valeurDuStock(produits));
console.log("Plus cher :", plusCher(produits).nom);
console.log("Cuisine :", parCategorie(produits, "cuisine"));
console.log("Beauté :", parCategorie(produits, "beauté"));
console.log("Rapport JSON :", rapportJSON(produits));
console.log("Commander 99, 1 :", commander(produits, 99, 1));
console.log("Commander 3, 1 :", commander(produits, 3, 1));
console.log("Commander 4, 10 :", commander(produits, 4, 10));
console.log("Stock du savon après commande :", produits.find(function (p) { return p.id === 4; }).stock);
