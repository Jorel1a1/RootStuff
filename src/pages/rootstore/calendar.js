import Link from "next/link";
import Layout from "../../components/Layout";
import Footer from "../../components/Footer";
import { useState } from 'react';
import DatePicker from "react-datepicker";

export default function calendar() {
    const [startDate, setStartDate] = useState(new Date());
    const [endDate, setEndDate] = useState(null);
    const onChange = (dates) => {
    const [start, end] = dates;
    setStartDate(start);
    setEndDate(end);
  };

    return (
        
                <DatePicker
                selected={startDate}
                onChange={onChange}
                startDate={startDate}
                endDate={endDate}
                selectsRange
                inline
                />
          
        
    );
}
