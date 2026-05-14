import ColorHarmonizer from "./components/Colorharmonizer";
import ContrastChecker from "./components/ContrastChecker";
import TrianguloArmonizador from "./components/TrianguloArmonizador";
import TrianguloColorCambiante from "./components/TrianguloColorCambiante";
//import TrianguloColorCambiante from "./components/TrianguloColorCambiante";


function App() {
 

  return (
    <div className="App">
      <h1>Clase de teoria del color con react</h1>
      <ColorHarmonizer />
      <hr />
      <ContrastChecker />
      <hr />
      <TrianguloArmonizador />
      <hr />
      <TrianguloColorCambiante />
    </div>
  )
}

export default App
