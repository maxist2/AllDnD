# Backend

Este directorio contiene el backend en Python.

## Requisitos

- Python 3.10+ instalado
- PowerShell (Windows)

## Entorno virtual

Desde PowerShell (en Windows):

```powershell
cd backend
python -m venv venv
; .\venv\Scripts\Activate.ps1
pip install -r requirmenst.txt
```

Nota: el archivo de dependencias en este proyecto se llama `requirmenst.txt` (posible typo). Si corresponde, renómbralo a `requirements.txt` y actualiza el README.

## Ejecutar el servidor

El comando para iniciar el servidor depende de la implementación. Algunos ejemplos comunes:

- Flask (si el proyecto usa Flask):

```powershell
# exporta variable de entorno para Flask (Windows PowerShell)
$env:FLASK_APP = "app.py"
$env:FLASK_ENV = "development"
flask run --host=0.0.0.0 --port=5000
```

- Ejecutar un script directamente:

```powershell
python app.py
```

## Tests

Si existen tests, ejecuta:

```powershell
pytest
```

## Notas

- Si tienes problemas al activar el entorno virtual en PowerShell, puedes ejecutar:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

- Revisa y corrige el nombre `requirmenst.txt` a `requirements.txt` si fue un error tipográfico.
