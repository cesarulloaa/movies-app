
import { BrowserRouter } from "react-router";
import Menu from "./componentes/Menu";
import AppRoutes from "./AppRoutes";


function App() {
  return (
    <>
      <BrowserRouter>
        <Menu />
        <div className="container mb-4">
        <AppRoutes />
        </div>
      </BrowserRouter>


    </>

  )
}



export default App
