import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter,Routes,Route,Link } from 'react-router-dom';
import Signin from './components/Signin';
import Signup from './components/Signup';
import Addproduct from './components/Addproduct';
import Getproducts from './components/Getproducts';
import Mpesapayment from './components/Mpesapayment';

function App() {
  return (
      <BrowserRouter>
    <div className="App">
      <header className="bg-dark">
       <h1 className='text-info text-center '>Welcome to sokogarden</h1>
      </header>
    {/* navigations  */}
    <nav>
      <Link to="/Signin" className='btn btn-info me-2'>Signin</Link>
      <Link to="/Signup" className='btn btn-info me-2'>Signup</Link>
      <Link to="/Addproducts" className='btn btn-info me-2'>Addproducts</Link>
      <Link to="/" className='btn btn-info me-2'>Getproducts</Link>
      <Link to="/Mpesapayment" className='btn btn-info '>Mpesapayment</Link>

    </nav>
    {/* Routes goes here  */}
    <Routes>
      <Route path= '/Signin' element={<Signin/>} />
      <Route path= '/Signup' element={< Signup/>} />
      <Route path= '/Addproducts' element={<Addproduct/>} />
      <Route path= '/' element={<Getproducts/> } />
      <Route path= 'Mpesapayment/' element={<Mpesapayment/> } />
      

    </Routes>

    </div>
     </BrowserRouter>
  );
}

export default App;
