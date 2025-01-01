"use client";

import React, { useEffect, useState } from 'react';
import Filter from '@/features/calendar/components/filter';
import Calendar from '@/features/calendar/components/calendar';
import CreateHoliday from '@/features/calendar/components/createHoliday';
import DeleteHoliday from '@/features/calendar/components/deleteHoliday';
import { getHolidaysAction } from '@/features/calendar/server/actions/calendarActions';

const CalendarPage = () => {
    const [currentHolidays, setCurrentHolidays] = useState<{ date: string; occasion: string }[]>([]);

    useEffect(() => {
        const fetchHolidays = async () => {
            const result = await getHolidaysAction();
            if (result.success && result.data) {
                // Transform the data to match the expected type
                const formattedHolidays = result.data.map(holiday => ({
                    date: holiday.date,
                    occasion: holiday.occasion
                }));
                setCurrentHolidays(formattedHolidays);
            }
        };

        fetchHolidays();
    }, []);

    return (
        <div className="space-y-8">
            <Filter />
            <Calendar holidays={currentHolidays} />
            <CreateHoliday setHolidays={setCurrentHolidays} />
            <DeleteHoliday setHolidays={setCurrentHolidays} />
        </div>
    );
};

export default CalendarPage;