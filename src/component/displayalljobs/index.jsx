import { FaLocationArrow } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import { MdWork } from "react-icons/md";
import { Link } from "react-router-dom";
import './index.css'

const Displayalljob =(props)=>{

     const {user} =props;
     

    return (
        <div className='jobdetails-cont ml-3'>
         <Link to={`/job/${user.id}`} className="link-allcont">
        
              <li className="list_item" >
             <div className='logo-cont'>
                <div>
                    <img src={user.company_logo_url}  className='ml-2'/>
                </div>
                <div className='title-rat'>
                        <h3>{user.title}</h3>
                        <div className="d-flex">
                            <FaStar className="icons ml-5  " style={{color:"gold"}}/> 
                        <h5 className='ml-1'>{user.rating}</h5>
                        </div>
                        
                </div>
            </div>
            <br />
               <div className='loction-jobtype ml-3'>
                        <div className='d-flex'>
                           <  FaLocationArrow className="icons"/>
                            <h6 className='mr-3 ml-2'>{user.location}</h6>
                            <MdWork className="icons"/>
                            <h6>{user.employment_type}</h6>
                        </div>
          
                     <div>
                        <h4 className='mr-3'>{user.package_per_annum}</h4>
                     </div>
               </div>
               <hr /> 
            <div className='description-sec'>
                <h4 className='ml-2'>Description</h4> <br /> 
                <p className='ml-2'>{user.job_description}</p>
            </div>

           </li>
          </Link>
        </div>
    
    )
}
export default Displayalljob;