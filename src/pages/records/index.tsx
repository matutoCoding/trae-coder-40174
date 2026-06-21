import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';
import { CallResult } from '@/types/member';
import { useFollowRecordsStore } from '@/store/followRecords';

type FilterType = 'all' | CallResult;

const RecordsPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const records = useFollowRecordsStore(state => state.records);
  const getTodayCount = useFollowRecordsStore(state => state.getTodayCount);
  const getTotalCount = useFollowRecordsStore(state => state.getTotalCount);
  const getAppointedRate = useFollowRecordsStore(state => state.getAppointedRate);
  const initStore = useFollowRecordsStore(state => state.initStore);

  useDidShow(() => {
    initStore();
  });

  const stats = useMemo(() => {
    return {
      total: getTotalCount(),
      today: getTodayCount(),
      rate: getAppointedRate()
    };
  }, [records]);

  const filteredRecords = useMemo(() => {
    if (activeFilter === 'all') {
      return records;
    }
    return records.filter(r => r.result === activeFilter);
  }, [activeFilter, records]);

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
            <Text className={styles.statNumber}>{stats.rate}%</Text>
            <Text className={styles.statLabel}>成功率</Text>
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
                <View className={styles.deliveryInfo}>
                  <View className={styles.deliveryRow}>
                    <Text className={styles.deliveryLabel}>配送地址</Text>
                    <Text className={styles.deliveryValue}>{record.deliveryInfo.address}</Text>
                  </View>
                  <View className={styles.deliveryRow}>
                    <Text className={styles.deliveryLabel}>到货时间</Text>
                    <Text className={styles.deliveryValue}>{record.deliveryInfo.receiveTime}</Text>
                  </View>
                  <View className={styles.deliveryRow}>
                    <Text className={styles.deliveryLabel}>药师复核</Text>
                    <Text className={styles.deliveryValue}>
                      {record.deliveryInfo.needPharmacistReview ? '是' : '否'}
                    </Text>
                  </View>
                </View>
              )}
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
};

export default RecordsPage;
