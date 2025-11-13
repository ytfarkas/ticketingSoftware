import React, {useState} from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


function Login(){
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [errorMessage, setErrorMessage] = useState("")
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) =>{
        e.preventDefault();
        setErrorMessage("");
        
        try{
            const res = await axios.post("http://localhost:5000/api/users/login", {
                email,
                password,
            });

        
        console.log("Login Sucess!:", res.data);
        //setErrorMessage("Login Sucess!")
        localStorage.setItem("token", res.data.token);
        navigate("dashboard")

        } catch (error: any){
            if(error.ressponse){
                setErrorMessage(error.ressponse.data.message || "Login Failed");
                console.error("Login Failed", error);
            } 
        }
    };

    return(
        <div>
            <h1>Login</h1>
            {errorMessage && ( 
            <div>
                {errorMessage}
            </div>
            )}

            <form onSubmit={handleSubmit}>
                <input 
                type = "email" 
                placeholder="Email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)}
                ></input>

                <input
                type = "password"
                placeholder = "Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                ></input>

                <button type ="submit">Login</button>
            </form>
        </div>
    );
}
export default Login;
