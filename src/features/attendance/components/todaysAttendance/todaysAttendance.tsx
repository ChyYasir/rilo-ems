"use client"

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { getTodayAttendanceAction, updateAttendanceStatusAction } from '../../server/actions/todayAttendanceActions';
import styles from '../../styles/todaysAttendance.module.css';

interface AttendanceRecord {
  _id: string;
  userId: string;
  inTime: string;
  outTime: string | null;
  checkIn: boolean;
  checkOut: boolean;
  __v: number;
  employeeName: string;
}

export default function TodaysAttendance() {
  const [attendances, setAttendances] = useState<AttendanceRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchAttendances();
  }, []);

  const fetchAttendances = async () => {
    const result = await getTodayAttendanceAction();
    if (result.success && result.data) {
      setAttendances(result.data as unknown as AttendanceRecord[]);
    }
    setIsLoading(false);
  };

  const handleStatusUpdate = async (id: string, type: 'checkIn' | 'checkOut') => {
    const attendance = attendances.find(a => a._id === id);
    
    if (type === 'checkOut' && !attendance?.outTime) {
      toast({
        title: "Error",
        description: "Cannot approve check-out before employee submits check-out time",
        variant: "destructive",
      });
      return;
    }

    const result = await updateAttendanceStatusAction(id, type);
    if (result.success) {
      toast({
        title: "Success",
        description: `${type === 'checkIn' ? 'Check-in' : 'Check-out'} request approved`,
      });
      fetchAttendances();
    } else {
      toast({
        title: "Error",
        description: result.error,
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className={styles.tableContainer}>
      <table className={styles.attendanceTable}>
        <thead>
          <tr>
            <th className={styles.tableHeader}>Employee Name</th>
            <th className={styles.tableHeader}>Check In Time</th>
            <th className={styles.tableHeader}>Check Out Time</th>
            <th className={styles.tableHeader}>Check In Status</th>
            <th className={styles.tableHeader}>Check Out Status</th>
          </tr>
        </thead>
        <tbody>
          {attendances.map((attendance) => (
            <tr key={attendance._id} className={styles.tableRow}>
              <td className={styles.tableCell}>
                {attendance.employeeName}
              </td>
              <td className={styles.tableCell}>
                {new Date(attendance.inTime).toLocaleTimeString()}
              </td>
              <td className={styles.tableCell}>
                {attendance.outTime 
                  ? new Date(attendance.outTime).toLocaleTimeString() 
                  : '-'}
              </td>
              <td className={styles.tableCell}>
                {attendance.checkIn ? (
                  <span className={styles.approvedStatus}>Approved</span>
                ) : (
                  <Button 
                    onClick={() => handleStatusUpdate(attendance._id, 'checkIn')}
                    size="sm"
                    variant="outline"
                  >
                    Approve
                  </Button>
                )}
              </td>
              <td className={styles.tableCell}>
                {attendance.checkOut ? (
                  <span className={styles.approvedStatus}>Approved</span>
                ) : (
                  <Button 
                    onClick={() => handleStatusUpdate(attendance._id, 'checkOut')}
                    size="sm"
                    variant="outline"
                    disabled={!attendance.checkIn || !attendance.outTime}
                  >
                    Approve
                  </Button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
} 