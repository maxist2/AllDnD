import { useEffect, useState } from "react";
import { Badge, Card, Col, Row } from "react-bootstrap";

interface Personaje {
  alineamiento: string;
  clase1: string;
  clase2: string;
  experiencia: number;
  jugador: string;
  nivel1: number;
  nivel2: number;
  niveltotal: number;
  nombre: string;
  raza: string;
  trasfondo: string;
}

const Pj_info = () => {
  const [Datos, setDatos] = useState<any>(null);
  useEffect(() => {
    fetch("/api/user/pj1/Datos")
      .then((res) => res.json())
      .then((data) => {
        console.log("Datos recibidos:", data);
        setDatos(data);
      })
      .catch((err) => console.error("Error al cargar habilidades:", err));
  }, []);

  if (!Datos) {
    return null;
  }

  //   Incluye:

  //  Nombre del personaje
  //  Clase y nivel (por ejemplo: Guerrero nivel 3)
  //  Trasfondo (origen o historia antes de ser aventurero)
  //  Jugador (tu nombre)
  //  Raza (elfo, humano, tiefling, etc.)
  //  Alineamiento (por ejemplo: Caótico bueno)
  //  Puntos de experiencia (XP)

  return (
    <>
      <Card>
        <Card.Header className="d-flex justify-content-between align-items-center">
          <span>
            {Datos.nombre + " "}
            <Badge bg="info" text="xl">
              Lv.{Datos.niveltotal}
            </Badge>
          </span>
          <span>{Datos.jugador}</span>
        </Card.Header>

        <Card.Body>
          <table>
            <tbody>
              <div className="d-flex justify-content-between align-items-center">
                <div className="nivel1 d-flex gap-2">
                  <h5>
                    <Badge bg="secondary" text="xl">
                      {Datos.clase1}
                    </Badge>
                  </h5>
                  <h5>
                    <Badge bg="info" text="xl">
                      Lv.{Datos.nivel1}
                    </Badge>
                  </h5>
                </div>

                <div
                  className={`nivel2 d-flex gap-2 ${
                    Datos.clase2 === "none" ? "d-none" : ""
                  }`}
                >
                  <h5>
                    <Badge bg="secondary" text="xl">
                      {Datos.clase2}
                    </Badge>
                  </h5>
                  <h5>
                    <Badge bg="info" text="xl">
                      Lv.{Datos.nivel2}
                    </Badge>
                  </h5>
                </div>
              </div>
            </tbody>
          </table>
        </Card.Body>
      </Card>
    </>
  );
};

export default Pj_info;
