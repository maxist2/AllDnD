import subprocess
import os
import sys
import time
import threading
import itertools


def activate_venv():
    # Preferir la venv dentro de backend if existe
    base_dir = os.path.dirname(__file__)
    backend_venv_win = os.path.join(
        base_dir, "backend", ".venv", "Scripts", "python.exe"
    )
    backend_venv_unix = os.path.join(base_dir, "backend", ".venv", "bin", "python")

    if os.name == "nt":  # Windows
        if os.path.exists(backend_venv_win):
            return backend_venv_win
        # fallback to project-level venv
        project_venv = os.path.join(base_dir, "venv", "Scripts", "python.exe")
        if os.path.exists(project_venv):
            return project_venv
        # last resort: current python interpreter
        return sys.executable

    # Unix-like
    if os.path.exists(backend_venv_unix):
        return backend_venv_unix
    project_venv = os.path.join(base_dir, "venv", "bin", "python")
    if os.path.exists(project_venv):
        return project_venv
    return sys.executable


def run_backend():
    print("Iniciando el backend...")
    backend_path = os.path.join(os.path.dirname(__file__), "backend")
    python_executable = activate_venv()
    backend_process = subprocess.Popen(
        [python_executable, "main.py"],
        cwd=backend_path,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        universal_newlines=True,
    )
    return backend_process


def run_frontend():
    print("Iniciando el frontend...")
    frontend_path = os.path.join(os.path.dirname(__file__), "frontend")
    frontend_process = subprocess.Popen(
        ["npm", "run", "dev"],
        cwd=frontend_path,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        universal_newlines=True,
        shell=True,
    )
    return frontend_process


def _spinner(message, stop_event, backend_proc=None, frontend_proc=None, interval=0.12):
    """Mostrar un spinner en la misma línea con el estado de los procesos.

    Si se pasan procesos, muestra si están RUNNING o EXITED.
    """
    spinner = itertools.cycle(
        ["\uee06", "\uee07", "\uee08", "\uee09", "\uee0a", "\uee0b"]
    )
    try:
        while not stop_event.is_set():
            s = next(spinner)
            status_parts = []
            if backend_proc is not None:
                status_parts.append(
                    f"backend:{'RUN' if backend_proc.poll() is None else 'EXIT'}"
                )
            if frontend_proc is not None:
                status_parts.append(
                    f"frontend:{'RUN' if frontend_proc.poll() is None else 'EXIT'}"
                )
            status = " ".join(status_parts) if status_parts else ""
            text = f"{message} {s} {status}"
            # write with carriage return to overwrite the line
            sys.stdout.write("\r" + text + " " * 10)
            sys.stdout.flush()
            time.sleep(interval)
    except Exception:
        pass
    finally:
        # clear line when stopping
        sys.stdout.write("\r" + " " * 80 + "\r")
        sys.stdout.flush()


def main():
    try:
        # Iniciar el backend
        backend_process = run_backend()

        # Spinner mientras el backend arranca
        stop_event = threading.Event()
        spinner_thread = threading.Thread(
            target=_spinner,
            args=("Iniciando servicios", stop_event, backend_process, None),
        )
        spinner_thread.start()

        # esperar un breve periodo para que el backend se levante
        time.sleep(2)

        # Iniciar el frontend
        frontend_process = run_frontend()

        # actualizar spinner para mostrar ambos procesos
        # reiniciar el spinner thread con referencias a ambos procesos
        stop_event.set()
        spinner_thread.join()

        stop_event = threading.Event()
        spinner_thread = threading.Thread(
            target=_spinner,
            args=(
                "Aplicación corriendo",
                stop_event,
                backend_process,
                frontend_process,
            ),
        )
        spinner_thread.start()

        print("\n" * 15)
        print("Backend URL: http://127.0.0.1:5000")
        print("Frontend URL: http://localhost:5173")
        print("¡Aplicación iniciada! Presiona Ctrl+C para detener...")

        # Mantener los procesos ejecutándose mientras el spinner indica estado
        while True:
            time.sleep(1)

    except KeyboardInterrupt:
        print("\nDeteniendo la aplicación...")
        try:
            backend_process.terminate()
        except Exception:
            pass
        try:
            frontend_process.terminate()
        except Exception:
            pass
        # stop spinner
        try:
            stop_event.set()
            spinner_thread.join(timeout=1)
        except Exception:
            pass
        sys.exit(0)
    except Exception as e:
        print(f"Error: {str(e)}")
        sys.exit(1)


if __name__ == "__main__":
    main()
