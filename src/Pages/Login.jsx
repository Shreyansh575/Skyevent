import React, { useState } from 'react'



const Login = () => {
    const [disable, setdisable] = useState(false)
  return (
    <div className={`  h-screen w-screen top-16  fixed backdrop-blur-[5px] flex justify-center items-center z-80000`}>

        <div className='  h-120 -mt-20 rounded-2xl w-100 backdrop-blur-xl flex items-center justify-center'>
<div className='space-y-3 '>

            <Show when="signed-out">
          <SignInButton />
          <SignUpButton />
        </Show>
        <Show when="signed-in">
          <UserButton />
        </Show>


</div>

        </div>
      
    </div>
  )
}

export default Login
