import React, { useState } from 'react';
import signupFormData from "./Signup.json";
import { Link, useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '../../firebase';

const Signup = ({ setShowNavbar }) => {
    setShowNavbar(false);
    const [data, setdata] = useState({});
    const navigate = useNavigate();

    const handlechange = (e) => {
        setdata({ ...data, [e.target.name]: e.target.value });
    };

    const handleclick = async () => {
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
            const user = userCredential.user;

            if (data.name) {
                await updateProfile(user, { displayName: data.name });
            }

            localStorage.setItem(
                'USERDATA',
                JSON.stringify({
                    uid: user.uid,
                    email: user.email,
                    name: data.name || ''
                })
            );
            navigate('/Home');
        } catch (error) {
            alert(error.message || 'Email already exists');
        }
    };

    return (
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-12 col-md-8 col-lg-6">
                    <form className="p-4 rounded shadow">
                        {signupFormData.map((e, i) => (
                            <div key={i} className="mb-3">
                                <label htmlFor={e.name} className="form-label">{e.label}</label>
                                <input type={e.type} className="form-control" id={e.name} placeholder={e.placeholder} name={e.name} onChange={handlechange} />
                            </div>
                        ))}
                        <button type="button" className="btn btn-primary" onClick={handleclick}>Submit</button>
                        <Link to='/' className='m-5'>already have a account</Link>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Signup;
