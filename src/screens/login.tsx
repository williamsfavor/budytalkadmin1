import {  useState,type FC } from "react";
import type { ChangeEvent } from "react";
import Logo from "@/assets/budytalk.svg";
import CustomInput from "@/components/ui/inputComp";
import { useNavigate} from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { login } from "@/store/auth/auth";
import type { AppDispatch, RootState } from "@/store/store";



//login component
const LoginWrapper:FC = () => {

  
    // useEffect(()=>{
    //   loginAdmin();
    // },[])

    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');

    const navigate = useNavigate();

    const dispatch = useDispatch<AppDispatch>();
    const { loading } = useSelector((state: RootState) => state.auth);


    function handleEmailInput(event:ChangeEvent<HTMLInputElement>){
        setEmail(event.target.value);
    }

    function handlePasswordInput(event:ChangeEvent<HTMLInputElement>){
      setPassword(event.target.value);
    }

     async function loginAdmin(){

     const response = await dispatch(login({email,password}));
     if(response.payload ){
      console.log(response.payload);
      navigate('/loading')
     }
     
    }

console.log(loading);
    return (
      <div className="w-screen h-screen bg-white flex items-center justify-center">
        <div className="w-[27rem] h-[30rem] shadow-2xl flex items-center justify-center space-y-4.5 flex-col rounded-2xl py-[10px] px-[26px]">
          <img src={Logo} className="h-[60px]"></img>
          <p className="p-[2px"></p>
          <div className="w-full h-auto space-y-1">
            <h1 className="font-bold text-2xl text-primary">Sign In</h1>
            <h3 className="text-gray-500 text-sm">
              Enter your email and password to sign in
           
            </h3>
          </div>

          <div className="w-full space-y-4">
            <CustomInput
              inputType="text"
              title="Email"
              value={email}
              onChange={ handleEmailInput}
              placeholder="mail@simmmple.com"
            ></CustomInput>
            <CustomInput
              inputType="password"
              value={password}
              onChange={handlePasswordInput}
              title="Password"
              placeholder="Min. 8 characters"
            ></CustomInput>
          </div>

          <div className="flex w-full space-x-2">
            <input type="checkbox"></input>
            <p className="text-sm">Keep me logged in</p>
          </div>

          <button 
            onClick={()=>loginAdmin()} 
            disabled={loading}
            className="py-3 rounded-2xl bg-primary text-white w-full flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Signing In...</span>
              </div>
            ) : (
              "Sign In"
            )}
          </button>
        </div>
      </div>
    );
  


};



export default LoginWrapper;
