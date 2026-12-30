#!/usr/bin/env python3
"""Revisa la web antes de publicarla. Uso: python scripts/comprobar.py

Falla si hay enlaces internos rotos, imágenes que no existen o sin texto
alternativo, páginas sin título o con un número de <h1> distinto de uno, o
páginas que no se pueden alcanzar desde el menú, el pie o el resto de páginas.
"""
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlparse

RAIZ = Path(__file__).resolve().parent.parent
PREFIJO_PAGES = "/mariotech/"
PESO_MAXIMO_KB = 400


class Lector(HTMLParser):
    def __init__(self):
        super().__init__()
        self.rutas, self.ids, self.sin_alt, self.h1, self.titulo = [], set(), 0, 0, False

    def handle_starttag(self, etiqueta, atributos):
        a = dict(atributos)
        if a.get("id"):
            self.ids.add(a["id"])
        for clave in ("href", "src"):
            if a.get(clave):
                self.rutas.append(a[clave])
        if etiqueta == "img" and "alt" not in a:
            self.sin_alt += 1
        self.h1 += etiqueta == "h1"
        self.titulo |= etiqueta == "title"


def leer(archivo):
    lector = Lector()
    lector.feed(archivo.read_text(encoding="utf-8"))
    return lector


def main():
    errores, avisos = [], []
    paginas = {p: leer(p) for p in [RAIZ / "index.html", RAIZ / "404.html", *sorted((RAIZ / "public").glob("*.html"))]}

    # Enlaces del menú y del pie, que están en js/sitio.js
    sitio = (RAIZ / "js/sitio.js").read_text(encoding="utf-8")
    alcanzables = {RAIZ / "index.html", RAIZ / "404.html"}
    for ruta in re.findall(r'"(public/[\w-]+\.html)"', sitio):
        alcanzables.add(RAIZ / ruta)
        if not (RAIZ / ruta).exists():
            errores.append(f"js/sitio.js: no existe {ruta}")

    for pagina, lector in paginas.items():
        nombre = pagina.relative_to(RAIZ).as_posix()
        if not lector.titulo:
            errores.append(f"{nombre}: falta <title>")
        if lector.h1 != 1:
            errores.append(f"{nombre}: tiene {lector.h1} <h1> y debe tener uno")
        if lector.sin_alt:
            errores.append(f"{nombre}: {lector.sin_alt} imagen(es) sin alt")
        texto = pagina.read_text(encoding="utf-8")
        if not texto.lstrip().lower().startswith("<!doctype html>") or "```" in texto:
            errores.append(f"{nombre}: hay restos de texto pegado fuera del HTML")
        if "PENDIENTE" in texto:
            avisos.append(f"{nombre}: contenido pendiente")

        for ruta in lector.rutas:
            url = urlparse(ruta)
            if url.scheme or url.netloc:
                continue
            if url.path.startswith(PREFIJO_PAGES):
                destino = RAIZ / unquote(url.path[len(PREFIJO_PAGES):])
            elif url.path.startswith("/"):
                errores.append(f"{nombre}: {ruta} empieza por / y se romperá en GitHub Pages")
                continue
            else:
                destino = (pagina.parent / unquote(url.path)).resolve() if url.path else pagina
            if not destino.exists():
                errores.append(f"{nombre}: no existe {ruta}")
            elif destino in paginas:
                if destino != pagina:
                    alcanzables.add(destino)
                if url.fragment and url.fragment not in paginas[destino].ids:
                    errores.append(f"{nombre}: no existe el ancla {ruta}")

    for pagina in set(paginas) - alcanzables:
        errores.append(f"{pagina.relative_to(RAIZ)}: ninguna página enlaza aquí")

    for archivo in (RAIZ / "data").glob("*.json"):
        try:
            json.loads(archivo.read_text(encoding="utf-8"))
        except ValueError as fallo:
            errores.append(f"data/{archivo.name}: JSON no válido ({fallo})")

    for imagen in (RAIZ / "images").rglob("*"):
        if imagen.is_file() and imagen.stat().st_size > PESO_MAXIMO_KB * 1024:
            avisos.append(f"{imagen.relative_to(RAIZ)}: pesa más de {PESO_MAXIMO_KB} KB, conviene reducirla")

    for texto in avisos:
        print("AVISO ", texto)
    for texto in errores:
        print("ERROR ", texto)
    print(f"{len(paginas)} páginas revisadas: {len(errores)} errores, {len(avisos)} avisos")
    return 1 if errores else 0


if __name__ == "__main__":
    sys.exit(main())
