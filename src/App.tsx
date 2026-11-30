// IMPORTS

import Sidebar from "./components/Sidebar/Sidebar";
import "./App.css";

//APP

function App() {
  return (
    <div className="app">
      <Sidebar />
      <main className="main-content">
        <h1>Lorevoya Lite</h1>
        <p>Localization workspace</p>
      </main>
    </div>
  );
}

export default App;
