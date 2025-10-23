import { useEffect, useState } from "react";
import { Badge, Card, Table } from "react-bootstrap";

interface Props {
  PJ_name: string;
}

const Atributos = (props: Props) => {
  const { PJ_name } = props;
  const [atributos, setAtributos] = useState<any>(null);

  useEffect(() => {
    fetch(`/api/user/${PJ_name}/Habilidades`)
      .then((res) => res.json())
      .then((data) => {
        console.log("Datos recibidos:", data);
        setAtributos(data);
      })
      .catch((err) => console.error("Error al cargar habilidades:", err));
  }, []);

  if (!atributos) {
    return null;
  }

  const { str, dex, con, int, wis, cha } = atributos;

  return (
    <Card className="ajustada overflow-hidden">
      <Card.Header>Stats</Card.Header>

      <Card.Body className="p-0">
        <Table className="list-unstyled alg-spaciado m-0">
          <tbody>
            <tr>
              <td>(STR):{str.val + " "}</td>
              <td>
                <Badge
                  bg={
                    str.mod > 0
                      ? "success"
                      : str.mod === 0
                      ? "secondary"
                      : "danger"
                  }
                >
                  {str.mod >= 0 ? `+${str.mod}` : str.mod}
                </Badge>
              </td>
            </tr>
            <tr>
              <td>(DEX):{dex.val + " "}</td>
              <td>
                <Badge
                  bg={
                    dex.mod > 0
                      ? "success"
                      : str.mod === 0
                      ? "secondary"
                      : "danger"
                  }
                >
                  {dex.mod >= 0 ? `+${dex.mod}` : dex.mod}
                </Badge>
              </td>
            </tr>
            <tr>
              <td>(CON):{con.val + " "}</td>
              <td>
                <Badge
                  bg={
                    con.mod > 0
                      ? "success"
                      : con.mod === 0
                      ? "secondary"
                      : "danger"
                  }
                >
                  {con.mod >= 0 ? `+${con.mod}` : con.mod}
                </Badge>
              </td>
            </tr>
            <tr>
              <td>(INT):{int.val + " "}</td>
              <td>
                <Badge
                  bg={
                    int.mod > 0
                      ? "success"
                      : int.mod === 0
                      ? "secondary"
                      : "danger"
                  }
                >
                  {int.mod >= 0 ? `+${int.mod}` : int.mod}
                </Badge>
              </td>
            </tr>
            <tr>
              <td>(WIS):{wis.val + " "}</td>
              <td>
                <Badge
                  bg={
                    wis.mod > 0
                      ? "success"
                      : wis.mod === 0
                      ? "secondary"
                      : "danger"
                  }
                >
                  {wis.mod >= 0 ? `+${wis.mod}` : wis.mod}
                </Badge>
              </td>
            </tr>
            <tr>
              <td>(CHA):{cha.val + " "}</td>
              <td>
                <Badge
                  bg={
                    cha.mod > 0
                      ? "success"
                      : cha.mod === 0
                      ? "secondary"
                      : "danger"
                  }
                >
                  {cha.mod >= 0 ? `+${cha.mod}` : cha.mod}
                </Badge>
              </td>
            </tr>
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );
};

export default Atributos;
