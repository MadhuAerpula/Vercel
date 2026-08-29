import { NavLink, useNavigate } from "react-router";
import { Button } from './ui/button'
import useAuth from "@/auth/store";
const Navbar = () => {
  const checkLogin = useAuth(state => state.checkLogin)
  const logout = useAuth(state => state.logout)
  const user = useAuth(state => state.user)
  const navigate = useNavigate()
  return (
    <div>
      <nav className="py-5 border-b border-gray-700 flex flex-col md:flex-row gap-4 md:gap-0 md:h-14 justify-around">

        <div className="font-semibold items-center flex gap-2">
          <span className="inline-block text-center h-6 w-6 rounded-md bg-gradient-to-r form-primary to-primary/40">
            A
          </span>

          <span className="text-base tracking-tight">
            Auth App
          </span>
        </div>

        <div className="flex gap-4 items-center">
          {
            checkLogin() ? (
              <>
                <NavLink to='/dashboard/profile'> {user?.name}</NavLink>
                <Button type="submit" size-sm variant="outline" className='cursor-pointer'
                  onClick={() => {
                    logout()
                    navigate('/')
                  }}

                >
                  logout
                </Button>

              </>
            ) : (
              <>
                <NavLink to="/">
                  Home
                </NavLink>
                <NavLink to="login">
                  <Button size='sm' className="cursor-pointer" variant='outline'>Login</Button>
                </NavLink>
                <NavLink to="signup">
                  <Button size='sm' className="cursor-pointer" variant='outline'>Signup</Button>
                </NavLink>
              </>
            )
          }

        </div>

      </nav>
    </div>
  );
};

export default Navbar;