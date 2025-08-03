
import { Routes,Route } from 'react-router-dom';
import Login from './component/login';
import Job from './component/job';
import Home from './component/home';
import NotFound from './component/not found';
import Protectedrouter from './component/protectrouter';
import './App.css'
import Detailsjobs from './component/detailsjobs';


function App() {


  return (
  
  
      <Routes>
      <Route path="/"  element={<Protectedrouter  Component={Home}/>}></Route>
      <Route path="/job"  element={<Protectedrouter Component={Job}/>}></Route>
       <Route path="/job/:id"  element={<Protectedrouter Component={Detailsjobs}/>}></Route>
      <Route path="/login"  element={<Login />}></Route>
      <Route path="/*" element={<NotFound/>}></Route>
    
    </Routes>
  
  )
}

export default App;
