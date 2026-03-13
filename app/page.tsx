import AllCount from '@/components/Dashboard/AllCount';
import Chart from '@/components/Dashboard/Chart';
import Header from '@/components/Dashboard/Header';
import OverView from '@/components/Dashboard/OverView';
import StoreHeader from '@/components/Dashboard/StoreHeader';
import Wallet from '@/components/Dashboard/Wallet';
import { FileText } from 'lucide-react';
import React from 'react';

const page = () => {
    return (
        <div>
           <Header/>

            <StoreHeader
        storeName="Store Name"
        totalProducts={456}
        activeProducts={230}
        merchantId="RT543GHZX"
        reviews={236}
        since="7/24/2024"
        location="Queens, NYC"
        status="Active"
        plan="Standard"
      />
            
            <AllCount/>
            <Chart/>
            <OverView/>
            <Wallet/>
        </div>
    );
};

export default page;

// new copu korsilm oita akon aitai ok ase *