# Proyecto: pruebas

Este repositorio contiene dos carpetas principales:

- `backend/`: código y dependencias del backend en Python.
- `frontend/`: aplicación frontend construida con Vite (React).

## Objetivo

Proveer una estructura de ejemplo para una aplicación fullstack con instrucciones para instalar y ejecutar tanto el backend como el frontend en Windows.

## Requisitos

- Windows 10/11
- Python 3.10+ (o la versión usada en el entorno virtual)
- Node.js 16+ y npm/pnpm/yarn
- PowerShell (se proveen comandos para PowerShell)

## Estructura

- `backend/` - código del servidor Python y `requirements.txt`.
- `frontend/` - proyecto frontend (Vite + React).

## Inicio rápido

1. Backend (PowerShell):

```powershell
cd backend
python -m venv venv
; .\venv\Scripts\Activate.ps1
pip install -r requirements.txt
# reemplaza por el comando para ejecutar el servidor (por ejemplo: flask run)
```

2. Frontend (PowerShell):

```powershell
cd frontend
npm install
npm run dev
```

## Notas adicionales

- Ajusta los puertos y variables de entorno según sea necesario.
- Si encuentras problemas con permisos al activar el entorno virtual en PowerShell, ejecuta: `Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass`.

---

Si quieres, puedo personalizar los README con más detalles o añadir ejemplos de endpoints del backend y scripts npm.
