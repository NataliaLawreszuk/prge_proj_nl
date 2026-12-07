import {RouterProvider} from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Map from "./pages/Map";
import NewUser from "./pages/NewUser";
import ListOfItems from "./pages/ListOfItems";


function App() {
  return (
    <div className="App">
      {/*<RouterProvider router={routers}/>*/}
      <Home/>

      <Map/>

      <Services/>

      <NewUser/>

      <ListOfItems/>

      <About/>


    </div>
  );
}

export default App;
