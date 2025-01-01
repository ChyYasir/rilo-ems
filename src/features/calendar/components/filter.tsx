



import React, { useState } from 'react';

const Filter = () => {
    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth() + 1;

    const [year, setYear] = useState(currentYear);
    const [month, setMonth] = useState(currentMonth);

    return (
        <div>
            <label>
                Year:
                <input
                    type="number"
                    value={year}
                    onChange={(e) => setYear(parseInt(e.target.value))}
                />
            </label>
            <label>
                Month:
                <input
                    type="number"
                    value={month}
                    onChange={(e) => setMonth(parseInt(e.target.value))}
                />
            </label>
        </div>
    );
};

export default Filter;
