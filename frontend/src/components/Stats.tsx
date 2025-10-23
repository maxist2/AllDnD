import { Col, Container, Row } from "react-bootstrap";
import Atributos from "./Atributos";
import Pj_info from "./Pj_info.tsx";

interface Props {
  PJ_name: string;
}

const Stats = (props: Props) => {
  const { PJ_name } = props;
  return (
    <>
      <Container fluid>
        <Row>
          <Col className="flex-grow-0 p-0">
            <Atributos PJ_name={PJ_name} />
          </Col>
          <Col>
            <Pj_info />
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default Stats;
