import { useEffect, useRef, useState } from 'react';

function withLogger(WrappedComponent, customName) {
  const displayName =
    customName || WrappedComponent.displayName || WrappedComponent.name || 'Component';

  function WithLogger(props) {
    const mountedRef = useRef(false);
    const rendersRef = useRef(0);
    const prevPropsRef = useRef(null);
    const [status, setStatus] = useState('Mounted');
    const [timestamp, setTimestamp] = useState(() => new Date().toLocaleTimeString());

    rendersRef.current += 1;
    const { onLog, ...forwardedProps } = props;

    useEffect(() => {
      const now = new Date().toLocaleTimeString();
      console.log(`[withLogger:${displayName}] MOUNTED at ${now}`, forwardedProps);
      if (onLog) {
        onLog({ time: now, component: displayName, event: 'MOUNT', detail: JSON.stringify(forwardedProps) });
      }
      mountedRef.current = true;
      prevPropsRef.current = forwardedProps;
      setStatus('Mounted');
      setTimestamp(now);

      return () => {
        const unmountAt = new Date().toLocaleTimeString();
        console.log(`[withLogger:${displayName}] UNMOUNTED at ${unmountAt}`);
        if (onLog) {
          onLog({ time: unmountAt, component: displayName, event: 'UNMOUNT', detail: 'Removed from view' });
        }
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
      if (!mountedRef.current) return;
      const prevJson = JSON.stringify(prevPropsRef.current);
      const nextJson = JSON.stringify(forwardedProps);
      if (prevJson === nextJson) return;

      const now = new Date().toLocaleTimeString();
      console.log(`[withLogger:${displayName}] UPDATED at ${now}`, {
        previousProps: prevPropsRef.current,
        nextProps: forwardedProps,
      });
      if (onLog) {
        onLog({ time: now, component: displayName, event: 'UPDATE', detail: nextJson });
      }
      prevPropsRef.current = forwardedProps;
      setStatus('Updated');
      setTimestamp(now);
    });

    return (
      <div className="hoc-box">
        <div className="logger-bar">
          <span className="dot" />
          <strong>withLogger({displayName})</strong>
          <span className="logger-right">
            {status} at {timestamp} · Renders: {rendersRef.current}
          </span>
        </div>
        <WrappedComponent {...forwardedProps} />
      </div>
    );
  }

  WithLogger.displayName = `withLogger(${displayName})`;
  return WithLogger;
}

export default withLogger;
