"use client"

import React, { useState } from 'react';
import { createHolidayAction, getHolidaysAction } from '../server/actions/calendarActions';
import { useToast } from "@/hooks/use-toast";

const CreateHoliday = ({ setHolidays }: { setHolidays: any }) => {
    const [date, setDate] = useState('');
    const [occasion, setOccasion] = useState('');
    const { toast } = useToast();

    const handleCreate = async () => {
        if (!date || !occasion) {
            toast({
                variant: "destructive",
                title: "Error",
                description: "All fields are required"
            });
            return;
        }

        const result = await createHolidayAction({ date, occasion });
        if (result.success) {
            const holidays = await getHolidaysAction();
            if (holidays.success) {
                setHolidays(holidays.data);
                toast({
                    title: "Success",
                    description: "Holiday created successfully"
                });
                setDate('');
                setOccasion('');
            }
        } else {
            toast({
                variant: "destructive",
                title: "Error",
                description: result.error || "Failed to create holiday"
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
            <input
                type="text"
                placeholder="Occasion"
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                className="border p-2 rounded ml-2"
            />
            <button 
                onClick={handleCreate}
                className="bg-primary text-white px-4 py-2 rounded ml-2"
            >
                Create
            </button>
        </div>
    );
};

export default CreateHoliday;