
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie';
import login from '/src/assets/login.jpg'
import './index.css'


const Login = () => {

   const [allvalues, setvalues] = useState({
      username: "",
      password: "",
      errormsg: ""
   });
   const navigate = useNavigate();

   const Token = Cookies.get("myToken");

   useEffect(() => {

      if (Token !== undefined) {
         navigate("/");
      }

   }, []);

   const onSubmitUserdetails = async (e) => {

      e.preventDefault();
      const { username, password, errormsg } = allvalues;
      const api = "https://apis.ccbp.in/login";

      const userDetails = {
         username: username,
         password: password
      }

      const options = {
         method: "Post",
         body: JSON.stringify(userDetails)
      }

      try {

         const response = await fetch(api, options);
         const data = await response.json();
         if (response.ok === true) {
            Cookies.set("myToken", data.jwt_token);
            setvalues({ ...allvalues, errormsg: "" });
            navigate("/");
            console.log(data);
         } else {

            setvalues({ ...allvalues, errormsg: data.error_msg });
         }

      }
      catch (error) {
         console.log(error);
      }
   }


   return (

      <div className="login-page">
         <div className='mid-cont'>
            <div className='w-50 h-100 '>
               <img src={login} width={340} height={230} className='w-75 h-100 img-section' />
            </div>
            <form className=' h-100  w-50 mr-5 mt-2 form' onSubmit={onSubmitUserdetails}>
               <h3 className='text-align-center  text-center'><span>JOB LOGIN </span></h3>
               <div className="form-group">
                  <label htmlFor="exampleInputEmail1"><b>UserName</b></label>
                  <input type="username" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"
                     onChange={(e) => setvalues({ ...allvalues, username: e.target.value })}
                     placeholder='rahul' />

               </div>
               <div className="form-group ">
                  <label htmlFor="exampleInputPassword1"><b>Password</b></label>
                  <input type="password" className="form-control" id="exampleInputPassword1"
                     onChange={(e) => setvalues({ ...allvalues, password: e.target.value })} placeholder='rahul@2021' />
               </div>
               <button type="submit" className="btn btn-primary w-100">Login</button>
               <br />
               <p className='text-danger'>{allvalues.errormsg}</p>
            </form>
         </div>
      </div>

   )
}
export default Login;