import AllCount from '@/components/Dashboard/AllCount';
import Chart from '@/components/Dashboard/Chart';
import Header from '@/components/Dashboard/Header';
import OverView from '@/components/Dashboard/OverView';
import StoreHeader from '@/components/Dashboard/StoreHeader';
import Wallet from '@/components/Dashboard/Wallet';
import React from 'react';

const page = () => {
    return (
        <div className="min-h-screen bg-transparent px-4 py-5 md:px-6 md:py-6">
            <div className="mx-auto flex max-w-[1600px] flex-col gap-5">
                <Header />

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