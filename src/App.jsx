import { Route, Routes} from "react-router-dom";
import "./App.css";
import Create from "./components/Create";



function App() {

  


    

  return (
    <div className="container">



      <Routes>
        <Route path="/"  element={<Create/>}/>
        <Route path="/read"  element={<Create/>}/>
      </Routes>
    </div>
  );
}

export default App;
