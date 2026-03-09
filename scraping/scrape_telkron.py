import requests
from bs4 import BeautifulSoup
import csv
import time

BASE_URL = "http://www.telkron.es/asp"
headers = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"}

def fetch_page(url):
    try:
        response = requests.get(url, headers=headers, timeout=10)
        response.encoding = "windows-1252"
        return BeautifulSoup(response.text, "html.parser")
    except Exception as e:
        print(f"  ⚠️ Erreur : {e}")
        return None

def extraire_produits(url, categorie, sous_categorie):
    produits = []
    soup = fetch_page(url)
    if not soup:
        return produits

    # Chercher tous les liens VER — chaque produit a un lien javascript:abrirventana
    liens_ver = soup.find_all("a", href=lambda h: h and "verpro.asp" in h)
    
    for lien in liens_ver:
        # Remonter à la ligne du tableau parent
        tr = lien.find_parent("tr")
        if not tr:
            continue
        cols = tr.find_all("td")
        
        code = ""
        description = ""
        
        for col in cols:
            texte = col.get_text(strip=True)
            # Le code est court et sans espaces
            if not code and texte and len(texte) > 2 and " " not in texte and len(texte) < 30:
                code = texte
            # La description est longue
            elif not description and texte and len(texte) > 5 and texte != code:
                description = texte

        # Extraire le code depuis l'URL si pas trouvé dans le tableau
        if not code:
            href = lien.get("href", "")
            import re
            match = re.search(r"codpro=([^&'\"]+)", href)
            if match:
                code = match.group(1)

        if code and description:
            produits.append({
                "code": code,
                "description": description,
                "categorie": categorie,
                "sous_categorie": sous_categorie
            })

    # Si rien trouvé avec VER, essayer javascript:abrirventana
    if not produits:
        liens_js = soup.find_all("a", href=lambda h: h and "abrirventana" in str(h))
        for lien in liens_js:
            href = str(lien.get("href", ""))
            import re
            match = re.search(r"codpro=([^&'\"]+)", href)
            if match:
                code = match.group(1)
                tr = lien.find_parent("tr")
                description = ""
                if tr:
                    for col in tr.find_all("td"):
                        t = col.get_text(strip=True)
                        if t and len(t) > 5 and t != code and "VER" not in t:
                            description = t
                            break
                if code:
                    produits.append({
                        "code": code,
                        "description": description,
                        "categorie": categorie,
                        "sous_categorie": sous_categorie
                    })

    return produits

def explorer_categorie(url, categorie, sous_categorie="", profondeur=0):
    if profondeur > 4:
        return []

    produits = []
    soup = fetch_page(url)
    if not soup:
        return []

    links = soup.find_all("a", href=True)
    for link in links:
        href = link["href"]
        texte = link.get_text(strip=True)

        if not texte or len(texte) < 2:
            continue
        if any(x in href.lower() for x in ["javascript", "mailto", "http", "rma", "empresa", "solicitar"]):
            continue

        sous_nom = f"{sous_categorie} > {texte}" if sous_categorie else texte

        if "subfamilia.asp" in href:
            full_url = f"{BASE_URL}/{href}"
            print(f"{'  ' * profondeur}📁 {texte}")
            produits += explorer_categorie(full_url, categorie, sous_nom, profondeur + 1)
            time.sleep(0.3)

        elif "herramientas.asp" in href or "productos.asp" in href:
            full_url = f"{BASE_URL}/{href}"
            print(f"{'  ' * profondeur}📦 {texte}", end=" ")
            nouveaux = extraire_produits(full_url, categorie, sous_nom)
            print(f"→ {len(nouveaux)} produits")
            produits += nouveaux
            time.sleep(0.3)

    return produits

# =====================
# LANCEMENT
# =====================
CATEGORIES = [
    ("subfamilia.asp?id=1",  "Electronica"),
    ("subfamilia.asp?id=4",  "Instrumentacion"),
    ("subfamilia.asp?id=2",  "Informatica"),
]

tous_produits = []

for path, nom_cat in CATEGORIES:
    print(f"\n{'='*50}")
    print(f"🔍 {nom_cat}")
    print(f"{'='*50}")
    url = f"{BASE_URL}/{path}"
    produits = explorer_categorie(url, nom_cat)
    tous_produits += produits
    print(f"✅ {nom_cat} : {len(produits)} produits")

# Dédoublonner
seen = set()
uniques = []
for p in tous_produits:
    if p["code"] not in seen:
        seen.add(p["code"])
        uniques.append(p)

print(f"\n{'='*50}")
print(f"✅ TOTAL UNIQUE : {len(uniques)} produits")
print(f"{'='*50}")

# CSV
with open("telkron_catalogue.csv", "w", newline="", encoding="utf-8-sig") as f:
    writer = csv.DictWriter(f, fieldnames=["code", "description", "categorie", "sous_categorie"])
    writer.writeheader()
    writer.writerows(uniques)

print("✅ Fichier : telkron_catalogue.csv")

# Aperçu
print("\n--- APERÇU (20 premiers) ---")
for p in uniques[:20]:
    print(f"[{p['categorie']}] {p['code']} | {p['description'][:60]}")