import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Collapse } from 'bootstrap';
import { useState } from 'react';
import { useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const ViewOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
        const response = await axios.get('/api/Orders/getOrders');
        setOrders(response.data);
    };

    fetchOrders();
  }, []);

  return (
    <div className="container" style={{ marginTop: '80px' }}>
        <div className="d-flex align-items-center justify-content-center" >
            <table className='table text-center shadow-lg' style={{'borderCollapse': 'separate', 'borderSpacing': '0px 15px', 'maxWidth': '80px'}}>
                <thead>
                    <tr style={{backgroundColor: 'rgb(33, 37, 41)', color: 'white', borderRadius: '15px'}}>
                        <th>Name/Email</th>
                        <th>Base Flavor</th>
                        <th>Toppings</th>
                        <th>Special Requests</th>
                        <th>Quantity</th>
                        <th>Delivery Date</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                        {orders.map((order) => (
                            <tr key={order.id} style={{backgroundColor: 'rgb(248, 249, 250)', borderRadius: '15px'}}>
                                    <td style={{ paddingTop: '15px', paddingBottom: '15px' }}><Link to={`/viewSingleOrder/${order.id}`}>{order.name} - {order.email}</Link> </td>
                                <td>{order.baseFlavor}</td>
                                <td>{order.toppings}</td>
                                <td>{order.specialRequests}</td>
                                <td>{order.quantity}</td>
                                <td>{new Date(order.deliveryDate).toLocaleDateString()}</td>
                                <td>${order.total.toFixed(2)}</td> 
                    </tr>
                        ))}

                </tbody>
            </table>
        </div>
    </div>
    );
  };

export default ViewOrders;