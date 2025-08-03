
import './index.css'
import { MdStar } from "react-icons/md";

import { MdOutlineLocationCity } from "react-icons/md";
import { MdWork } from "react-icons/md";

const Jobscard = (props) => {

    const { jobscard } = props;
    return (


        <div className=' jobscard-main'>


            <div className='top-section d-flex mr-4'>
                <img src={jobscard.
                    company_logo_url
                } />
                <div className='d-flex top-left'>
                  <h2>{jobscard.title}</h2>
                  <div className='d-flex'> 
                     <MdStar className='' style={{fontSize:"30px" ,color:'goldenrod'}}/>
                    <h4>{jobscard.rating}</h4>
                  </div>
                </div>
            </div>
                <hr className='bg-dark' />
                <div className='dis-sec'>
                    <h2>Description</h2> <br />
                    <p>{jobscard.job_description}</p>
                </div>
           
            
              <div className=' last-section'>
               <div className='d-flex'>
                 <MdOutlineLocationCity style={{fontSize:"30px", color:'darkblue'}}/>
                <h3 className='ml-1' >{jobscard.location}</h3>
               </div>
               <div className='d-flex'>
                
                <MdWork style={{fontSize:"35px " ,color:'green'}}/>
                 <h4>{jobscard.employment_type}</h4>
               </div>
            </div>  
           


        </div>
    )
}
export default Jobscard;