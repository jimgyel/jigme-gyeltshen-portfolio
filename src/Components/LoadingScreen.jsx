import { useEffect, useState } from 'react';

const fullName = 'JIGME';

export const LoadingScreen = ({ onComplete }) => {
  const [visibleName, setVisibleName] = useState('');

  useEffect(() => {
    let index = 0;
    let completionTimer;
    const typingTimer = window.setInterval(() => {
      index += 1;
      setVisibleName(fullName.slice(0, index));

      if (index >= fullName.length) {
        window.clearInterval(typingTimer);
        completionTimer = window.setTimeout(onComplete, 850);
      }
    }, 90);

    return () => {
      window.clearInterval(typingTimer);
      window.clearTimeout(completionTimer);
    };
  }, [onComplete]);

  return (
    <div className="loading-screen" role="status" aria-label="Loading portfolio">
      <div className="loading-name" aria-hidden="true">
        {visibleName}<sup className="loading-mark">®</sup><span className="loading-cursor" />
      </div>
      <div className="loading-progress" aria-hidden="true">
        <span />
      </div>
    </div>
  );
};
