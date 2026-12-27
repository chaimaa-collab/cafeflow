SELECT p.nom, p.prix, c.nom AS categorie
FROM produits p JOIN categories c ON p.categorie_id = c.id;

SELECT p.nom, SUM(cp.quantite) AS total_vendu
FROM commande_produit cp JOIN produits p ON cp.produit_id = p.id
GROUP BY p.id ORDER BY total_vendu DESC;

SELECT nom, stock FROM produits WHERE stock < 10;