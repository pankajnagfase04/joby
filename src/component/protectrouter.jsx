import Cookies from 'js-cookie';
import { Component, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';




const Protectedrouter =(props)=>{

    const {Component} =props;
    const token =Cookies.get("myToken");

    const navigate =useNavigate();

    useEffect(()=>{

        if(token === undefined){

            navigate("/login");
        }

    },[]);
 
    return <Component/>
}
export default Protectedrouter;