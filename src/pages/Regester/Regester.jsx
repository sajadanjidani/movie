import { useState } from "react"
import Swal from 'sweetalert2'


export default function Regester () {
    
    const [userName , setUserName] = useState('')
    const [userEmail , setUserEmail] = useState('')
    const [userPassword , setUserPassword] = useState('') 
    const [confrimPassword , setConfrimPassword] = useState('')

    const userNameHandler = e => {
        setUserName(e.target.value)
    }
    const userEmailHandler = e => {
        setUserEmail(e.target.value)
    }
    const userPasswordHandler = e => {
        setUserPassword(e.target.value)
    }
    const confrimPasswordHandler = e => {
        setConfrimPassword(e.target.value)
    }

    // alert
    const alertFunc = (alertTitle, icon = 'error') => {
        Swal.mixin({
            toast: true,
            position: "top-end",
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
            didOpen: (toast) => {
                toast.onmouseenter = Swal.stopTimer;
                toast.onmouseleave = Swal.resumeTimer;
            }
        }).fire({
            icon: icon,
            title: alertTitle
        });        
    } 

    const submitHandler = e => {
        e.preventDefault()
        if(userName){
            if(userEmail){
                if(userPassword){
                    if(confrimPassword){
                        if(userPassword === confrimPassword){
                            alertFunc(`Your account has been created successfully! Welcome aboard. 🎉`,'success')
                        }else{
                            alertFunc(`Passwords do not match.`)
                        }
                    }else{
                        alertFunc(`Please confirm your password.`)
                    }
                }else{
                    alertFunc(`Please enter your password.`)
                }
            }else{
                alertFunc(`Please enter your email address.`)
            }
        }else{
            alertFunc(`Please enter your username.`)
        }
        console.log('submit')
    }

    return(
        <div className="w-full h-dvh bg-linear-30 bg-blue-300 from-5% to-blue-800 pt-30 ">
            <div className="w-8/10 h-9/10 rounded-4xl bg-white/20 dark:bg-[#1A1919]/30 m-auto">
                <form className="grid w-8/10 h-full gap-5 m-auto py-14 *:px-5 *:mx-auto">
                    <input className="w-8/10 rounded-2xl border border-white" value={userName} onChange={e => userNameHandler(e)} type="text" placeholder="username"/>
                    <input className="w-8/10 rounded-2xl border border-white" value={userEmail} onChange={e => userEmailHandler(e)} type="email" placeholder="email"/>
                    <input className="w-8/10 rounded-2xl border border-white" value={userPassword} onChange={e => userPasswordHandler(e)} type="password" placeholder="password"/>
                    <input className="w-8/10 rounded-2xl border border-white" value={confrimPassword} onChange={e => confrimPasswordHandler(e)} type="password" placeholder="confirm password"/>
                    <input className="w-8/10 rounded-2xl border border-white" value='submit' type="submit" onClick={e => submitHandler(e)}/>
                </form>
            </div>
        </div>
    )
}