import './index.css';
import { useNavigate } from 'react-router-dom';


const NotFound = () => {
    const navigate = useNavigate();
    return (
        <div className='foundpage'>
            <img src="https://hummingweb.com.au/wp-content/uploads/2023/03/404-page-not-found.jpg"
                className='notfound' /><button onClick={() => { navigate("/") }} className='btn btn-success  button-home' style={{ marginTop: "-100px" }}>GO BACK HOME</button>
            <br />

        </div>

    )
}
export default NotFound;