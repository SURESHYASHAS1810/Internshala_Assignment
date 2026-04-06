import { useEffect, useState } from 'react';
import axios from 'axios';

const Header = () => {
  const [currentDate, setCurrentDate] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDate();
  }, []);

  const fetchDate = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        'https://10000--main--fastapi--admin.dev.storewise.in/'
      );
      if (response.data && response.data.date) {
        setCurrentDate(new Date(response.data.date).toLocaleDateString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }));
      }
    } catch (error) {
      console.error('Error fetching date:', error);
      // Fallback to local date if API fails
      setCurrentDate(new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="header">
      <h1>📋 Task Manager</h1>
      <div className="date-display">
        {loading ? (
          <span className="date-loading">Loading date...</span>
        ) : (
          <span>{currentDate}</span>
        )}
      </div>
    </div>
  );
};

export default Header;
