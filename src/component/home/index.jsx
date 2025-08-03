import Header from '../header';
import {Link} from 'react-router-dom'

import './index.css'


const Home = ()=>{


  return (
    
        <div className='main-cont '>
           <Header />

          <div className='second-cont'> 
            <h1 className='mb-3 mt-5'>Find The Job That Fits <br /> Your Life</h1>

              <h3>Millions of people are searching for jobs,salary <br />
              information,company reviews. Find the job that fits <br /> 
              your abilites and  potential.</h3>

             
                <Link to="/job" className='btn bg-info ml-5 mt-5 link' ><b>Find Jobs</b></Link>
               
           </div>
        </div>
    
   
  )
}
export default Home;