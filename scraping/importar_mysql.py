import csv
import mysql.connector

# Connexión a MySQL
conn = mysql.connector.connect(
    host="localhost",
    user="root",
    password="Aba16062000*",
    port=3306,
    database="telkron_db"
)
cursor = conn.cursor()

# Importar el CSV
insertados = 0
ignorados = 0

with open("telkron_propre.csv", "r", encoding="utf-8-sig") as f:
    reader = csv.DictReader(f)
    for row in reader:
        try:
            cursor.execute("""
                INSERT INTO productos (codigo, descripcion, categoria, subcategoria)
                VALUES (%s, %s, %s, %s)
            """, (
                row["code"],
                row["description"],
                row["categorie"],
                row["sous_categorie"]
            ))
            insertados += 1
        except mysql.connector.errors.IntegrityError:
            ignorados += 1

conn.commit()
cursor.close()
conn.close()

print(f"✅ {insertados} productos importados en MySQL")
print(f"⚠️  {ignorados} duplicados ignorados")

