import React, { useState, useEffect } from 'react';
import { Button } from 'primereact/button';
import { DataView, DataViewLayoutOptions } from 'primereact/dataview';
import { Rating } from 'primereact/rating';
import { Tag } from 'primereact/tag';
import '@fortawesome/fontawesome-free/css/all.min.css';
import { Messages } from 'primereact/messages';
import { classNames } from 'primereact/utils';
import { InputText } from 'primereact/inputtext';
import { Menubar } from 'primereact/menubar';
import { Dropdown } from 'primereact/dropdown';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown } from '@fortawesome/free-solid-svg-icons';
import 'font-awesome/css/font-awesome.min.css';
import { useRef } from 'react';
import 'primereact/resources/themes/lara-light-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import 'primeflex/primeflex.css';
import { jwtDecode } from 'jwt-decode';
import axios from 'axios';
import { data } from 'react-router-dom';

export default function Favorites() {
    const msgs = useRef(null);
    const [products, setProducts] = useState([]);

    const [layout, setLayout] = useState('grid');



    const allProd = async () => {
        const token = jwtDecode(localStorage.getItem('token'))
        const res = await axios.get(`http://localhost:4321/api/user/${token.id}`);
        setProducts(res.data)
    };


    useEffect(() => {

        const token = localStorage.getItem('token');
        if (!token) {
            msgs.current.show([{
                severity: 'info',
                summary: 'Info',
                detail: 'No favorites found.',
                closable: true
            }]);

        }
        allProd();
    }, []);






    const deleteFavorite = async (product) => {

        const token = jwtDecode(localStorage.getItem('token'))
        const userId = token.id;
        console.log("User ID:", userId);
        console.log("Product ID:", product._id);

        try {
            const res = await axios.delete(`http://localhost:4321/api/user/${userId}`, { data: { apartid: product._id } });
            await allProd()
        } catch (error) {
            console.error("שגיאה בביצוע פעולה:", error);
        }
    };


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
                                <span className="font-semibold">{product.region}</span>
                            </span>
                            <Tag value={product.inventoryStatus} severity={getSeverity(product)} />
                        </div>
                    </div>
                    <div className="flex sm:flex-column align-items-center sm:align-items-end gap-3 sm:gap-2">
                        <span className="text-2xl font-semibold">nis{product.cost}</span>
                        <Button icon="pi pi-heart" className="p-button-rounded" disabled={product.inventoryStatus === 'OUTOFSTOCK'} />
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
                    <img className="w-9 shadow-2 border-round" src={`/${product.imgurl}`} alt={product.name} />
              
                    <Rating value={product.rating} readOnly cancel={false} />
                </div>
                <div className="flex align-items-center justify-content-center">
                    <span className='text-2xl font-semibold'> <i className='fas fa-bed'></i>   {product.beds}</span>


                </div>
                <div className="flex align-items-center justify-content-between">
                    <span className="text-2xl font-semibold">nis{product.cost}</span>

                    <Button icon="pi pi-trash" className="p-button-rounded" disabled={product.inventoryStatus === 'OUTOFSTOCK'} onClick={() => { deleteFavorite(product) }} />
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
           

            <DataView value={products} listTemplate={listTemplate} layout={layout} header={header()} />
            <Messages ref={msgs} />
        </div>

    );
}
