# CV y carta de presentación

Fuentes y PDF de mis CV. Los tres CV en español que se descargan desde pedrogomez.dev son
`/CV_Pedro_Agentic.pdf` (el principal), `/CV_Pedro_Java.pdf` y `/CV_Pedro_Python.pdf`, en la raíz del repositorio; esta carpeta no se publica en la web
(está en `.vercelignore`).

| Fuente | PDF |
|---|---|
| `cv-agentic.html` | `../CV_Pedro_Agentic.pdf` |
| `cv-agentic-en.html` | `CV_Pedro_Agentic_EN.pdf` |
| `cv-java.html` | `../CV_Pedro_Java.pdf` |
| `cv-python.html` | `../CV_Pedro_Python.pdf` |
| `cv-java-en.html` | `CV_Pedro_Gomez_Java_EN.pdf` |
| `cv-python-en.html` | `CV_Pedro_Gomez_Python_QA_EN.pdf` |
| `carta-presentacion.html` | `Carta_Presentacion_Pedro_Gomez.pdf` |
| `01_CV_Java_ATS.html` | `01_CV_Java_ATS.pdf` (versión de una columna para filtros ATS) |

## Regenerar un PDF

Falta `cv-assets/ScalaSans-RegularLF.otf`: es una tipografía comercial y no se sube a un repositorio público.
Está en `.gitignore`. Cópiala desde la carpeta `cv-assets` de `encontrar-trabajo-tech` (en Google Drive) antes de imprimir; sin ella se usa Asap.

```
"C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --no-pdf-header-footer --print-to-pdf="%CD%\cv\CV_Pedro_Java.pdf" "file:///%CD:\=/%/cv/cv-java.html"
```

Comprobar después: los CV tienen 2 páginas y la página 2 empieza por «Proyectos»; la carta, 1 página.
Asap (Omnibus-Type) se distribuye con licencia SIL Open Font License 1.1.
