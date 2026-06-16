import { useEffect, useRef, useState } from 'react';
import { imgurl, callApi, apibaseurl } from './lib';
import './App.css';
import ProgressBar from './components/ProgressBar.jsx';

const App = () => {
    const [isSignin, setIsSignIn] = useState(true);
    const finput = useRef();
    const [isProgress, setIsProgress] = useState(false);
    const [errorData, setErrorData] = useState({});
    const [showForgot, setShowForgot] = useState(false);
    const [forgotEmail, setForgotEmail] = useState("");

    const [signupData, setSignupData] = useState({
        fullname: "",
        phone: "",
        email: "",
        password: "",
        retypepassword: ""
    });

    const [signinData, setSigninData] = useState({
        username: "",
        password: ""
    });

    useEffect(()=>{
        setTimeout(() => {finput.current?.focus();}, 0);
    }, [isSignin]);

    function switchWindow(){
        setIsSignIn(prev => !prev);
        setErrorData({});
        setShowForgot(false);
        setForgotEmail("");
        setSigninData({ username: "", password: "" });
        setSignupData({ fullname: "", phone: "", email: "", password: "", retypepassword: "" });
    }

    function handleSigninInput(e){
        const {name, value} = e.target;
        setSigninData({...signinData, [name]: value});
    }

    function handleSignupInput(e){
        const {name, value} = e.target;
        setSignupData({...signupData, [name]: value});
    }

    function validateSignup(){
        let errors = {};
        if(signupData.fullname === "") errors.fullname = true;
        if(signupData.phone === "") errors.phone = true;
        if(signupData.email === "") errors.email = true;
        if(signupData.password === "") errors.password = true;
        if(signupData.retypepassword === "" || signupData.password !== signupData.retypepassword) errors.retypepassword = true;
        setErrorData(errors);
        return Object.keys(errors).length > 0;
    }

    function validateSignin(){
        let errors = {};
        if(signinData.username === "") errors.username = true;
        if(signinData.password === "") errors.password = true;
        setErrorData(errors);
        return Object.keys(errors).length > 0;
    }

    function signin(){
        if(validateSignin()) return;
        setIsProgress(true);
        callApi("POST", apibaseurl + "/authservice/signin", signinData, null, signinResponseHandler);
    }

    function signup(){
        if(validateSignup()) return;
        setIsProgress(true);
        callApi("POST", apibaseurl + "/authservice/signup", signupData, null, signupResponseHandler);
    }

    function signinResponseHandler(res){
        if(res.code != 200)
            alert(res.message);
        else{
            localStorage.setItem("token", res.jwt);
            window.location.replace("/home");
        }
        setIsProgress(false);
    }

    function signupResponseHandler(res){
        alert(res.message);
        setIsProgress(false);
        setSignupData({ fullname: "", phone: "", email: "", password: "", retypepassword: "" });
        finput.current?.focus();
    }

    function forgotPassword(){
        if(forgotEmail === ""){
            alert("Please enter your email address!");
            return;
        }
        setIsProgress(true);
        callApi("GET", apibaseurl + "/authservice/getuser/" + forgotEmail, null, null, (res) => {
            setIsProgress(false);
            if(res.code != 200)
                alert("Email not found! Please check your email address.");
            else
                alert("Your password has been sent to: " + forgotEmail + "\nPlease check your email.");
        });
    }

    return (
        <div className='app'>
            <div className='container' key={isSignin ? "signin" : "signup"}>
                <div className='container-header'>
                    <label>{isSignin ? "Login" : "Create Account"}</label>
                    <img src={imgurl + "logo.png"} alt='' />
                </div>
                <div className='container-content'>
                    {isSignin ?
                        <>
                        {!showForgot ? (
                            <>
                            <label>Username*</label>
                            <div className='input-group'>
                                <img src={imgurl + "user.png"} />
                                <input type='text' ref={finput} className={errorData.username ? 'error' : ''} placeholder='Enter email id' autoComplete='off' name="username" value={signinData.username} onChange={(e)=>handleSigninInput(e)} />
                            </div>
                            <label>Password*</label>
                            <div className='input-group'>
                                <img src={imgurl + "padlock.png"} />
                                <input type='password' className={errorData.password ? 'error' : ''} placeholder='Enter password' name='password' value={signinData.password} onChange={(e)=>handleSigninInput(e)} />
                            </div>
                            <p>Forgot <span style={{cursor:'pointer', color:'#1565c0'}} onClick={()=>setShowForgot(true)}>Password?</span></p>
                            <button onClick={()=>signin()}>Let's start</button>
                            <label onClick={()=>switchWindow()}>Don't have an account? <span>Sign up</span></label>
                            </>
                        ) : (
                            <>
                            <label>Enter your registered Email</label>
                            <div className='input-group'>
                                <img src={imgurl + "email.png"} />
                                <input type='text' placeholder='Enter email id' autoComplete='off' value={forgotEmail} onChange={(e)=>setForgotEmail(e.target.value)} />
                            </div>
                            <button onClick={()=>forgotPassword()}>Reset Password</button>
                            <label style={{cursor:'pointer'}} onClick={()=>setShowForgot(false)}>Back to <span>Login</span></label>
                            </>
                        )}
                        </>
                    :
                        <>
                        <label>Full Name*</label>
                        <div className='input-group'>
                            <img src={imgurl + "user.png"} />
                            <input type='text' ref={finput} className={errorData.fullname ? 'error' : ''} placeholder='Enter full name' autoComplete='off' name='fullname' value={signupData.fullname} onChange={(e)=>handleSignupInput(e)} />
                        </div>
                        <label>Mobile Number*</label>
                        <div className='input-group'>
                            <img src={imgurl + "phone.png"} />
                            <input type='text' className={errorData.phone ? 'error' : ''} placeholder='Enter mobile number' autoComplete='off' name='phone' value={signupData.phone} onChange={(e)=>handleSignupInput(e)} />
                        </div>
                        <label>Email Address*</label>
                        <div className='input-group'>
                            <img src={imgurl + "email.png"} />
                            <input type='text' className={errorData.email ? 'error' : ''} placeholder='Enter email id' autoComplete='off' name='email' value={signupData.email} onChange={(e)=>handleSignupInput(e)} />
                        </div>
                        <label>Password*</label>
                        <div className='input-group'>
                            <img src={imgurl + "padlock.png"} />
                            <input type='password' className={errorData.password ? 'error' : ''} placeholder='Enter password' autoComplete='off' name='password' value={signupData.password} onChange={(e)=>handleSignupInput(e)} />
                        </div>
                        <label>Re-type Password*</label>
                        <div className='input-group'>
                            <img src={imgurl + "padlock.png"} />
                            <input type='password' className={errorData.retypepassword ? 'error' : ''} placeholder='Re-type your password' autoComplete='off' name='retypepassword' value={signupData.retypepassword} onChange={(e)=>handleSignupInput(e)} />
                        </div>
                        <button onClick={()=>signup()}>Register</button>
                        <label onClick={()=>switchWindow()}>Already have an account? <span>Sign in</span></label>
                        </>
                    }
                </div>
                <div className='container-footer'>Copyright @ 2026. All rights reserved.</div>
            </div>
            <ProgressBar isProgress={isProgress}/>
        </div>
    );
}

export default App;