
import { useEffect, useState } from 'react';
import './index.css'
import Cookies from 'js-cookie';
import { useParams } from 'react-router-dom';
import Jobscard from '../card';
import { Link } from 'react-router-dom';
import { MdStar } from "react-icons/md";
import Header from '../header';
import { MdOutlineLocationCity } from "react-icons/md";
import { MdWork } from "react-icons/md";


const Detailsjobs = () => {
  const { id } = useParams();
  
  //   console.log(useParams)
  const token = Cookies.get("myToken");

  const [allvalues, setvalues] = useState({
    jobdetails: {},
    similarjobs: [],
    skill: [],
    lifecompany: {}

  });

  useEffect(() => {

    const fetchdetialsofJobs = async () => {


      const api = `https://apis.ccbp.in/jobs/${id}`;

      const options = {

        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`

        }
      }
      try {

        const response = await fetch(api, options);

        const data = await response.json();



        if (response.ok === true) {

          setvalues({
            ...allvalues, jobdetails: data.job_details, allvalues,
            similarjobs: data.similar_jobs, allvalues, skill: data.job_details.skills
            , allvalues, lifecompany: data.job_details.life_at_company
          })


        }

      } catch (error) {

        console.log(error)
      }
    }
    fetchdetialsofJobs();




  }, [])




  return (
    <>
      <Header />
      <div className=' details-cont'>

        <div className=' top-cont'>

          <div className='top-img-logo'>
            <img src={allvalues.jobdetails.company_logo_url} />
            <div>
              <h3>{allvalues.jobdetails.title}</h3>
              <div className='d-flex  '>
                <MdStar className='ml-5 ' style={{ fontSize: "40px", color: 'goldenrod' }} />
                <h2 className='ml-1'>{allvalues.jobdetails.rating}</h2>
              </div>
            </div>

          </div>

          <div className='d-flex justify-content-between mt-2 '>
            <div className='d-flex top-location'>
              <div className='d-flex '>
                < MdOutlineLocationCity className='ml-3 style-icon' style={{ fontSize: "40px" }} />
                <h3 className='ml-1 mr-3 mt-1'>{allvalues.jobdetails.location}</h3>
              </div>
              <div className='d-flex'>
                <MdWork className='ml-2 style-icon' style={{ fontSize: "40px" }} />
                <h3 className='ml-1 mt-1 justify-content-center'>{allvalues.jobdetails.employment_type}</h3>
              </div>
            </div>
            <h4 className='mr-2'>{allvalues.jobdetails.package_per_annum}</h4>
          </div>
          <hr className='bg-dark' />
          <div className='d-flex flex-column'>
            <div className='d-flex justify-content-between'>
              <h3>Description</h3>
              {/* <Link className='mr-3' href={allvalues.jobdetails.company_website_url}> <b>Visit</b>
              </Link> */}
              <a className='mr-3' href={allvalues.jobdetails.company_website_url}>visit</a>
            </div>
            <div className='flex-direction-column d-flex'>
              <p className='ml-5'>{allvalues.jobdetails.job_description}</p>
            </div>

          </div>

          <h3 style={{ textAlign: "left" }}>Skills</h3>

          <div className='skills-sec'>

            {
              allvalues.skill.map((e) =>

                <li key={e.name} className='d-flex justify-content-start ml-2 mb-1'>
                  <img src={e.image_url} alt="" />
                  <h4 className='mt-3 ml-2'>{e.name}</h4>
                </li>
              )
            }

          </div>
          <hr className='bg-dark' />
          <h3 className='ml-2'>Life Company</h3>
          <div className='life-company'>

            <p className='ml-3'>{allvalues.lifecompany.description}</p>
            <img src={allvalues.lifecompany.image_url} alt="" />

          </div>
        </div>


        <div className='bottom-cont'>

          <ul>
            {
              allvalues.similarjobs.map((e) => <Jobscard key={e.id} jobscard={e} />)
            }
          </ul>
        </div>

      </div>
    </>

  )
}


export default Detailsjobs;