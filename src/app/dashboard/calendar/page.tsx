"use client";

import React, { useEffect, useState } from 'react';
import { useSession } from "next-auth/react";
import Calendar from '@/features/calendar/components/calendar';
import CreateHoliday from '@/features/calendar/components/createHoliday';
import DeleteHoliday from '@/features/calendar/components/deleteHoliday';
import { getHolidaysAction } from '@/features/calendar/server/actions/calendarActions';

const CalendarPage = () => {
    const { data: session } = useSession();
    const [currentHolidays, setCurrentHolidays] = useState<{ date: string; occasion: string }[]>([]);
    const isHR = session?.user?.role === "hr";

    useEffect(() => {
        const fetchHolidays = async () => {
            const result = await getHolidaysAction();
            if (result.success && result.data) {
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
        <div className="max-w-7xl mx-auto p-4 bg-gray-100 min-h-screen">
            <h1 className="text-4xl font-bold text-center text-violet-900 py-8">Holiday Calendar</h1>
            <div className="space-y-8">
                <Calendar holidays={currentHolidays} />
                {isHR && (
                    <div className="grid md:grid-cols-2 gap-8 bg-white p-6 rounded-lg shadow-md">
                        <div>
                            <h2 className="text-2xl font-semibold mb-4 text-blue-900">Create Holiday</h2>
                            <CreateHoliday setHolidays={setCurrentHolidays} />
                        </div>
                        <div>
                            <h2 className="text-2xl font-semibold mb-4 text-blue-900">Delete Holiday</h2>
                            <DeleteHoliday setHolidays={setCurrentHolidays} />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CalendarPage;