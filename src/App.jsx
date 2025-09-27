import React from "react";
import Temperature from "./Temperature";

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <Temperature value={32} />
    </div>
  );
}

export default App;
