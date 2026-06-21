import React from 'react';
import { View, Text } from '@tarojs/components';
import classnames from 'classnames';
import styles from './index.module.scss';
import { UrgencyLevel } from '@/types/member';

interface StatusTagProps {
  level: UrgencyLevel;
  text: string;
}

const StatusTag: React.FC<StatusTagProps> = ({ level, text }) => {
  return (
    <View className={classnames(styles.tag, styles[level])}>
      <Text className={styles.dot}></Text>
      <Text className={styles.text}>{text}</Text>
    </View>
  );
};

export default StatusTag;
