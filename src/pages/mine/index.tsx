import React, { useMemo } from 'react';
import { View, Text } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import styles from './index.module.scss';
import { useFollowRecordsStore } from '@/store/followRecords';

const MinePage: React.FC = () => {
  const records = useFollowRecordsStore(state => state.records);
  const initStore = useFollowRecordsStore(state => state.initStore);

  useDidShow(() => {
    initStore();
  });

  const stats = useMemo(() => {
    const total = records.length;
    const successCount = records.filter(r => 
      r.result === 'appointed' || r.result === 'delivery'
    ).length;
    const rate = total > 0 ? Math.round((successCount / total) * 100) : 0;
    const conversionRate = total > 0 ? Math.round((successCount / total) * 100) : 0;
    return {
      total,
      rate,
      successCount,
      conversionRate
    };
  }, [records]);

  const handleMenuItem = (key: string) => {
    console.log('[Mine] 点击菜单项', key);
    Taro.showToast({
      title: '功能开发中',
      icon: 'none'
    });
  };

  const menuItems = [
    { key: 'members', icon: '👥', text: '我的会员', iconClass: 'blue' },
    { key: 'performance', icon: '📊', text: '业绩统计', iconClass: 'green' },
    { key: 'settings', icon: '⚙️', text: '设置', iconClass: 'orange' },
    { key: 'help', icon: '❓', text: '帮助中心', iconClass: 'purple' },
    { key: 'about', icon: 'ℹ️', text: '关于我们', iconClass: 'gray' }
  ];

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <View className={styles.profile}>
          <View className={styles.avatar}>
            <Text className={styles.avatarText}>李</Text>
          </View>
          <View className={styles.info}>
            <Text className={styles.name}>李专员</Text>
            <Text className={styles.store}>康宁大药房（中心店）</Text>
            <Text className={styles.jobId}>工号：K2024001</Text>
          </View>
        </View>
      </View>

      <View className={styles.statsCard}>
        <Text className={styles.statsTitle}>本月数据</Text>
        <View className={styles.statsGrid}>
          <View className={styles.statItem}>
            <Text className={styles.statNumber}>{stats.total}</Text>
            <Text className={styles.statLabel}>跟进人数</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statNumber}>{stats.rate}%</Text>
            <Text className={styles.statLabel}>接通率</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statNumber}>{stats.successCount}</Text>
            <Text className={styles.statLabel}>成功续购</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statNumber}>{stats.conversionRate}%</Text>
            <Text className={styles.statLabel}>转化率</Text>
          </View>
        </View>
      </View>

      <View className={styles.menu}>
        {menuItems.map(item => (
          <View
            key={item.key}
            className={styles.menuItem}
            onClick={() => handleMenuItem(item.key)}
          >
            <View className={`${styles.menuIcon} ${styles[item.iconClass]}`}>
              <Text>{item.icon}</Text>
            </View>
            <View className={styles.menuContent}>
              <Text className={styles.menuText}>{item.text}</Text>
            </View>
            <Text className={styles.menuArrow}>›</Text>
          </View>
        ))}
      </View>

      <View className={styles.footer}>
        <Text className={styles.version}>康宁会员通 v1.0.0</Text>
      </View>
    </View>
  );
};

export default MinePage;
