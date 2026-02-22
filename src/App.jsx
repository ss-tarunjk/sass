import "./styles/main.scss";

import Button from "./components/common/Button";

export default function App() {
  return (
    <div>
      <Button />
      <br />
      <br />
      <button type="button" className={"button"}>
        Button
      </button>
      <br />
      <br />
      <hr />
      <br />
      <br />
      <div className="container">
        <div className="square1"></div>
        <div className="square2"></div>
      </div>
    </div>
  );
}
