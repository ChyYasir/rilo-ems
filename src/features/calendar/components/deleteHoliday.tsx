"use client"

import React, { useState, useEffect } from 'react';
import { deleteHolidayAction } from '@/features/calendar/server/actions/calendarActions';
import { getHolidaysAction } from '@/features/calendar/server/db/getHolidays';
import styles from '../styles/deleteHoliday.module.css';

const DeleteHoliday = ({ setHolidays }: { setHolidays: any }) => {
    const [date, setDate] = useState('');
    const [message, setMessage] = useState({ type: '', content: '' });

    useEffect(() => {
        if (message.content) {
            const timer = setTimeout(() => {
                setMessage({ type: '', content: '' });
            }, 3000); // Message will disappear after 3 seconds

            return () => clearTimeout(timer);
        }
    }, [message.content]);

    const handleDelete = async () => {
        if (!date) {
            setMessage({ type: 'error', content: 'Date is required' });
            return;
        }

        const result = await deleteHolidayAction({ date });
        if (result.success) {
            const holidays = await getHolidaysAction();
            if (holidays.success) {
                setHolidays(holidays.data);
                setMessage({ type: 'success', content: result.message || 'Holiday deleted successfully' });
                setDate('');
            }
        } else {
            const errorMessage = result.error || result.message || 'Failed to delete holiday';
            setMessage({ type: 'error', content: errorMessage });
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
            <button 
                onClick={handleDelete}
                className={styles.button}
            >
                Delete Holiday
            </button>
            {message.content && (
                <div className={message.type === 'error' ? styles.messageError : styles.messageSuccess}>
                    {message.content}
                </div>
            )}
        </div>
    );
};

export default DeleteHoliday;

