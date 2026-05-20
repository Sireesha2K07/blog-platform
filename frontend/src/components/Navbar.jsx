import {Link,useNavigate} from 'react-router-dom';
import {useAuth} from '../context/AuthContext';
export default function Navbar(){
    const {token,logout}=useAuth();
    const navigate=useNavigate();
    const handleLogout=()=>{
        logout();
        navigate('/login');
    };
    return(
        <nav style={{padding: '10px 20px', background: '#333', display: 'flex',gap:'15px', alignItems: 'center'}}>
            <Link to="/" style={{color: 'white',textDecoration: 'none', fontWeight: 'bold'}}>BlogApp</Link>
            <div style={{marginLeft: 'auto', display: 'flex', gap: '10px'}}>
                {token ? (
                    <>
                        <Link to="/create-post" style={{color: 'white'}}>Create Post</Link>
                        <button onClick={handleLogout} style={{color: 'white', background: 'red', border: 'none', cursor: 'pointer',padding: '5px 10px',borderRadius:'4px'}}>Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login" style={{color: 'white'}}>Login</Link>
                        <Link to="/register" style={{color: 'white'}}>Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
}