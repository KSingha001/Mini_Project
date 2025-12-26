import React, { useContext, useState } from 'react';
import './PlaceOrder.css';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';

const PlaceOrder = () => {
  const { getTotalCartAmount,token,food_list,cartItems,url } = useContext(StoreContext);

  const [data,setData]=useState({
    firstName:"",
    lastName:"",
    email:"",
    street:"",
    city:"",
    state:"",
    zipcode:"",
    country:"",
    phone:""
  })

  const onChangeHandler=(event)=>{
    const name=event.target.name;
    const value=event.target.value;
    setData(data=>({...data,[name]:value}))
  }

 
  const [pickupTime, setPickupTime] = useState("");
  const [error, setError] = useState("");

  const validatePickupTime = () => {
    const now = new Date();
    const selectedTime = new Date(pickupTime);

    if (selectedTime - now < 3600000) { // 1 hour in milliseconds
      setError("Pickup time must be at least 1 hour from now.");
      return false;
    }
    setError("");
    return true;
  };

  const placeOrder = async(event) => {
    event.preventDefault();
    let orderItems=[];
    food_list.map((item)=>{
      if (cartItems[item._id]>0){
        let itemInfo=item;
        itemInfo["quantity"]=cartItems[item._id];
        orderItems.push(itemInfo);
      }
    })
    let orderData={
      address:data,
      items:orderItems,
      amount:getTotalCartAmount()+2,
    }
    let response=await axios.post(url+"/api/order/place",orderData,{headers:{token}})
    if(response.data.success){
      const {session_url}=response.data;
      window.location.replace(session_url);
    }
    else{
      alert("Error");
    }
    
    //if (!validatePickupTime()) return;
    // API call to place order with pickupTime
    //console.log("Order placed for pickup at:", pickupTime);
  };

  return (
    <form className="place-order" onSubmit={placeOrder}>
      <div className="place-order-left">
        <p className="title">Customer Information</p>
        <div className="multi-fields">
          <input name='firstName' onChange={onChangeHandler} value={data.firstName} type="text" placeholder="First Name" required />
          <input name='lastName' onChange={onChangeHandler} value={data.lastName} type="text" placeholder="Last Name" required />
        </div>
        <input name='email' onChange={onChangeHandler} value={data.email} type="email" placeholder="Email" required />
        <input name='street' onChange={onChangeHandler} value={data.street} type="text" placeholder="Street" required />
        <div className="multi-fields">
          <input name='city' onChange={onChangeHandler} value={data.city} type="text" placeholder="City" required />
          <input name='state' onChange={onChangeHandler} value={data.state} type="text" placeholder="State" required />
        </div>
        <div className="multi-fields">
          <input name='zipcode' onChange={onChangeHandler} value={data.zipcode} type="text" placeholder="Zip code" required />
          <input name='country' onChange={onChangeHandler} value={data.country} type="text" placeholder="Country" required />
        </div>
        <input name='phone' onChange={onChangeHandler} value={data.phone} type="text" placeholder="Phone" required />
        <div className="pickup-scheduler">
          <label>Pickup Date and Time</label>
          <input
            type="datetime-local"
            value={pickupTime}
            onChange={(e) => setPickupTime(e.target.value)}
            required
          />
          {error && <p className="error">{error}</p>}
        </div>
      </div>

      <div className="place-order-right">
        <div className="cart-total">
          <h2>Cart Totals</h2>
          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>&#8377;{getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <p>Parcel Fee</p>
              <p>&#8377;{getTotalCartAmount() === 0 ? 0 : 2}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <b>Total</b>
              <b>&#8377;{getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 2}</b>
            </div>
          </div>
          <button type="submit">PROCEED TO PAYMENT</button>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;
