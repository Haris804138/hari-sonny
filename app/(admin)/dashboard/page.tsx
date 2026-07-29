import AllCount from '@/components/Dashboard/AllCount';
import Chart from '@/components/Dashboard/Chart';
import Header from '@/components/Dashboard/Header';
import OverView from '@/components/Dashboard/OverView';
import StoreHeader from '@/components/Dashboard/StoreHeader';
import Wallet from '@/components/Dashboard/Wallet';
import React from 'react';

const page = () => {
    return (
        // Clean light admin shell — scoped to the dashboard only
        <div className="-mx-3 -my-6 min-h-screen bg-slate-50 px-6 py-6 text-slate-800">
            <Header />

            <div className="px-6">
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

                <AllCount />
                <Chart />
                <OverView />
                <Wallet />
            </div>
        </div>
    );
};

export default page;
