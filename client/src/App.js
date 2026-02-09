
import { Route, Routes } from 'react-router-dom';
import './App.css';
import NavContacts from './Components/NavContacts';
import Home from './Components/Home';
import ContactList from './Components/ContactList';
import AddContact from './Components/AddContact';
import EditContact from './Components/EditContact';

function App() {
  return (
    <div >
      <NavContacts/>


      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/ContactList' element={<ContactList/>}/>
        <Route path='/AddContact' element={<AddContact/>}/>
        <Route path='/EditContact/:id' element={<EditContact/>}/>
      </Routes>
    </div>
  );
}

export default App;
