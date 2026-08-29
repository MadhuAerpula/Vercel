// import { motion } from 'framer-motion'
// import { Card } from '@/components/ui/card'
// import { Label } from '@/components/ui/label'
// import { CardContent } from '@/components/ui/card'
// const SignUp = () => {
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-background text-foreground px-4 py-10">
//       <motion.div
//         initial={{ opacity: 0, y: 0 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         className='w-full max-w-md'
//       >
//         <Card className="bg-card/70 backdrop-blur-xl border border-shadow-2xl rounded-2xl p-6">
//           <CardContent>
//             <motion.h1
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ delay: 0.2 }}
//               className='text-4xl font-bold text-center'
//             >
//               Create Your Account
//             </motion.h1>
//             <motion.p
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ delay: 0.4 }}
//               className='text-4xl font-bold text-center'
//             >
//               join the nect-genration authentication platform
//             </motion.p>
//             <form className='mt-8 space-y-6'>
//               <div className="space-y-2">
//                 <Label htmlFor="text">Name</Label>
//               </div>
//             </form>
//           </CardContent>
//         </Card>
//       </motion.div>
//     </div>
//   )
// }

// export default SignUp


// import { type FormEvent } from "react";
// import { motion } from "framer-motion";
// import { User, Mail, Lock } from "lucide-react";

// const SignUp = () => {
//   const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     console.log("Form submitted");
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-background text-foreground px-4 py-10">

//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         className="w-full max-w-md"
//       >

//         {/* Card */}
//         <div className="bg-card/70 backdrop-blur-xl border border-border shadow-2xl rounded-2xl p-6">

//           <motion.h1
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ duration: 0.2 }}
//             className="text-4xl font-bold text-center"
//           >
//             Create Your Account
//           </motion.h1>

//           <motion.p
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ duration: 0.4 }}
//             className="text-sm text-muted-foreground text-center mt-2"
//           >
//             Join the next generation authentication platform
//           </motion.p>

//           <form
//             onSubmit={handleFormSubmit}
//             className="mt-8 space-y-6"
//           >

//             {/* Name */}
//             <div className="space-y-2">
//               <label htmlFor="name" className="text-sm font-medium">
//                 Name
//               </label>

//               <div className="relative">
//                 <User className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />

//                 <input
//                   id="name"
//                   name="name"
//                   type="text"
//                   placeholder="Enter your name"
//                   className="w-full rounded-md border border-border bg-background px-10 py-2 outline-none focus:ring-2 focus:ring-primary"
//                 />
//               </div>
//             </div>

//             {/* Email */}
//             <div className="space-y-2">
//               <label htmlFor="email" className="text-sm font-medium">
//                 Email
//               </label>

//               <div className="relative">
//                 <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />

//                 <input
//                   id="email"
//                   name="email"
//                   type="email"
//                   placeholder="Enter your email"
//                   className="w-full rounded-md border border-border bg-background px-10 py-2 outline-none focus:ring-2 focus:ring-primary"
//                 />
//               </div>
//             </div>

//             {/* Password */}
//             <div className="space-y-2">
//               <label htmlFor="password" className="text-sm font-medium">
//                 Password
//               </label>

//               <div className="relative">
//                 <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />

//                 <input
//                   id="password"
//                   name="password"
//                   type="password"
//                   placeholder="Enter your password"
//                   className="w-full rounded-md border border-border bg-background px-10 py-2 outline-none focus:ring-2 focus:ring-primary"
//                 />
//               </div>
//             </div>

//             {/* Button */}
//             <button
//               type="submit"
//               className="w-full rounded-md bg-primary py-2 font-medium text-primary-foreground hover:opacity-90"
//             >
//               Create Account
//             </button>

//           </form>
//         </div>

//       </motion.div>
//     </div>
//   );
// };

// export default SignUp;

import { Card, CardContent } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { motion } from 'framer-motion'
import { User, Mail, Lock } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import React, { useState } from 'react'
// import type RegisterData from '@/models/RegisterData'
import toast from 'react-hot-toast'
// import { RegisterUser } from '@/services/AuthService'
import { useNavigate } from 'react-router'
import OAuth2Buttons from '@/components/OAuth2Buttons'


const Signup = () => {
  const [data, setData] = useState({
    name: '', email: '', password: ''
  })
  // const [loading, setLoading] = useState<boolean>(false)
  // const [error, setError] = useState(null)

  //text input,email,passowrd,number,textarea ...
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setData(value => (
      {
        ...value, [e.target.name]: e.target.value
      }
    ))
  }

  const navigate = useNavigate()
  //handle form submit
  const handleFormSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault()

    //validations
    if (data.name.trim() === "") {
      toast.error('Name is required !')
      return
    }

    if (data.email.trim() === "") {
      toast.error('Email is required !')
      return
    }
    if (data.password.trim() === "") {
      toast.error('Password is required !')
      return
    }

    try {
      // const response = await RegisterUser(data)
      toast.success('User registred successfully')
      setData({
        name: '', email: '', password: ''
      })
      navigate("/login")
    } catch (error) {
      toast.error('Error in registering the user...')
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
            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className='text-4xl font-bold text-center'>
              Create Your Account
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className='text-4xl font-bold text-center'>
              Join the next-generation authentication platform
            </motion.p>
            {/* Form */}
            <form onSubmit={handleFormSubmit} className='mt-8 space-y-6'>
              {/* Name */}
              <div className="space-y-2">
                <Label htmlFor='name'>Name</Label>
                <div className="relative">
                  <User className='absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground' />
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter name"
                    className='pl-10'
                    name="name"
                    onChange={handleInputChange}
                  />
                </div>
              </div>
              {/* Email */}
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
              {/* Password */}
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
              <Button type='submit' className='w-full rounded-2xl text-lg'>Sign Up</Button>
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

export default Signup