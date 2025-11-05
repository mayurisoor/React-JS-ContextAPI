import './App.css';
import {BioProvider} from "../src/ContextAPI/index"
import {Home} from "../src/ContextAPI/Home"
import { About } from './ContextAPI/About';
import { Services } from './ContextAPI/Services';


function App() {
  return (
    <div className="App">
      <BioProvider>
        <Home />
        <About/>
      </BioProvider>
      <Services/>
    </div>
  );
}

export default App;
