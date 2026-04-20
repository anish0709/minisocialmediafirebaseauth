import Login from '../pages/login/Login.jsx';
import Signup from '../pages/signup/Signup.jsx';
import Home from '../pages/home/Home.jsx';
import Mypost from '../pages/home/Mypost.jsx';
import Allpost from '../pages/home/Allpost.jsx';
import Logout from '../pages/logout/logout.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';
let routesarray = (setShowNavbar) => [
    {
        path: "/Signup",
        element: (
            <ProtectedRoute>
                <Signup setShowNavbar={setShowNavbar}/>
            </ProtectedRoute>
            )
    },
    {
        path: "/",
        element: (
            <ProtectedRoute>
                <Login setShowNavbar={setShowNavbar}/>
            </ProtectedRoute>
            )
    },
    {
        path: "/Home",
        element: (
            <ProtectedRoute>
                <Home setShowNavbar = {setShowNavbar}/>
            </ProtectedRoute>
        )
    },
    {
        path: "/mypost",
        element: (
            <ProtectedRoute>
                <Mypost setShowNavbar = {setShowNavbar}/>
            </ProtectedRoute>
        )
    },
    {
        path: "/allpost",
        element: (
            <ProtectedRoute>
                <Allpost setShowNavbar = {setShowNavbar}/>
            </ProtectedRoute>
        )
    },
    {
        path: "/logout",
        element: (
            <ProtectedRoute>
                <Logout setShowNavbar = {setShowNavbar}/>
            </ProtectedRoute>
        )
    }
]

export default routesarray;
