import AllCount from '@/components/Dashboard/AllCount';
import Chart from '@/components/Dashboard/Chart';
import Header from '@/components/Dashboard/Header';
import OverView from '@/components/Dashboard/OverView';
import { FileText } from 'lucide-react';
import React from 'react';

const page = () => {
    return (
        <div>
           <Header/>

           <div className='my-[24px] flex justify-end items-end j'> 
            <button className="flex items-center justify-center gap-2 h-12 px-5 bg-[#3C87E9] rounded-lg hover:bg-[#3578d1] transition">
             <FileText size={20} className="text-[#FEFBF6]" />
              <span className="text-[#FEFBF6] text-[20px] font-bold leading-[140%]">
               Generate Report
              </span>
            </button>
           </div>

            
            <AllCount/>
            <Chart/>
            <OverView/>
        </div>
    );
};

export default page;