import React, { useState, useRef } from 'react';
import { Divider } from 'primereact/divider';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import axios from 'axios'; 
import { Messages } from 'primereact/messages';
import { useNavigate } from 'react-router-dom';
import {jwtDecode} from 'jwt-decode'

export default function TemplateDemo() {
    const msgs = useRef(null);  
    const navigate = useNavigate()
    const [username, setUsername] = useState('');
    const [name, setname] = useState('');
    const [email, setemail] = useState('');

    const [password, setPassword] = useState('');
    const [cpassword, setcPassword] = useState('');
  
       
  
    
    const register = async () => {
        if (cpassword != password) {


            msgs.current.clear();
            msgs.current.show([
                {
                    sticky: true,
                    severity: 'error',
                    summary: 'Error',
                    detail: "הסיסמאות אינן תואמות",
                    closable: false
                }
            ]);
            return
        }
        try {
            
            const res = await axios.post('http://localhost:4321/api/auth/register', {
                username,
                name,
                email,
                password,
                cpassword


            });


            msgs.current.clear();
            msgs.current.show([
                {
                    sticky: true,
                    severity: 'success',
                    summary: 'Success',
                    detail: res.data.message,
                    closable: false
                }
            ]);

            localStorage.setItem("token", res.data.token)
             console.log(res.data.token);
             const token = localStorage.getItem('token');
             const ttoken=jwtDecode(token)
             console.log(ttoken);
            
        } catch (error) {
           
            const m = error.response?.data?.message || "שגעכלעכול"
            console.log(m);

            msgs.current.clear();
            msgs.current.show([
                {
                    sticky: true,
                    severity: 'error',
                    summary: 'Error',
                    detail: m,
                    closable: false
                }
            ]);
        }
    };

    return (
        <div className="card" >
            <div className="flex flex-column md:flex-row">
                <div className="w-full md:w-5 flex flex-column align-items-center justify-content-center gap-3 py-5">
                    <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                        <label className="w-6rem">Username</label>
                        <InputText
                            id="username"
                            type="text"
                            className="w-12rem"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>

                    <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                        <label className="w-6rem">Name</label>
                        <InputText
                            id="name"
                            type="text"
                            className="w-12rem"
                            value={name}
                            onChange={(e) => setname(e.target.value)} 
                        />
                    </div>
                    <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                        <label className="w-6rem">Email</label>
                        <InputText
                            id="email"
                            type="email"
                            className="w-12rem"
                            value={email}
                            onChange={(e) => setemail(e.target.value)} 
                        />
                    </div>
                    <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                        <label className="w-6rem">Password</label>
                        <InputText
                            id="password"
                            type="password"
                            className="w-12rem"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}  
                        />
                    </div>
                    <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                        <label className="w-6rem">Confirm Password</label>
                        <InputText
                            id="cpassword"
                            type="password"
                            className="w-12rem"
                            value={cpassword}
                            onChange={(e) => setcPassword(e.target.value)}  
                        />
                    </div>
                    <Button
                        label="register"
                        icon="pi pi-user"
                        className="w-10rem mx-auto"
                        onClick={register}
                    />
                </div>
                <div className="w-full md:w-5 flex align-items-center justify-content-center py-5">
                    <Button label="login" icon="pi pi-user-plus" severity="success" className="w-10rem" onClick={() => navigate('/login')}></Button>
                </div>
                <Messages ref={msgs} /> 
            </div>
        </div>
    );
}

