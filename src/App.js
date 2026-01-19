import Ja from "./Me";

import { best, ime, prezime } from "./Best";

function App() {
  return (
    <div>
      <p>
        {Ja.firstName} {Ja.lastName}
      </p>
      <p>
        {best} {ime} {prezime}
      </p>
    </div>
  );
}

export default App;
