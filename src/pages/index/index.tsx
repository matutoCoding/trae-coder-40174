import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro, { usePullDownRefresh } from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';
import MemberCard from '@/components/MemberCard';
import { memberList } from '@/data/members';
import { Member, UrgencyLevel } from '@/types/member';

type FilterType = 'all' | UrgencyLevel;

const IndexPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const stats = useMemo(() => {
    const urgent = memberList.filter(m => m.urgencyLevel === 'urgent').length;
    const warning = memberList.filter(m => m.urgencyLevel === 'warning').length;
    const observation = memberList.filter(m => m.urgencyLevel === 'observation').length;
    return { urgent, warning, observation, total: memberList.length };
  }, []);

  const filteredList = useMemo(() => {
    if (activeFilter === 'all') {
      return memberList;
    }
    return memberList.filter(m => m.urgencyLevel === activeFilter);
  }, [activeFilter]);

  const groupedList = useMemo(() => {
    const urgent: Member[] = [];
    const warning: Member[] = [];
    const observation: Member[] = [];

    filteredList.forEach(member => {
      if (member.urgencyLevel === 'urgent') {
        urgent.push(member);
      } else if (member.urgencyLevel === 'warning') {
        warning.push(member);
      } else {
        observation.push(member);
      }
    });

    return { urgent, warning, observation };
  }, [filteredList]);

  const filters = [
    { key: 'all' as const, label: '全部' },
    { key: 'urgent' as const, label: '紧急' },
    { key: 'warning' as const, label: '警告' },
    { key: 'observation' as const, label: '观察' }
  ];

  const handleFilterChange = (key: FilterType) => {
    setActiveFilter(key);
  };

  usePullDownRefresh(() => {
    console.log('[TodoList] 下拉刷新');
    setTimeout(() => {
      Taro.stopPullDownRefresh();
      Taro.showToast({ title: '刷新成功', icon: 'success' });
    }, 800);
  });

  const renderSection = (title: string, color: string, list: Member[], dotColor: string) => {
    if (list.length === 0) return null;
    return (
      <View className={styles.section}>
        <View className={styles.sectionTitle}>
          <View className={styles.sectionDot} style={{ backgroundColor: dotColor }}></View>
          <Text className={styles.sectionLabel}>{title}</Text>
          <Text className={styles.sectionCount}>{list.length}人</Text>
        </View>
        {list.map(member => (
          <MemberCard key={member.id} member={member} />
        ))}
      </View>
    );
  };

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <Text className={styles.greeting}>早上好，李专员</Text>
        <Text className={styles.subTitle}>今天共有 {stats.total} 位会员需要跟进</Text>
        <View className={styles.stats}>
          <View className={styles.statItem}>
            <Text className={styles.statNumber}>{stats.urgent}</Text>
            <Text className={styles.statLabel}>紧急</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statNumber}>{stats.warning}</Text>
            <Text className={styles.statLabel}>警告</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statNumber}>{stats.observation}</Text>
            <Text className={styles.statLabel}>观察</Text>
          </View>
        </View>
      </View>

      <View className={styles.filterBar}>
        {filters.map(filter => (
          <View
            key={filter.key}
            className={classnames(styles.filterTab, activeFilter === filter.key && styles.active)}
            onClick={() => handleFilterChange(filter.key)}
          >
            <Text className={styles.filterText}>{filter.label}</Text>
          </View>
        ))}
      </View>

      <ScrollView scrollY className={styles.list}>
        {filteredList.length === 0 ? (
          <View className={styles.empty}>
            <Text className={styles.emptyText}>暂无待办会员</Text>
          </View>
        ) : (
          <>
            {renderSection('紧急待办', '#F53F3F', groupedList.urgent, '#F53F3F')}
            {renderSection('近期补药', '#FF7D00', groupedList.warning, '#FF7D00')}
            {renderSection('观察名单', '#86909C', groupedList.observation, '#86909C')}
          </>
        )}
      </ScrollView>
    </View>
  );
};

export default IndexPage;
