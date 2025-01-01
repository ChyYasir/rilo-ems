



import React from 'react';

const Calendar = ({ holidays }: { holidays: { date: string; occasion: string }[] }) => {
    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth();

    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    const renderDays = () => {
        return Array.from({ length: daysInMonth }, (_, index) => {
            const day = index + 1;
            const formattedDate = `${currentYear}-${currentMonth + 1}-${day}`;
            const holiday = holidays.find((h) => h.date === formattedDate);

            return (
                <div
                    key={day}
                    style={{
                        backgroundColor: holiday ? 'red' : 'white',
                        padding: '10px',
                        border: '1px solid black',
                    }}
                >
                    {day} {holiday ? `(${holiday.occasion})` : ''}
                </div>
            );
        });
    };

    return <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)' }}>{renderDays()}</div>;
};

export default Calendar;
