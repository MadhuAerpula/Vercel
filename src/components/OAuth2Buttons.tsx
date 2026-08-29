
import { NavLink } from 'react-router'
import { Button } from './ui/button'
import { FcGoogle } from "react-icons/fc"
import { FaGithub } from "react-icons/fa"
const OAuth2Buttons = () => {
    return (
        <div className='space-y-3'>
            <NavLink to={`${import.meta.env.VITE_BASE_URL || "http://localhost:8083"}/oauth2/authorization/google`} className="block">
                <Button type='button' variant="outline" className=" w-full cursor-pointer flex items-center gap-3 rounded-2xl ">
                    <FcGoogle className="w-5 h-5" />
                    Continue with Google chrome
                </Button>
            </NavLink>
            <NavLink to={`${import.meta.env.VITE_BASE_URL || "http://localhost:8083"}/oauth2/authorization/github`} className="block">
                <Button type='button' variant="outline" className=" w-full cursor-pointer flex items-center gap-3 rounded-2xl ">
                    <FaGithub className="w-5 h-5" />
                    Continue with Github
                </Button>
            </NavLink>
        </div >
    )
}

export default OAuth2Buttons