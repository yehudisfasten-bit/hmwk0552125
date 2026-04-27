import React, {useState} from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const CheesecakeBases = [
    "Classic",
    "Chocolate",
    "Red Velvet",
    "Brownie"
];

const Toppings = [
    "Chocolate Chips",
    "Caramel Drizzle",
    "Whipped Cream",
    "Pecans",
    "Almonds",
    "Toasted Coconut",
    "Graham Cracker Crumble",
    "Cookie Dough",
    "Mint Chocolate Chips",
    "Caramelized Bananas",
    "Rainbow Sprinkles",
    "Powdered Sugar",
    "White Chocolate Shavings",
    "Peanut Butter Drizzle",
    "Dark Chocolate Drizzle"
];
const Order = () => {  

    const [order, setOrder] = useState({
        name: '',
        email: '',
        baseFlavor: '0',
        toppings: [],
        specialRequests: '',
        quantity: 1,
        deliveryDate: '',
        total: 0,
    });
    const [currentlySubmitting, setCurrentlySubmitting] = useState(false);

const navigate = useNavigate(); 

const isFormValid = () => {
    const {name, email, baseFlavor, quantity, deliveryDate} = order;
    return name !== '' && email !== '' && baseFlavor !== '0' && quantity > 0 && deliveryDate !== '';
}

const onTextChange = (e) =>
{
    setOrder({
        ...order,
        [e.target.name]: e.target.value
    });
}

    useEffect(() => {
        const basePrice = order.baseFlavor !== '0' ? 49.99 : 0;
        const toppingsPrice = order.toppings.length * 3.95;
        const newTotal = order.baseFlavor !== '0' ? (basePrice + toppingsPrice) * order.quantity : 0;

        setOrder(prev => ({ ...prev, total: newTotal }));
    }, [order.baseFlavor, order.toppings, order.quantity]);

    const onSubmitClick =  async () => {
        setCurrentlySubmitting(true);
        const finalizedToppings = order.toppings.join(', ');
        const finalizedDate = new Date(order.deliveryDate).toISOString();
        const finalOrder = {
            ...order,
            toppings: finalizedToppings,
            deliveryDate: finalizedDate
        };
        console.log(finalOrder);
        await axios.post('/api/Orders/addCake', finalOrder);
        setCurrentlySubmitting(false);
        navigate('/orderSubmitted');
    }

    const handleToppingChange = (topping) => {
        setOrder((prevOrder) => {
            if (prevOrder.toppings.includes(topping)) {
                return {
                    ...prevOrder,
                    toppings: prevOrder.toppings.filter((item) => item !== topping)
                };
            }
            else {
                return {
                    ...prevOrder,
                    toppings: [...prevOrder.toppings, topping]
                };
            }
        });
    };

return(
        <div className="container" style={{ marginTop: '80px'}}>
            <h1 className="text-center my-4">Cheesecake Factory Order Form</h1>
            <div className="row">
                <div className="col-md-6">
                    <div className="mb-3">
                        <label className="form-label">Name</label>
                        <input type="text" name="name" onChange={onTextChange} className="form-control" value={order.name}/>
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Email</label>
                    <input type="email" name="email" onChange={onTextChange} className="form-control" value={order.email}/>
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Cheesecake Base Flavor ($49.99)</label>
                    <select className="form-select" onChange={onTextChange} name="baseFlavor" value={order.baseFlavor}>
                                    <option value='0'>Choose...</option>
                        {CheesecakeBases.map((base) => (<option key={base}>{base}</option>))}
                                    </select>
                                    </div>
                                    <div className="mb-3">
                    <label className="form-label">Toppings (each topping adds an additional $3.95)</label>
                    {Toppings.map((topping) => (<div key={topping} className="form-check">
                        <input className="form-check-input" type="checkbox" checked={order.toppings.includes(topping)}
                            onChange={() => handleToppingChange(topping)} />
                        <label className="form-check-label">{topping}</label></div>))}
                         </div>
                                                    <div className="mb-3">
                                                        <label className="form-label">Special Requests</label>
                                                    <textarea className="form-control" rows="3" onChange={onTextChange} name="specialRequests" value={order.specialRequests}></textarea>
                                                    </div>
                                                    <div className="mb-3">
                                                        <label className="form-label">Quantity</label>
                    <input type="number" className="form-control" min="1" value={order.quantity} name="quantity" onChange={onTextChange} />
                    </div>
                                                    <div className="mb-3">
                                                        <label className="form-label">Delivery Date</label>
                    <input type="date" className="form-control" value={order.deliveryDate} onChange={onTextChange} name="deliveryDate" />
                    </div>
                <button type="submit" onClick={onSubmitClick} disabled={!isFormValid() || currentlySubmitting} className="btn btn-primary">
                    {currentlySubmitting ? 'Submitting...' : 'Submit Order'}
                </button>
            </div>
            <div className="col-md-6 position-sticky" style={{top: '2rem'}}>
                <h2 className="mb-4">Live Preview</h2>
                <div className="card" style={{width: '18rem'}}>
                    <img src="https://react-cheesecake-ordering.lit-projects.com/cheesecake.jpg" className="card-img-top" alt="Cheesecake"/>
                                                            <div className="card-body">
                                                                <h5 className="card-title">Your Custom Cheesecake</h5>
                                                                <p className="card-text">Base: {order.baseFlavor}</p>
                                                                <p className="card-text">Toppings: {order.toppings.join(', ')}</p>
                                                                <p className="card-text">Special Requests: {order.specialRequests}</p>
                                                                <p className="card-text">Quantity: {order.quantity}</p>
                                                                <p className="card-text">Delivery Date: {order.deliveryDate}</p>
                                                                <p className="card-text fw-bold">Total: ${order.total.toFixed(2)}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

    );
};
export default Order;