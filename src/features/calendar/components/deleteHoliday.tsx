"use client"

import React, { useState } from 'react';
import { deleteHolidayAction, getHolidaysAction } from '../server/actions/calendarActions';
import { useToast } from "@/hooks/use-toast";

const DeleteHoliday = ({ setHolidays }: { setHolidays: any }) => {
    const [date, setDate] = useState('');
    const { toast } = useToast();

    const handleDelete = async () => {
        if (!date) {
            toast({
                variant: "destructive",
                title: "Error",
                description: "Date is required"
            });
            return;
        }

        const result = await deleteHolidayAction({ date });
        if (result.success) {
            const holidays = await getHolidaysAction();
            if (holidays.success) {
                setHolidays(holidays.data);
                toast({
                    title: "Success",
                    description: result.message
                });
                setDate('');
            }
        } else {
            toast({
                variant: "destructive",
                title: "Error",
                description: result.error || result.message || "Failed to delete holiday"
            });
        }
    };

    return (
        <div className="space-y-4">
            <input 
                type="date" 
                value={date} 
                onChange={(e) => setDate(e.target.value)}
                className="border p-2 rounded"
            />
            <button 
                onClick={handleDelete}
                className="bg-destructive text-destructive-foreground px-4 py-2 rounded ml-2"
            >
                Delete
            </button>
        </div>
    );
};

export default DeleteHoliday;