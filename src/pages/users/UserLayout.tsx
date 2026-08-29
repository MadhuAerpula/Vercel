import { Navigate, Outlet } from 'react-router'
import useAuth from '@/auth/store'
const UserLayout = () => {
    const checkLogin = useAuth(state => state.checkLogin)
    if (checkLogin()) {
        return (
            <div>
                <Outlet />
            </div>
        )
    } else {
        return <Navigate to='/login' />
    }
    // return (
    //     <div>
    //         UserLayout
    //         <Outlet />
    //     </div>
    // )
}

export default UserLayout