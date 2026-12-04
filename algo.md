# Partie 2 : algorithme de la commande

## Pseudo-code

```
ALGORITHME PrixCommande
VARIABLES
    nb : entier
    i : entier
    prix : réel
    quantite : entier
    total : réel
    remise : réel
    livraison : réel
    aPayer : réel
DÉBUT
    total ← 0
    LIRE nb
    POUR i DE 1 À nb FAIRE
        LIRE prix
        LIRE quantite
        total ← total + (prix * quantite)
    FIN POUR
    SI total >= 500 ALORS
        remise ← total * 0.10
    SINON SI total >= 300 ALORS
        remise ← total * 0.05
    SINON
        remise ← 0
    FIN SI
    SI (total - remise) < 200 ALORS
        livraison ← 30
    SINON
        livraison ← 0
    FIN SI
    aPayer ← total - remise + livraison
    AFFICHER total
    AFFICHER remise
    AFFICHER livraison
    AFFICHER aPayer
FIN
```

## Tableau de suivi

Commande : 2 produits. Produit 1 : 120 DH × 2. Produit 2 : 72 DH × 1.

| Instruction | nb | i | prix | quantite | total | remise | livraison | aPayer |
|---|---|---|---|---|---|---|---|---|
| total ← 0 | - | - | - | - | 0 | - | - | - |
| LIRE nb | 2 | - | - | - | 0 | - | - | - |
| i = 1, LIRE prix et quantite | 2 | 1 | 120 | 2 | 0 | - | - | - |
| total ← 0 + (120 × 2) | 2 | 1 | 120 | 2 | 240 | - | - | - |
| i = 2, LIRE prix et quantite | 2 | 2 | 72 | 1 | 240 | - | - | - |
| total ← 240 + (72 × 1) | 2 | 2 | 72 | 1 | 312 | - | - | - |
| remise : total >= 500 ? Non, total >= 300 ? Oui, remise ← 312 × 0,05 | 2 | 2 | 72 | 1 | 312 | 15,6 | - | - |
| livraison : (312 - 15,6) = 296,4 < 200 ? Non, livraison ← 0 | 2 | 2 | 72 | 1 | 312 | 15,6 | 0 | - |
| aPayer ← 312 - 15,6 + 0 | 2 | 2 | 72 | 1 | 312 | 15,6 | 0 | 296,4 |
| AFFICHER total, remise, livraison, aPayer | 2 | 2 | 72 | 1 | 312 | 15,6 | 0 | 296,4 |
