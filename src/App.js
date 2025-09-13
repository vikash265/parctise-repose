
import { Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './screen/Home';
import Login from './components/Login';
import Signup from './components/Signup';
import { createPortal } from 'react-dom'
import { useSelector } from 'react-redux';
import { useMemo, useState } from 'react';

function App() {
  const isSignup = useSelector((state) => state.AddToCart.Signup)
  const [issing, setIsSingup] = useState(isSignup)

  const closefun = () => {

    setIsSingup({ ...issing, status: false })
  }
  const signValue = useMemo(() => {
    setIsSingup(isSignup)
    console.log("isSignup", isSignup)
  }, [isSignup])
  return (
    <>
      {createPortal(<div className={"portalrootsuccess " + (issing.status == true ? 'show' : 'hide')}>
        <span className='portalcheck'><i className="fa-solid fa-circle-check"></i></span>
        <span className='portalmsg'>{issing?.data}</span>
        <span className='portalclose'>
          <div className='closes' onClick={() => closefun()} >
            <i style={{ color: "white" }} className="fa-sharp fa-solid fa-xmark"></i>
          </div>

        </span>
      </div>, document.getElementById("portalroot"))}
      <Routes>
        <Route exect path='/' element={<Home />}></Route>
        <Route path='/login' element={<Login />}></Route>
        <Route path='/signup' element={<Signup />}></Route>
      </Routes>

    </>
  );
}

export default App;
