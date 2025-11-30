
import React, { useState, useEffect } from 'react';
import { Button } from 'primereact/button';


import { Rating } from 'primereact/rating';

import '@fortawesome/fontawesome-free/css/all.min.css';
import { Card } from 'primereact/card';

import 'font-awesome/css/font-awesome.min.css';
import axios from 'axios';
import 'primereact/resources/themes/lara-light-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import 'primeflex/primeflex.css';
import { jwtDecode } from 'jwt-decode';
import { useParams } from 'react-router-dom';
export default function Single() {
    const [apart, setapart] = useState(null)
    const [dtoken, setdtoken] = useState(null)
    const [userid, setuserid] = useState(null)
    const [boolean,setboolean]=useState("false")
    const {idd} = useParams();
    useEffect(() => {
        console.log("IDD received:", idd);  // הדפסת ה-idd לבדיקת התוצאה
        if (!idd) {
            console.error("IDD is undefined or invalid!");  // אם idd לא קיים, הצג שגיאה
            return;
        }
        
        const fetchdata=async()=>{
           const token=localStorage.getItem('token')
           let dcode=null
           if(token){
            dcode=jwtDecode(token)
           }
           const res = await axios.get(`http://localhost:4321/api/apartment/${idd}`);

            setapart(res.data)
            console.log(res.data);
            console.log(dcode);
            
            if(dcode&&res.data.owner.id===dcode.id)
setboolean("true")



  
 



        }
        fetchdata()
    } , [idd])
       
    
        // const footer = () => (
        //     <div className="col-12 sm:col-6 lg:col-12 xl:col-4 p-2" key={apart._id}>
        //         <div className="p-4 border-1 surface-border surface-card border-round">
        //             <div className="flex flex-wrap align-items-center justify-content-between gap-2">
        //                 <div className="flex align-items-center gap-2">
        //                     <i className="fa-solid fa-location-dot" />
        //                     <span className="font-semibold">{apart.region}</span>
        //                 </div> 
        //                  <Tag value={apart.inventoryStatus} severity={getSeverity(apart)} />
        //             </div>
        //             <div className="flex flex-column align-items-center gap-3 py-5">
        //                 <img className="w-9 shadow-2 border-round" src={`/${apart.imgurl}`} alt={apart.name} />

        //                 <Rating value={apart.rating} readOnly cancel={false} />
        //             </div>
        //             <div className="flex align-items-center justify-content-center">
        //                 <span className='text-2xl font-semibold'> <i className='fas fa-bed'></i>   {apart.beds}</span>


        //             </div>
        //             <div className="flex align-items-center justify-content-between">
        //                 <span className="text-2xl font-semibold">nis{apart.cost}</span>

        //                 {/* {dtoken ? <Button icon="pi pi-heart" className="p-button-rounded" id="ttt" disabled={apart.inventoryStatus === 'OUTOFSTOCK'} onClick={() => { addfavorite(apart) }} /> : null} */}
        //             </div>
        //                 {boolean ? <Button icon="pi pi-trash" className="p-button-rounded" id="ttt" disabled={product.inventoryStatus === 'OUTOFSTOCK'} onClick={() => {addfavorite(product)}} /> : null}
        //                 {!boolean ? <Button  className="p-button-text" id="ttt" disabled={product.inventoryStatus === 'OUTOFSTOCK'} onClick={() => {addfavorite(product)}} />:null }
        //         </div>
        //     </div>
        // );

    
    return (
        
            // <Card title="Advanced Card" subTitle="Card subtitle" footer={footer} className="md:w-25rem" />
     <div >"fghjkjh"</div>
    );


}