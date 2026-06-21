import React from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';
import StatusTag from '@/components/StatusTag';
import { Member } from '@/types/member';

interface MemberCardProps {
  member: Member;
  onClick?: () => void;
}

const MemberCard: React.FC<MemberCardProps> = ({ member, onClick }) => {
  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      Taro.navigateTo({
        url: `/pages/member-detail/index?id=${member.id}`
      });
    }
  };

  return (
    <View 
      className={classnames(styles.card, styles[member.urgencyLevel])}
      onClick={handleClick}
    >
      <View className={styles.header}>
        <View className={styles.left}>
          <Text className={styles.name}>{member.name}</Text>
          <Text className={styles.ageGroup}>{member.ageGroup}</Text>
        </View>
        <StatusTag level={member.urgencyLevel} text={member.urgencyText} />
      </View>

      <View className={styles.medicines}>
        <Text className={styles.label}>常购药品：</Text>
        <Text className={styles.medicineList}>
          {member.regularMedicines.join('、')}
        </Text>
      </View>

      <View className={styles.footer}>
        <View className={styles.store}>
          <Text className={styles.storeLabel}>上次购买：</Text>
          <Text className={styles.storeName}>{member.lastStore}</Text>
        </View>
        <View className={styles.arrow}>
          <Text className={styles.arrowText}>去跟进 ›</Text>
        </View>
      </View>
    </View>
  );
};

export default MemberCard;
