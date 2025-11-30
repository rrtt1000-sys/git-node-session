
import React, { useState, useRef } from 'react';

import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import axios from 'axios'; 
import { Messages } from 'primereact/messages';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode'
import { InputTextarea } from 'primereact/inputtextarea';
import { Rating } from "primereact/rating";
import { Dropdown } from 'primereact/dropdown';
import { useEffect } from 'react';
import { Checkbox } from "primereact/checkbox";



export default function Add() {
    const msgs = useRef(null);
    const navigate = useNavigate();
    const [cost, setCost] = useState(0);
    const [region, setRegion] = useState(null);
    const [rating, setRating] = useState(null);
    const [desc, setDesc] = useState('');
    const [address, setAddress] = useState('');
    const [imgurl, setImgUrl] = useState('');
    const [details, setDetails] = useState([]);
    const [beds, setBeds] = useState(0);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [currentImageClass, setCurrentImageClass] = useState('active');
    const [nextImageClass, setNextImageClass] = useState('next');

    const cities = [
        { name: 'north', code: 'N' },
        { name: 'east', code: 'RM' },
        { name: 'center', code: 'LDN' },
    ];



    const onDetailsChange = (e) => {
        let _details = [...details];

        if (e.checked)
            _details.push(e.value);
        else
            _details.splice(_details.indexOf(e.value), 1);

        setDetails(_details);
    };



    const add = async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            msgs.current.clear();
            msgs.current.show([{
                severity: 'error',
                summary: 'Error',
                detail: 'User not authenticated!',
                closable: true
            }]);
            return;
        }
        const ttoken = jwtDecode(token);
        const owner = ttoken.id;

        try {
            const res = await axios.post('http://localhost:4321/api/apartment', {
                address, cost, details, rating, region: region.name, imgurl, desc, beds, owner
            }, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            msgs.current.clear();
            msgs.current.show([{
                sticky: true,
                severity: 'success',
                summary: 'Success',
                detail: res.data.message,
                closable: false
            }]);

        } catch (error) {
            const m = error.response?.data?.message || "שגיאה";
            console.log(m);

            msgs.current.clear();
            msgs.current.show([{
                sticky: true,
                severity: 'error',
                summary: 'Error',
                detail: m,
                closable: false
            }]);
        }
    };

    return (
       
            <div className='all'>
                <div className="card" >
                     <div className="flex flex-column md:flex-row"> 
                     <div className="w-full md:w-5 flex flex-column align-items-center justify-content-center gap-3 py-5"> 

                    <div className="card flex justify-content-center">
                    <label className="w-6rem">Region</label>
                        <Dropdown value={region} onChange={(e) => setRegion(e.value)} options={cities} optionLabel="name"
                            placeholder="Select a region" className="w-full md:w-14rem" />
                    </div>

                    <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                        <label className="w-6rem">Cost</label>
                        <InputText
                            id="cost"
                            type="number"
                            className="w-12rem"
                            value={cost}
                            onChange={(e) => setCost(e.target.value)}
                        />
                    </div>
                    <div className="card flex justify-content-center">
                    <label className="w-6rem">Rating</label>
                        <Rating value={rating} onChange={(e) => setRating(e.value)} cancel={false} />
                    </div>
                    <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                        <label className="w-6rem">Description</label>
                        <InputTextarea
                            id="desc"
                            rows={3}
                            cols={30}
                            className="w-12rem"
                            value={desc}
                            onChange={(e) => setDesc(e.target.value)}
                        />
                    </div>
                    <div className="card flex flex-wrap justify-content-center gap-3">
                   
                        <div className="flex align-items-center">
                            <Checkbox inputId="detail1" name="apartment" value="Pool" onChange={onDetailsChange} checked={details.includes('Pool')} />
                            <label htmlFor="detail1" className="ml-2">Pool</label>
                        </div>
                        <div className="flex align-items-center">
                            <Checkbox inputId="detail2" name="apartment" value="Yard" onChange={onDetailsChange} checked={details.includes('Yard')} />
                            <label htmlFor="detail2" className="ml-2">Yard</label>
                        </div>
                        <div className="flex align-items-center">
                            <Checkbox inputId="detail3" name="apartment" value="Parking" onChange={onDetailsChange} checked={details.includes('Parking')} />
                            <label htmlFor="detail3" className="ml-2">Parking</label>
                        </div>
                        <div className="flex align-items-center">
                            <Checkbox inputId="detail4" name="apartment" value="Towels" onChange={onDetailsChange} checked={details.includes('Towels')} />
                            <label htmlFor="detail4" className="ml-2">Towels and Bed Linens</label>
                        </div>
                    </div>

                    <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                        <label className="w-6rem">Beds</label>
                        <InputText
                            id="beds"
                            type="number"
                            className="w-12rem"
                            value={beds}
                            onChange={(e) => setBeds(e.target.value)}
                        />
                    </div>
                    <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                        <label className="w-6rem">Image URL</label>
                        <InputText
                            id="imgurl"
                            type="string"
                            className="w-12rem"
                            value={imgurl}
                            onChange={(e) => setImgUrl(e.target.value)}
                        />
                    </div>
                    <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                        <label className="w-6rem">Address</label>
                        <InputText
                            id="address"
                            type="string"
                            className="w-12rem"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                        />
                    </div>

                    <Button label="Add Apartment" icon="pi pi-plus" className="w-10rem mx-auto" onClick={() => { add(); setTimeout(() => navigate('/All'), 2000); }} />

                    


                    <Messages ref={msgs} />
                     </div> 
                     </div> 
                </div>
            </div>
      
    );
}