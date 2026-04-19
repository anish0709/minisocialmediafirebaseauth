import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../../firebase';

const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const doLogout = async () => {
      await signOut(auth);
      localStorage.removeItem('USERDATA');
      navigate('/');
    };

    doLogout();
  }, [navigate]);

  return null;
};

export default Logout;
