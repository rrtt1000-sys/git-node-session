

import React, { useState, useEffect } from 'react';
import { Button } from 'primereact/button';
import { DataView, DataViewLayoutOptions } from 'primereact/dataview';
import { Rating } from 'primereact/rating';
import { Tag } from 'primereact/tag';
import '@fortawesome/fontawesome-free/css/all.min.css';

import { classNames } from 'primereact/utils';
import { InputText } from 'primereact/inputtext';
import { Menubar } from 'primereact/menubar';
import { Dropdown } from 'primereact/dropdown';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown } from '@fortawesome/free-solid-svg-icons'; // Import the icon you want to use
import 'font-awesome/css/font-awesome.min.css';
import axios from 'axios';
import 'primereact/resources/themes/lara-light-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import 'primeflex/primeflex.css';
import { jwtDecode } from 'jwt-decode';
import { Navigate } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

export default function All() {
    const navigate=useNavigate()
    const [products, setProducts] = useState([]);
    const [allProducts, setAllProducts] = useState([]);
    const [layout, setLayout] = useState('grid');
    const [searches, setSearches] = useState({ s1: '', s2: '', s3: '' });
    const [dtoken, setdtoken] = useState(null);
    const regions = [{ label: 'West', value: 'west' },
    { label: 'North', value: 'north' },
    { label: 'Center', value: 'center' },
    { label: 'All', value: null }]

    const start = (
        <div className="flex align-items-center gap-2">
            <div><i className="pi pi-filter" /> Filter</div>
            <InputText
                placeholder="Max Cost"
                type="number"
                className="w-8rem sm:w-auto"
                value={searches.s1}
                onChange={(e) => setSearches({ s1: e.target.value, s2: searches.s2, s3: searches.s3 })}
            />
            <InputText
                placeholder="Min Bads"
                type="number"
                className="w-8rem sm:w-auto"
                value={searches.s2}
                onChange={(e) => setSearches({ s1: searches.s1, s2: e.target.value, s3: searches.s3 })}
            />
            <Dropdown
                options={regions}
                optionLabel="label"
                optionValue="value"
                placeholder="Select Region"
                className="w-8rem sm:w-auto"
                value={searches.s3}
                onChange={(e) => setSearches({ s1: searches.s1, s2: searches.s2, s3: e.target.value })}
            />
        </div>
    );
    const end = <div className='delete'><Button onClick={() => setSearches({ s1: '', s2: '', s3: '' },)} label='Reset'></Button></div>

    const allProd = async () => {
        const res = await axios.get('http://localhost:4321/api/apartment');
        if (res.status === 200) {
            const data = res.data;
            setAllProducts(data);
            setProducts(data);
        }
    };

    useEffect(() => {
        allProd();
        const token = localStorage.getItem('token');
        if (token) {
            try { setdtoken(jwtDecode(token)) } catch (error) {
                console.log("nfddfn");

            }

        }



    }, []);

    useEffect(() => {
        let filtered = allProducts;

        if (searches.s1) {
            filtered = filtered.filter(p => p.cost <= parseInt(searches.s1));
        }

        if (searches.s2) {
            filtered = filtered.filter(p => p.bads >= parseInt(searches.s2));
        }

        if (searches.s3) {
            filtered = filtered.filter(p =>
                p.region === searches.s3
            );
        }

        setProducts(filtered);
    }, [searches, allProducts]);

    const getSeverity = (product) => {
        switch (product.inventoryStatus) {
            case 'INSTOCK':
                return 'success';
            case 'LOWSTOCK':
                return 'warning';
            case 'OUTOFSTOCK':
                return 'danger';
            default:
                return null;
        }
    };
    const addfavorite = async (product) => {
const data=JSON.parse(localStorage.getItem("favorites"))
const findd=data.find((i)=>{i._id===product._id})
if(findd){
    msgs.current.clear();
    msgs.current.show([{
        sticky: true,
        severity: 'error',
        summary: 'Error',
        detail: "this apartment already save",
        closable: false
    }]);
}

const yyy = dtoken.id
        console.log(yyy);
        console.log(product._id);


        try {
            const res = await axios.put(`http://localhost:4321/api/user/${yyy}`, { idd: product._id }
                
                
            )
            localStorage.setItem("favorites",JSON.stringify(res.data))
            console.log(dtoken.favorites);

        }
        catch (error) {
            console.log("fdbfdb")
        }

        
    }


    const listItem = (product, index) => (
        <div className="col-12" key={product._id}>
            <div className={classNames('flex flex-column xl:flex-row xl:align-items-start p-4 gap-4', { 'border-top-1 surface-border': index !== 0 })}>
                <img className="w-9 sm:w-16rem xl:w-10rem shadow-2 mx-auto border-round" src={`/${product.imgurl}`} alt={product.name} />
                <div className="flex flex-column sm:flex-row justify-content-between align-items-center xl:align-items-start flex-1 gap-4">
                    <div className="flex flex-column align-items-center sm:align-items-start gap-3">
                        <div className="flex align-items-center gap-3">
                            <span className="flex align-items-center gap-2">

                                <span className='text-2xl font-semibold'> <i className='fas fa-bed'></i>   {product.beds}</span>

                            </span>

                        </div>
                        <Rating value={product.rating} readOnly cancel={false} />
                        <div className="flex align-items-center gap-3">
                            <span className="flex align-items-center gap-2">
                                <i className="fa-solid fa-location-dot" />

                            </span>
                            <Tag value={product.inventoryStatus} severity={getSeverity(product)} />
                        </div>
                    </div>
                    <div className="flex sm:flex-column align-items-center sm:align-items-end gap-3 sm:gap-2">
                        <span className="text-2xl font-semibold">₪{product.cost}</span>
                        {dtoken ? <Button icon="pi pi-heart" className="p-button-rounded" id="ttt" disabled={product.inventoryStatus === 'OUTOFSTOCK'} onClick={() => {addfavorite(product),alert("הדירה נוספה בהצלחה לרשימת המועדפים שלך")}} /> : null}
                    </div>
                </div>
            </div>
        </div>
    );

    const gridItem = (product) => (
        <div className="col-12 sm:col-6 lg:col-12 xl:col-4 p-2" key={product._id}>
            <div className="p-4 border-1 surface-border surface-card border-round">
                <div className="flex flex-wrap align-items-center justify-content-between gap-2">
                    <div className="flex align-items-center gap-2">
                        <i className="fa-solid fa-location-dot" />
                        <span className="font-semibold">{product.region}</span>
                    </div>
                    <Tag value={product.inventoryStatus} severity={getSeverity(product)} />
                </div>
                <div className="flex flex-column align-items-center gap-3 py-5">
                    <img className="w-9 shadow-2 border-round" src={`/${product.imgurl}`} alt={product.name} onClick={()=>{navigate(`/singel/${product._id}`),console.log("Navigating to:", product._id);
                    }} />
                   
                    <Rating value={product.rating} readOnly cancel={false} />
                </div>
                <div className="flex align-items-center justify-content-center">
                    <span className='text-2xl font-semibold'> <i className='fas fa-bed'></i>   {product.beds}</span>


                </div>
                <div className="flex align-items-center justify-content-between">
                    <span className="text-2xl font-semibold">₪{product.cost}</span>

                    {dtoken ? <Button icon="pi pi-heart" className="p-button-rounded" id="ttt" disabled={product.inventoryStatus === 'OUTOFSTOCK'} onClick={() => {addfavorite(product)}} /> : null}
                </div>
            </div>
        </div>
    );

    const itemTemplate = (product, layout, index) => {
        if (!product) return;
        return layout === 'list' ? listItem(product, index) : gridItem(product);
    };

    const listTemplate = (products, layout) => (
        <div className="grid grid-nogutter">
            {products.map((product, index) => itemTemplate(product, layout, index))}
        </div>
    );

    const header = () => (
        <div className="flex justify-content-end">
            <DataViewLayoutOptions layout={layout} onChange={(e) => setLayout(e.value)} />
        </div>
    );

    return (
        <div className="card">
            <Menubar start={start} end={end} />

            <DataView value={products} listTemplate={listTemplate} layout={layout} header={header()} />
        </div>
    );
}
