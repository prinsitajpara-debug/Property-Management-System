
import './App.css'
// import "bootstrap/dist/css/bootstrap.min.css";
import { Route, Routes } from 'react-router-dom';
import Home from './components/Home';
import Login from './components/Login';
import Signup from './components/Signup';
import Property from './components/Property';
import Buyer from './components/Buyer';
import Admin from './components/Admin';
import Seller from './components/Seller';
import Add from './components/AddProperty';
import Profile from './components/clientProfile';
import UpdateProfile from './components/UpdateProfile';
import PropertyList from './components/PropertyList';
import SearchProperty from './components/SearchProperty';
import Appointment from './components/Appointment';
import UserAppointment from './components/UserAppointment';
import OwnerAppointment from './components/OwnerAppointment';



function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/buyer' element={<Buyer />} />
        <Route path='/seller' element={<Seller />} />
        <Route path='/admin' element={<Admin />} />
        <Route path='/property' element={<Property />} />
        <Route path='/add' element={<Add />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/updateProfile' element={<UpdateProfile />} />
        <Route path='/propertyList' element={<PropertyList />} />
        <Route path='/searchProperty' element={<SearchProperty />} />
        <Route path='/appointment' element={<Appointment />} />
        <Route path='/userAppointment' element={<UserAppointment />} />
        <Route path='/ownerAppointment' element={<OwnerAppointment />} />
      </Routes>
    </>
  );
}

export default App;
