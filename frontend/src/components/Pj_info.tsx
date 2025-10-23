import { useEffect, useState } from "react";
import { Badge, Card, Col, ProgressBar, Row } from "react-bootstrap";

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
  const XP_TABLE: number[] = [
    0, 300, 900, 2700, 6500, 14000, 23000, 34000, 48000, 64000, 85000, 100000,
    120000, 140000, 165000, 195000, 225000, 265000, 305000, 355000,
  ];
  //   Incluye:

  //  Nombre del personaje
  //  Clase y nivel
  //  Trasfondo
  //  Jugador
  //  Raza
  //  Alineamiento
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
          <table className="w-100">
            <tbody>
              <tr className="d-flex justify-content-between flex-wrap">
                <tr className="nivel1 d-flex ">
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
                </tr>

                <tr
                  className={`nivel2 d-flex  ${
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
                </tr>
              </tr>

              <tr>
                <ProgressBar
                  className="w-100"
                  now={Number(
                    (
                      ((Datos.experiencia -
                        (XP_TABLE[Datos.niveltotal - 1] ?? 0)) /
                        ((XP_TABLE[Datos.niveltotal] ??
                          XP_TABLE[XP_TABLE.length - 1]) -
                          (XP_TABLE[Datos.niveltotal - 1] ?? 0))) *
                      100
                    ).toFixed(2)
                  )}
                  label={`${Datos.experiencia} XP`}
                />
              </tr>
            </tbody>
          </table>
        </Card.Body>
      </Card>
    </>
  );
};

export default Pj_info;
