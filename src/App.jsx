import './App.css'
import Navbar from './components/Navbar';
import { Route, Routes } from 'react-router-dom';
import Contact from './assets/pages/Contact';
import Addcontact from './assets/pages/Addcontact';
import Favourites from './assets/pages/Favourites';
function App() {

  return (
    <>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Contact/>}></Route>
        <Route path='/favourites' element={<Favourites/>}></Route>
        <Route path='/add' element={<Addcontact/>}></Route>
      </Routes>
    </>
  )
}

export default App
