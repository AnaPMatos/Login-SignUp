import React from 'react';
import styles from './index.module.css';

const Title = ({ titulo }) => {
  return (
    <div className={styles.title}>
      <span>{titulo}</span>
    </div>
  );
};

export default Title;
