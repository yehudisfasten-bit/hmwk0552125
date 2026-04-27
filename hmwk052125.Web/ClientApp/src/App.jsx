import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './Pages/Home';
import Order from './Pages/Order';
import OrderSubmitted from './Pages/OrderSubmitted';
import ViewOrders from './Pages/ViewOrders';
import ViewSingleOrder from './Pages/ViewSingleOrder';

const App = () => {
    return (
        <Layout>
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/order' element={<Order />} />
                <Route path='/orderSubmitted' element={<OrderSubmitted />} />
                <Route path='/viewOrders' element={<ViewOrders />} />
                <Route path='/viewSingleOrder/:id' element={<ViewSingleOrder />} />
            </Routes>
        </Layout>
    );
}

export default App;