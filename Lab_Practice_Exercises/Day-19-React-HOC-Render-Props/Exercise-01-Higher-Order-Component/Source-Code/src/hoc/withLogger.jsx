import { useEffect, useRef, useState } from 'react';

function withLogger(WrappedComponent, customName) {
  const displayName =
    customName || WrappedComponent.displayName || WrappedComponent.name || 'Component';

  function WithLoggerComponent(props) {
    const isMountedRef = useRef(false);
    const renderCountRef = useRef(0);
    const prevPropsRef = useRef(null);
    const [lastEvent, setLastEvent] = useState('Mounted');
    const [lastTimestamp, setLastTimestamp] = useState(() =>
      new Date().toLocaleTimeString()
    );

    renderCountRef.current += 1;
    const { onLog, ...displayProps } = props;

    useEffect(() => {
      const timestamp = new Date().toLocaleTimeString();
      const message = `[withLogger:${displayName}] MOUNTED at ${timestamp}`;
      console.log(message, { props: displayProps });
      if (onLog) {
        onLog({ time: timestamp, component: displayName, event: 'MOUNT', detail: JSON.stringify(displayProps) });
      }
      isMountedRef.current = true;
      prevPropsRef.current = displayProps;
      setLastEvent('Mounted');
      setLastTimestamp(timestamp);

      return () => {
        const unmountTime = new Date().toLocaleTimeString();
        const unmountMessage = `[withLogger:${displayName}] UNMOUNTED at ${unmountTime}`;
        console.log(unmountMessage);
        if (onLog) {
          onLog({ time: unmountTime, component: displayName, event: 'UNMOUNT', detail: 'Component removed from DOM' });
        }
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
      if (!isMountedRef.current) return;
      const serializedPrev = JSON.stringify(prevPropsRef.current);
      const serializedNext = JSON.stringify(displayProps);
      if (serializedPrev === serializedNext) return;

      const timestamp = new Date().toLocaleTimeString();
      const message = `[withLogger:${displayName}] UPDATED at ${timestamp}`;
      console.log(message, { previousProps: prevPropsRef.current, nextProps: displayProps });
      if (onLog) {
        onLog({ time: timestamp, component: displayName, event: 'UPDATE', detail: serializedNext });
      }
      prevPropsRef.current = displayProps;
      setLastEvent('Updated');
      setLastTimestamp(timestamp);
    });

    return (
      <div className="hoc-wrapper">
        <div className="logger-badge" role="status" aria-live="polite">
          <span className="logger-dot" />
          <strong>withLogger({displayName})</strong>
          <span className="logger-meta">
            {lastEvent} · {lastTimestamp} · Render #{renderCountRef.current}
          </span>
        </div>
        <WrappedComponent {...displayProps} />
      </div>
    );
  }

  WithLoggerComponent.displayName = `withLogger(${displayName})`;
  return WithLoggerComponent;
}

export default withLogger;
