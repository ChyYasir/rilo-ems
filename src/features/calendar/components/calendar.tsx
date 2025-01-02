"use client"

import React, { useState } from 'react';
import styles from '../styles/calendar.module.css';

const Calendar = ({ holidays = [] }: { holidays?: { date: string; occasion: string }[] }) => {
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
    const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
    
    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    const firstDayOfMonth = new Date(selectedYear, selectedMonth, 1).getDay();
    const daysInMonth = new Date(selectedYear, selectedMonth + 1, 0).getDate();
    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    const renderCalendar = () => {
        const totalDays = [];

        weekDays.forEach(day => {
            totalDays.push(
                <div key={`header-${day}`} className={styles.weekDayHeader}>
                    {day}
                </div>
            );
        });

        for (let i = 0; i < firstDayOfMonth; i++) {
            totalDays.push(
                <div key={`empty-${i}`} className={styles.emptyCell} />
            );
        }

        for (let day = 1; day <= daysInMonth; day++) {
            const formattedDate = `${selectedYear}-${String(selectedMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const holiday = holidays?.find((h) => h.date === formattedDate);

            totalDays.push(
                <div
                    key={`day-${day}`}
                    className={`${styles.dayCell} ${holiday ? styles.dayCellHoliday : styles.dayCellNormal}`}
                >
                    <div className={`${styles.dayNumber} ${holiday ? styles.dayNumberHoliday : styles.dayNumberNormal}`}>
                        {day}
                    </div>
                    {holiday && (
                        <div className={styles.holidayText}>
                            {holiday.occasion}
                        </div>
                    )}
                </div>
            );
        }

        return totalDays;
    };

    const handlePrevMonth = () => {
        if (selectedMonth === 0) {
            setSelectedMonth(11);
            setSelectedYear(selectedYear - 1);
        } else {
            setSelectedMonth(selectedMonth - 1);
        }
    };

    const handleNextMonth = () => {
        if (selectedMonth === 11) {
            setSelectedMonth(0);
            setSelectedYear(selectedYear + 1);
        } else {
            setSelectedMonth(selectedMonth + 1);
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div className={styles.selectContainer}>
                    <select
                        className={styles.select}
                        value={selectedYear}
                        onChange={(e) => setSelectedYear(Number(e.target.value))}
                    >
                        {[selectedYear - 1, selectedYear, selectedYear + 1].map((year) => (
                            <option key={year} value={year}>{year}</option>
                        ))}
                    </select>
                    <select
                        className={styles.select}
                        value={selectedMonth}
                        onChange={(e) => setSelectedMonth(Number(e.target.value))}
                    >
                        {months.map((month, index) => (
                            <option key={month} value={index}>{month}</option>
                        ))}
                    </select>
                </div>
                <div className={styles.buttonContainer}>
                    <button onClick={handlePrevMonth} className={styles.navigationButton}>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                        </svg>
                    </button>
                    <button onClick={handleNextMonth} className={styles.navigationButton}>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                        </svg>
                    </button>
                </div>
            </div>
            <div className={styles.monthYearTitle}>
                {months[selectedMonth]} {selectedYear}
            </div>
            <div className={styles.calendarGrid}>
                {renderCalendar()}
            </div>
        </div>
    );
};

export default Calendar;

