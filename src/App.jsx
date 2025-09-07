
import './App.css'
import { BrowserRouter , Routes , Route  }  from 'react-router-dom';
import ProductDetail from './components/ProductDetail';
import CardContainer from './components/Card-Container';
import CartPage from './components/CartProduct';

function App() {
    return (   
      <BrowserRouter>
         <Routes>
            <Route path='/' element={<CardContainer/>} />
             <Route path='/productDetail/:id' element={<ProductDetail/>} />
             <Route path='/cartProduct' element={<CartPage/>} />
         </Routes>
      </BrowserRouter>
  ) }
export default App;
