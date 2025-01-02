"use client"

import { useState, useEffect } from 'react';
import { format, differenceInHours, differenceInMinutes } from "date-fns";
import styles from '../../styles/todaysAttendance.module.css';
import inputStyles from '../../styles/myAttendanceTable.module.css';
import { getMyAttendanceByDateAction } from '../../server/actions/myAttendanceActions';

interface AttendanceRecord {
  _id: string;
  inTime: string;
  outTime: string | null;
  checkIn: boolean;
  checkOut: boolean;
}

const calculateWorkHours = (inTime: string, outTime: string | null): string => {
  if (!outTime) return '-';
  
  const inDateTime = new Date(inTime);
  const outDateTime = new Date(outTime);
  
  const hours = differenceInHours(outDateTime, inDateTime);
  const minutes = differenceInMinutes(outDateTime, inDateTime) % 60;
  
  return `${hours}h ${minutes}m`;
};

const MyAttendanceTable = () => {
  const [date, setDate] = useState<string>(format(new Date(), 'yyyy-MM-dd'));
  const [attendances, setAttendances] = useState<AttendanceRecord[]>([]);

  useEffect(() => {
    if (date) {
      handleDateSelect(new Date(date));
    }
  }, [date]);

  const handleDateSelect = async (selectedDate: Date) => {
    const result = await getMyAttendanceByDateAction(selectedDate);
    if (result.success && result.data) {
      setAttendances(result.data as AttendanceRecord[]);
    }
  };

  return (
    <div className="space-y-6">
      <div className={inputStyles.dateInputContainer}>
        <input 
          type="date" 
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className={inputStyles.dateInput}
        />
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.attendanceTable}>
          <thead>
            <tr>
              <th className={styles.tableHeader}>Date</th>
              <th className={styles.tableHeader}>Check In Time</th>
              <th className={styles.tableHeader}>Check Out Time</th>
              <th className={styles.tableHeader}>Work Hours</th>
              <th className={styles.tableHeader}>Status</th>
            </tr>
          </thead>
          <tbody>
            {attendances.map((attendance) => (
              <tr key={attendance._id} className={styles.tableRow}>
                <td className={styles.tableCell}>
                  {format(new Date(attendance.inTime), 'PP')}
                </td>
                <td className={styles.tableCell}>
                  {format(new Date(attendance.inTime), 'p')}
                </td>
                <td className={styles.tableCell}>
                  {attendance.outTime 
                    ? format(new Date(attendance.outTime), 'p')
                    : '-'}
                </td>
                <td className={styles.tableCell}>
                  {calculateWorkHours(attendance.inTime, attendance.outTime)}
                </td>
                <td className={styles.tableCell}>
                  <span className={`${styles.approvedStatus} ${
                    attendance.checkIn && attendance.checkOut 
                      ? 'text-green-600' 
                      : 'text-yellow-600'
                  }`}>
                    {attendance.checkIn && attendance.checkOut 
                      ? 'Completed' 
                      : 'Pending'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyAttendanceTable; 