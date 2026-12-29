import { useEffect, useState } from 'react';

function StudyTimer({ studentName, onLog }) {
  const [seconds, setSeconds] = useState(0);
  const [attendance, setAttendance] = useState(1);

  // 1. Mount & Cleanup effect (timer interval)
  useEffect(() => {
    const mountMsg = `useEffect([studentName, onLog]): mounted StudyTimer and started interval for ${studentName}.`;
    console.log(mountMsg);
    onLog('MOUNT', mountMsg);

    const intervalId = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(intervalId);
      const cleanupMsg = `Cleanup (): cleared interval and unmounted StudyTimer for ${studentName}.`;
      console.log(cleanupMsg);
      onLog('CLEANUP', cleanupMsg);
    };
  }, [studentName, onLog]);

  // 2. Update effect triggered when attendance changes
  useEffect(() => {
    const updateMsg = `useEffect([attendance]): ${studentName} attendance count is now ${attendance}.`;
    console.log(updateMsg);
    onLog('UPDATE', updateMsg);
  }, [attendance, studentName, onLog]);

  return (
    <div className="tracker-box">
      <h3>StudyTimer (Functional Component + useEffect)</h3>
      <p className="muted">
        Tracking: <strong>{studentName}</strong>
      </p>
      <div className="metric-grid">
        <div className="metric-item">
          <span>Active Study Time</span>
          <strong>{seconds}s</strong>
        </div>
        <div className="metric-item">
          <span>Sessions Attended</span>
          <strong>{attendance}</strong>
        </div>
      </div>
      <button
        type="button"
        className="btn btn-primary"
        onClick={() => setAttendance((prev) => prev + 1)}
      >
        Mark Present (+1)
      </button>
    </div>
  );
}

export default StudyTimer;
