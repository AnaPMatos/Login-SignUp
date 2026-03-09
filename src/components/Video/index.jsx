import React from 'react';
import styles from './index.module.css';

const Video = ({ src, className }) => {
  return (
    <div className={`${styles.videoContainer} ${className}`}>
      <video 
        autoPlay 
        loop 
        muted 
        playsInline 
        className={styles.videoElement}
      >
        <source src={src} type="video/mp4" />
        Seu navegador não suporta vídeos.
      </video>
    </div>
  );
};

export default Video;