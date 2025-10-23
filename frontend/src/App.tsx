import "bootstrap/dist/css/bootstrap.min.css";
import { Container } from "react-bootstrap";
import Stats from "./components/Stats";

const App = () => {
  const PJ_name = "pj1";
  return (
    <>
      <header className="bg-primary text-white text-center p-3">
        <h1>Welcome to My App</h1>
      </header>
      <main className="container mt-4">
        <Container>
          <Stats PJ_name={PJ_name} />
        </Container>
      </main>
      <footer className="fixed-bottom bg-light">
        <Container className="text-center py-2">
          <p className="m-0">&copy; 2024 My App</p>
        </Container>
      </footer>
    </>
  );
};

export default App;
