import csv
import re

def nettoyer_sous_categorie(texte):
    # Supprimer les répétitions : "Electrónica > Electrónica > Bases Red" → "Bases Red"
    parties = [p.strip() for p in texte.split(">")]
    # Garder seulement les parties uniques en conservant l'ordre
    vues = set()
    resultat = []
    for p in parties:
        if p not in vues:
            vues.add(p)
            resultat.append(p)
    return " > ".join(resultat)

# Lire et nettoyer
produits = []
with open("telkron_catalogue.csv", "r", encoding="utf-8-sig") as f:
    reader = csv.DictReader(f)
    for row in reader:
        row["sous_categorie"] = nettoyer_sous_categorie(row["sous_categorie"])
        produits.append(row)

# Sauvegarder
with open("telkron_propre.csv", "w", newline="", encoding="utf-8-sig") as f:
    writer = csv.DictWriter(f, fieldnames=["code","description","categorie","sous_categorie"])
    writer.writeheader()
    writer.writerows(produits)

print(f"✅ {len(produits)} produits nettoyés → telkron_propre.csv")
