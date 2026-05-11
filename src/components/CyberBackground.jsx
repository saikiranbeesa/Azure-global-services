import React from 'react';

const CyberBackground = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <div className="absolute inset-0 cyber-grid opacity-30"></div>
      {/* Background glow orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[120px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-accent/10 blur-[120px]"></div>
      <div className="absolute top-[40%] left-[60%] w-[20%] h-[20%] rounded-full bg-primary/5 blur-[100px] animate-pulse-slow"></div>
    </div>
  );
};

export default CyberBackground;
