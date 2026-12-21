import './App.css';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Landing from './pages/Landing/Landing';
import About from './pages/About/About';
import Services from './pages/Services/Services';
import Work from './pages/Work/Work';
import Contact from './pages/Contact/Contact';
import AI from './pages/AI/AI';
import Websites from './pages/Websites/websites';
import Loading from './pages/Loading/Loading';

const App = () => {
  return(
      <BrowserRouter basename='/'>
        <Routes>
          <Route path='/' element={<Loading/>}/>
        </Routes>
      </BrowserRouter>
  )
};

export default App;