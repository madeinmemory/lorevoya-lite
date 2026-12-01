// IMPORTS

import Sidebar from "./components/Sidebar/Sidebar";
import ProjectDashboard from "./components/ProjectDashboard/ProjectDashboard";
import "./App.css";

//APP

function App() {
  return (
    <div className="app">
      <Sidebar />
      <main className="main-content">
        <ProjectDashboard />
      </main>
    </div>
  );
}

export default App;
