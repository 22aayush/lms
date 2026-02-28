import React from "react";
import { assets } from "../../assets/assets.js";

export default function SearchBar() {
    return (
        <div className="pt-16">
            <p className="text-base text-gray-500">Trusted by learners form</p>
            <div className="flex mt-5 items-center justify-center flex-wrap gap-6 md:gap-16 md:mt-10">
                <img src={assets.microsoft_logo} alt="Microsoft" className="w-20 md:w-28"/>
                <img src={assets.walmart_logo} alt="Walmart" className="w-20 md:w-28"/>
                <img src={assets.accenture_logo} alt="Accenture" className="w-20 md:w-28"/>
                <img src={assets.adobe_logo} alt="Adobe" className="w-20 md:w-28"/>
                <img src={assets.paypal_logo} alt="PayPal" className="w-20 md:w-28"/>
            </div>
        </div>
    )
}