import "./App.css";
import Button from "./components/Button";
import Alert from "./components/Alert";

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        {/* Render ตัว Button 2 แบบ */}
        <Button variant="primary" />
        <Button variant="secondary" />
      </div>
      <hr />
      <div className="alert-components-section" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {/* Render ตัว Alert 4 แบบ */}
        <Alert variant="error" />
        <Alert variant="warning" />
        <Alert variant="info" />
        <Alert variant="success" />
      </div>
    </div>
  );
}

export default App;
