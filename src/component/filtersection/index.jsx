
import { useEffect, useState } from 'react';
import Cookies from 'js-cookie'
import './index.css'

const Emptype = [{

    id: "FULLTIME",
    lable: "Fulltime"
},
{

    id: "PARTTIME",
    lable: "Parttime"
},
{

    id: "FREELANCE",
    lable: "Freelance"
},
{

    id: "INTERNSHIP",
    lable: "Internship"
},
]
const salaryRangesList = [
    {
        salaryRangeId: '1000000',
        label: '10 LPA and above',
    },
    {
        salaryRangeId: '2000000',
        label: '20 LPA and above',
    },
    {
        salaryRangeId: '3000000',
        label: '30 LPA and above',
    },
    {
        salaryRangeId: '4000000',
        label: '40 LPA and above',
    },
]


const Filtersection = (props) => {

   const {EmpChangeType,salaryradio}=props;
    // const {} =props;
    const [allvalues, setvalues] = useState({
        profiledetal: {},
        showloader: false

    })

    useEffect(() => {



        const token = Cookies.get("myToken");

        const onProfiledetails = async () => {

            setvalues({ ...allvalues, showloader: true });

            const api = " https://apis.ccbp.in/profile";

            const option = {

                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
            try {

                const response = await fetch(api, option);

                const data = await response.json();

                // console.log(data);
                if (response.ok === true) {
                    setvalues({ ...allvalues, profiledetal: data.profile_details, showloader: false })
                }
                else {
                    setvalues({ ...allvalues, showloader: true })
                }
            }
            catch (e) {
                console.log(e);
            }

        }

        onProfiledetails();
    }, []);


    const onEmpChangeType=(e)=>{

        EmpChangeType(e.target.value,e.target.checked );
    }
   
    const onSalaryradio = (e) => {

        salaryradio(e.target.value, e.target.checked);
    }

    return (

        <div className='filtersection'>
            {

                allvalues.showloader ?
                    (
                     <div className='ml-5 '>
                          <div className="spinner-grow text-primary" role="status">
                        <span className="sr-only">Loading...</span>
                        </div>
                        <div className="spinner-grow text-secondary" role="status">
                        <span className="sr-only">Loading...</span>
                        </div>
                        <div className="spinner-grow text-success" role="status">
                        <span className="sr-only">Loading...</span>
                     </div>

                     </div>

                    ) : (
                        <div className="profiledetails-cont">
                            <img src={allvalues.profiledetal.profile_image_url} alt="" />
                            <h4 className='ml-4'>{allvalues.profiledetal.name}</h4>
                            <p className='ml-4'>{allvalues.profiledetal.short_bio}</p>
                        </div>

                    )
            }

            <hr style={{ color: "red", border: "1px solid black" }} />
            <div className='emptype '>
                <h4>Types of Employments</h4>


                <ul>

                    {
                        Emptype.map((each) => {

                            return (

                                <li key={each.id}  >
                                    <input 
                                        id={each.id} type="Checkbox" 
                                        value={each.id}
                                        onChange={onEmpChangeType}
                                      className='mr-2' />
                                    <label htmlFor={each.id}>{each.lable}</label>

                                </li>


                            )
                        })
                    }

                </ul>
            </div>
            <hr style={{ color: "red", border: "1px solid black" }} />

            <div className='emptype '>
                <h3>Salary Range</h3>
                <ul>
                    {
                        salaryRangesList.map((e) => {



                            return (

                                <li key={e.salaryRangeId}>

                                    <input className='mr-2' type="radio"
                                        name='salary range'
                                        value={e.salaryRangeId} id={e.salaryRangeId}
                                        onChange={onSalaryradio}

                                    />
                                    <label htmlFor={e.salaryRangeId}>{e.label}</label>
                                </li>

                            )
                        })
                    }
                </ul>
            </div>

        </div >
    )


}

export default Filtersection;