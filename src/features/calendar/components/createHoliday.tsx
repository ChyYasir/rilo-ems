"use client"

import React, { useState, useEffect } from 'react';
import { createHolidayAction } from '@/features/calendar/server/actions/calendarActions';
import { getHolidaysAction } from '@/features/calendar/server/db/getHolidays';
import styles from '../styles/createHoliday.module.css';

const CreateHoliday = ({ setHolidays }: { setHolidays: any }) => {
    const [date, setDate] = useState('');
    const [occasion, setOccasion] = useState('');
    const [message, setMessage] = useState({ type: '', content: '' });

    useEffect(() => {
        if (message.content) {
            const timer = setTimeout(() => {
                setMessage({ type: '', content: '' });
            }, 3000); // Message will disappear after 3 seconds

            return () => clearTimeout(timer);
        }
    }, [message.content]);

    const handleCreate = async () => {
        if (!date || !occasion) {
            setMessage({ type: 'error', content: 'All fields are required' });
            return;
        }

        const result = await createHolidayAction({ date, occasion });
        if (result.success) {
            const holidays = await getHolidaysAction();
            if (holidays.success) {
                setHolidays(holidays.data);
                setMessage({ type: 'success', content: 'Holiday created successfully' });
                setDate('');
                setOccasion('');
            }
        } else {
            setMessage({ type: 'error', content: result.error || 'Failed to create holiday' });
        }
    };

    return (
        <div className={styles.container}>
            <input 
                type="date" 
                value={date} 
                onChange={(e) => setDate(e.target.value)}
                className={styles.input}
            />
            <input
                type="text"
                placeholder="Occasion"
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                className={styles.input}
            />
            <button 
                onClick={handleCreate}
                className={styles.button}
            >
                Create Holiday
            </button>
            {message.content && (
                <div className={message.type === 'error' ? styles.messageError : styles.messageSuccess}>
                    {message.content}
                </div>
            )}
        </div>
    );
};

export default CreateHoliday;