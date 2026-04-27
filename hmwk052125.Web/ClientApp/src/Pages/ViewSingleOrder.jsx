import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Collapse } from 'bootstrap';
import { useState } from 'react';
import { useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

const ViewSingleOrder = () => {

    const { id } = useParams();

    const [order, setOrder] = useState();


    useEffect(() => {
        const getOrder = async () => {
            const { data } = await axios.get(`/api/Orders/getSingleOrder?id=${id}`);
            setOrder(data);
        }

        getOrder();
    }, []);

    if (!order) {
        return <h1>Loading....</h1>
    }
    return (
    <div className="container" style={{ marginTop: '80px' }}>
        <div
            className="d-flex align-items-center justify-content-center"
            style={{ height: '80vh' }}
        >
            <div
                className="card text-center shadow p-3 mb-5 bg-body rounded"
                style={{ width: '30rem', backgroundColor: 'rgb(248, 249, 250)' }}
            >
                <div className="card-body">
                    <h3 className="card-title fw-bold">{order.name}</h3>
                    <p className="card-text fs-5">{order.email}</p>
                    <p className="card-text fs-5">{order.baseFlavor}</p>
                    <p className="card-text fs-5">
                        {order.toppings}
                    
                    </p>
                    <p className="card-text fs-5">{order.specialRequests}</p>
                    <p className="card-text fs-5">{order.quantity}</p>
                    <p className="card-text fs-5">{new Date(order.deliveryDate).toLocaleDateString()}</p>
                    <p className="card-text fs-5">${order.total.toFixed(2)}</p>
                </div>
                <Link to={'/viewOrders'}>
                    <button className="btn btn-primary w-100">Back to Orders</button>
                </Link>
            </div>
        </div>
    </div>);
};

export default ViewSingleOrder;
