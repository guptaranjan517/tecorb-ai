import React from "react";

const VideoBackground = () => {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute h-full w-full object-cover object-center opacity-15"
      >
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-technological-connections-15464-large.mp4"
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-tecorb-dark-bg/70 via-tecorb-dark-bg/90 to-tecorb-dark-bg pointer-events-none"></div>
    </div>
  );
};

export default VideoBackground;
