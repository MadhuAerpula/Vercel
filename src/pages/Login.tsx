
import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@base-ui/react/input'
import { Mail } from 'lucide-react'
import { Lock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import OAuth2Buttons from '@/components/OAuth2Buttons'
import type LoginData from '@/models/LoginData'
import { useState } from 'react'
// import { LoginUser } from '@/services/AuthService'
import { toast } from 'react-hot-toast'
import { Alert, AlertTitle } from '@/components/ui/alert'
import { CheckCircle2Icon } from 'lucide-react'
import { Spinner } from '@/components/ui/spinner'
import useAuth from '@/auth/store'
import { useNavigate } from 'react-router'




const Login = () => {
  const navigate = useNavigate()
  const [loginData, setLoginData] = useState<LoginData>({
    email: '', password: ''
  })
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<any>(null)

  const login = useAuth(state => state.login)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoginData(value => ({
      ...value, [e.target.name]: e.target.value
    }))
  }

  const handleFormSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault()

    //validations
    if (loginData.email.trim() === "") {
      toast.error('email is required !')
      return
    }
    if (loginData.password.trim() === "") {
      toast.error('Password is required !')
      return
    }

    try {
      setLoading(true)
      // const userInfo = await LoginUser(loginData)
      await login(loginData) // login function : useAuth
      toast.success('Login success')
      // setLoginData({
      //   email: '', password: ''
      // })
      navigate("/dashboard")
    } catch (error: any) {
      toast.error('Error in loging the user...')
      if (error?.status === 400) {
        setError(error)
      } else {
        setError(error)
      }
    }
    finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-backgorund text-foreground px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className='w-full max-w-md'>
        <Card className="bg-card/70 backdrop-blur-xl border-border shadow-2xl rounded-2xl p-6">
          <CardContent>
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className='text-4xl font-bold text-center'>
              Welcome Back
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className='text-4xl font-bold text-center'>
              Login to access your authentication app
            </motion.p>
            {
              error && (
                <div className='mt-6'>
                  <Alert variant="destructive">
                    <CheckCircle2Icon />
                    <AlertTitle>
                      {
                        error?.response ? error?.response?.data?.message : error?.message
                      }
                    </AlertTitle>
                  </Alert>
                </div>
              )
            }
            <form onSubmit={handleFormSubmit} className='mt-8 space-y-6'>
              <div className="space-y-2">
                <Label htmlFor='email'>Email</Label>
                <div className="relative">
                  <Mail className='absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground' />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter email"
                    className='pl-10'
                    name="email"
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor='password'>Password</Label>
                <div className="relative">
                  <Lock className='absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground' />
                  <Input
                    id="password"
                    type="password"
                    placeholder="........."
                    className='pl-10'
                    name="password"
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <Button type='submit'
                disabled={loading}
                className='w-full rounded-2xl text-lg'>
                {
                  loading ? (<><Spinner />Please wait...</>) : ("Login")
                }
              </Button>
              {/* Divider */}
              <div className="flex items-center gap-4 my-4">
                <div className="flex-1 h-[1px] bg-border"></div>
                <span className="text-muted-foreground text-sm">OR</span>
                <div className="flex-1 h-[1px] bg-border"></div>
              </div>

              {/* OAuthButtons */}
              <div className="flex items-center gap-4 my-4">
                <OAuth2Buttons />
              </div>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

export default Login