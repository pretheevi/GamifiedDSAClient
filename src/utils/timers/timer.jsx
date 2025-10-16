import './timer.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlay, faPause, faStop } from '@fortawesome/free-solid-svg-icons';
import { useState, useEffect, useRef, useCallback } from 'react';
import ResponseHandler from '../responseHandler';
import API from '../../api/axios';

function Timer({isRunning, setIsRunning, currentProblemSolve, setCurrentProblemSolve, getAllProblems}) {
  const [seconds, setSeconds] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const intervalRef = useRef(null);

  // Load initial timer value on component mount
  useEffect(() => {
    const storedSeconds = localStorage.getItem("timer");
    const initialSeconds = storedSeconds ? parseInt(storedSeconds, 10) : 0;
    if (initialSeconds > 0) {
      setSeconds(initialSeconds);
    }
  }, []);

  // Update localStorage whenever seconds changes (only when running)
  useEffect(() => {
    if (isRunning && seconds > 0) {
      localStorage.setItem("timer", seconds.toString());
    }
  }, [seconds, isRunning]);

  // Memoized timer functions
  const startTimer = useCallback(() => {
    if (intervalRef.current) return; // Prevent multiple intervals
    
    intervalRef.current = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);
  }, []);

  const pauseTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  // Initialize currentProblemSolve from localStorage on mount
  useEffect(() => {
    const savedProblem = localStorage.getItem('currentProblemSolve');
    if (savedProblem) {
      try {
        const parsed = JSON.parse(savedProblem);
        setCurrentProblemSolve(parsed);
        // If there was a problem being solved, restart timer
        if (parsed.problem_id) {
          setIsRunning(true);
          console.log(isRunning, 'isRunning started...')
        }
      } catch (error) {
        console.error('Error parsing saved problem:', error);
        localStorage.removeItem('currentProblemSolve');
      }
    }
  }, []); // Run only once on mount

  // Handle timer start/stop based on isRunning state
  useEffect(() => {
    if (isRunning) {
      startTimer();
    } else {
      pauseTimer();
    }
  }, [isRunning, startTimer, pauseTimer]);

  const updateTimerAndStatus = async (problem_id, timer_spent, status = "In Progress") => {
    try {
      const token = localStorage.getItem('token');
      
      // Get problem_id from parameter, state, or localStorage
      const finalProblemId = problem_id || 
                            currentProblemSolve.problem_id || 
                            JSON.parse(localStorage.getItem('currentProblemSolve') || '{}').problem_id;
      
      if (!finalProblemId) {
        console.error('No problem_id available');
        return false;
      }

      const response = await API.post("/api/home/updateStatusTime", {
        problem_id: finalProblemId,
        status: status,
        time_spent: timer_spent
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      ResponseHandler.success(response);
      return true;
    } catch(err) {
      console.error('API Error:', err);
      ResponseHandler.serverError(err);
      return false;
    }
  };

  const stopTimer = async () => {
    setIsLoading(true);
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setIsRunning(false);

    if (!currentProblemSolve.problem_id || !currentProblemSolve.problem_url) {
      localStorage.setItem("timer", "0");
      setSeconds(0);
      setIsLoading(false);
      return;
    } 
    
    try {
      const { problem_id } = currentProblemSolve;
      const currentSeconds = parseInt(localStorage.getItem("timer")) || seconds;

      const success = await updateTimerAndStatus(problem_id, currentSeconds, "In Progress");
      
      if (success) {
        localStorage.setItem("timer", "0");
        setCurrentProblemSolve({problem_id: null, problem_url: ""});
        setSeconds(0);
        getAllProblems();
      } else {
        // If API fails, restart the timer to prevent data loss
        setIsRunning(true);
        ResponseHandler.error("Failed to save progress. Timer resumed.");
      }
    } catch(err) {
      console.error('Stop timer error:', err);
      setIsRunning(true);
      ResponseHandler.error("Failed to save progress. Timer resumed.");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePlayPause = () => {
    if (!isLoading) {
      setIsRunning(!isRunning);
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const formatTime = (totalSeconds) => {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    return `${h.toString().padStart(2, '0')}:${m
      .toString()
      .padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="timer-card">
      <div className="timer-display">
        <span className="time-text">{formatTime(seconds)}</span>
        {isRunning && <div className="pulse-dot"></div>}
      </div>
      <div className="timer-controls">
        <button 
          className={`mini-btn ${isRunning ? 'pause' : 'play'}`} 
          onClick={handlePlayPause}
          disabled={isLoading}
        >
          <FontAwesomeIcon icon={isRunning ? faPause : faPlay} />
        </button>
        <button 
          className="mini-btn stop" 
          onClick={stopTimer}
          disabled={isLoading || seconds === 0}
        >
          {isLoading ? <div className="mini-spinner"></div> : <FontAwesomeIcon icon={faStop} />}
        </button>
      </div>
    </div>
  );

}

export default Timer;
