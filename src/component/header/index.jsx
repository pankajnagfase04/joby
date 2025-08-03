
import { useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie';
import { Link } from 'react-router-dom';
import './index.css'
import { RiLogoutCircleRFill } from "react-icons/ri";
import { FaHome } from "react-icons/fa";
import { FcBriefcase } from "react-icons/fc";
import joblogo from '/src/assets/joblogo.png'


const Header = () => {



    const navigate = useNavigate();

    const onClicklogout = () => {

        const token = Cookies.remove("myToken");
        if (token === undefined) {


            navigate("/login");
        }


    }

    return (

        <nav className='my-nav'>

            <img src={joblogo} className='web-logo ' />

            <img src="https://www.downtownnj.com/wp-content/uploads/2019/08/Jobs_Diverse.png" className='img-sm' />

            <ul className='nav-ul-cont'>
                <li>
                    <Link to="/" className='my-nav-items'>Home</Link>
                </li>
                <li><Link to="/" className='nav-link-sm'>
                    <FaHome className='small-icon justify-content-center' style={{ color: 'black' }} />
                </Link>
                </li>
                <li>
                    <Link to="/job" className='my-nav-items'>Jobs</Link>
                </li>
                <li>
                    <Link to="/job" className='nav-link-sm'>
                        <FcBriefcase className='small-icon' />
                    </Link>
                </li>
            </ul>

            <button className='btn btn-warning p-3 ' onClick={onClicklogout} >Logout</button>
            <RiLogoutCircleRFill className=' button-sm' style={{ color: 'burlywood' }} onClick={onClicklogout} />

        </nav>

    )
}


export default Header;
