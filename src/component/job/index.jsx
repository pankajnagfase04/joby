
import Header from '../header';
import Filtersection from '../filtersection';
import Cookies from 'js-cookie'
import './index.css'
import { useEffect, useState } from 'react';
import Displayalljob from '../displayalljobs';
// import Detailsjobs from '../detailsjobs';


const Job = () => {

    const [allvalues, setvalues] = useState({

        jobsarr: [],
        empType: [],
        minPackage: "",
        searchIn: "",
        showloader: false

    });
    const token = Cookies.get("myToken");

    useEffect(() => {

        const Onjobsdetails = async () => {

            setvalues({ ...allvalues, showloader: true })

            console.log(allvalues.empType)

            const { empType, minPackage, searchIn } = allvalues;



            const api = `https://apis.ccbp.in/jobs?employment_type=${empType}&minimum_package=${minPackage}&search=${searchIn}`;

            const options = {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }

            try {

                const response = await fetch(api, options);

                const data = await response.json();
                // console.log(data);

                if (response.ok === true) {

                    setvalues({ ...allvalues, jobsarr: data.jobs, showloader: false });
                } else {
                    setvalues({ ...allvalues, showloader: true })
                }

            } catch (e) {
                console.log(e);
            }


        }
        Onjobsdetails();

    }, [allvalues.searchIn, allvalues.empType, allvalues.minPackage]);


    const onChangetype = (e) => {

        if (e.key === "Enter") {

            setvalues({ ...allvalues, searchIn: e.target.value });
        }

    }

    const EmpChangeType = (value, ischeck) => {

        if (ischeck === true) {

            setvalues({ ...allvalues, empType: [...allvalues.empType, value] })

        } else {

            setvalues({ ...allvalues, empType: allvalues.empType.filter((each) => value !== each) })

        }


    }

    const salaryradio = (values, ischecked) => {

        // setvalues({...allvalues,minPackage:allvalues.minPackage.each});



        if (ischecked) {

            setvalues({ ...allvalues, minPackage: values });
        }
    }

    return (
        <>

            <Header />
            <div className=' main container '>
                <div className='text-center text-cont '>
                    <p >Search multiple jobs in IT available jobs </p>
                    <input onKeyUp={onChangetype} type='search' className='mt-2 input-cont' placeholder='Search your jobs ' />

                </div>
                <div className='row h-100 '>
                    <div className='col-lg-5 col-12  left '>
                        <Filtersection EmpChangeType={EmpChangeType} salaryradio={salaryradio} />
                    </div>

                    <div className=' col-lg-7  col-12 right '>
                        {
                            allvalues.showloader ? (<button className="btn btn-warning w-50 " style={{}} type="button" disabled>
                                <span className="spinner-grow spinner-grow-sm " style={{ fontSize: "10px !important" }} role="status" aria-hidden="true"></span>
                                Loading...
                            </button>)


                                : (<ul>

                                    {
                                        allvalues.jobsarr.map((each) => <Displayalljob key={each.id} user={each} />)
                                    }

                                </ul>
                                )
                        }
                    </div>

                </div>

            </div>

        </>

    )
}
export default Job;