import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import classnames from 'classnames';
import styles from './index.module.scss';
import { followRecords, getResultText } from '@/data/members';
import { CallResult } from '@/types/member';

type FilterType = 'all' | CallResult;

const RecordsPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const stats = useMemo(() => {
    return {
      total: followRecords.length,
      today: 3
    };
  }, []);

  const filteredRecords = useMemo(() => {
    if (activeFilter === 'all') {
      return followRecords;
    }
    return followRecords.filter(r => r.result === activeFilter);
  }, [activeFilter]);

  const filters = [
    { key: 'all' as const, label: '全部' },
    { key: 'appointed' as const, label: '已预约' },
    { key: 'delivery' as const, label: '需配送' },
    { key: 'expired' as const, label: '处方过期' },
    { key: 'family' as const, label: '家属接听' },
    { key: 'refused' as const, label: '拒绝联系' }
  ];

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <View className={styles.stats}>
          <View className={styles.statItem}>
            <Text className={styles.statNumber}>{stats.total}</Text>
            <Text className={styles.statLabel}>累计跟进</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statNumber}>{stats.today}</Text>
            <Text className={styles.statLabel}>今日跟进</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statNumber}>60%</Text>
            <Text className={styles.statLabel}>接通率</Text>
          </View>
        </View>

        <ScrollView scrollX className={styles.filterBar}>
          {filters.map(filter => (
            <View
              key={filter.key}
              className={classnames(styles.filterTag, activeFilter === filter.key && styles.active)}
              onClick={() => setActiveFilter(filter.key)}
            >
              <Text>{filter.label}</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      <ScrollView scrollY className={styles.list}>
        {filteredRecords.length === 0 ? (
          <View className={styles.empty}>
            <Text className={styles.emptyText}>暂无跟进记录</Text>
          </View>
        ) : (
          filteredRecords.map(record => (
            <View key={record.id} className={styles.recordCard}>
              <View className={styles.recordHeader}>
                <Text className={styles.memberName}>{record.memberName}</Text>
                <View className={classnames(styles.resultTag, styles[record.result])}>
                  <Text>{record.resultText}</Text>
                </View>
              </View>
              <View className={styles.recordInfo}>
                <Text className={styles.followTime}>跟进时间：{record.followTime}</Text>
              </View>
              {record.note && (
                <Text className={styles.note}>{record.note}</Text>
              )}
              {record.deliveryInfo && (
                <Text className={styles.note}>
                  配送地址：{record.deliveryInfo.address}
                  {'\n'}
                  到货时间：{record.deliveryInfo.receiveTime}
                  {record.deliveryInfo.needPharmacistReview && '\n药师复核：是'}
                </Text>
              )}
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
};

export default RecordsPage;
