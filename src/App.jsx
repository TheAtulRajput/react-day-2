import "./App.css";
import Counter from "./Counter";
import Toggle from "./Toggle";
import TextUpdater from "./TextUpdater";
import ColorChanger from "./ColorChanger";
import PasswordToggle from "./PasswordToggle";
import FormHandling from "./FormHandling";

function App() {
  return (
    <div>
      <Counter />
      <hr />

      <Toggle />
      <hr />

      <TextUpdater />
      <hr />

      <ColorChanger />
      <hr />

      <PasswordToggle />
      <hr />

      <FormHandling />
    </div>
  );
}

export default App;