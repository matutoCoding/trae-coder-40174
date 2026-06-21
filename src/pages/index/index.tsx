import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro, { usePullDownRefresh, useDidShow } from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';
import MemberCard from '@/components/MemberCard';
import { memberList } from '@/data/members';
import { Member, UrgencyLevel } from '@/types/member';
import { useFollowRecordsStore } from '@/store/followRecords';

type FilterType = 'all' | UrgencyLevel;
type FollowFilterType = 'all' | 'pending' | 'done';

const IndexPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [followFilter, setFollowFilter] = useState<FollowFilterType>('all');
  const followedMemberIds = useFollowRecordsStore(state => state.followedMemberIds);
  const isMemberFollowed = useFollowRecordsStore(state => state.isMemberFollowed);
  const initStore = useFollowRecordsStore(state => state.initStore);

  useDidShow(() => {
    initStore();
  });

  const stats = useMemo(() => {
    const urgent = memberList.filter(m => m.urgencyLevel === 'urgent' && !isMemberFollowed(m.id)).length;
    const warning = memberList.filter(m => m.urgencyLevel === 'warning' && !isMemberFollowed(m.id)).length;
    const observation = memberList.filter(m => m.urgencyLevel === 'observation' && !isMemberFollowed(m.id)).length;
    const total = urgent + warning + observation;
    return { urgent, warning, observation, total };
  }, [followedMemberIds]);

  const filteredList = useMemo(() => {
    let list = memberList;

    if (activeFilter !== 'all') {
      list = list.filter(m => m.urgencyLevel === activeFilter);
    }

    if (followFilter === 'pending') {
      list = list.filter(m => !isMemberFollowed(m.id));
    } else if (followFilter === 'done') {
      list = list.filter(m => isMemberFollowed(m.id));
    }

    return list;
  }, [activeFilter, followFilter, followedMemberIds]);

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

  const followFilters = [
    { key: 'all' as const, label: '全部会员' },
    { key: 'pending' as const, label: '待跟进' },
    { key: 'done' as const, label: '已跟进' }
  ];

  const handleFilterChange = (key: FilterType) => {
    setActiveFilter(key);
  };

  const handleFollowFilterChange = (key: FollowFilterType) => {
    setFollowFilter(key);
  };

  usePullDownRefresh(() => {
    console.log('[TodoList] 下拉刷新');
    initStore();
    setTimeout(() => {
      Taro.stopPullDownRefresh();
      Taro.showToast({ title: '刷新成功', icon: 'success' });
    }, 800);
  });

  const renderSection = (title: string, list: Member[], dotColor: string) => {
    if (list.length === 0) return null;
    return (
      <View className={styles.section}>
        <View className={styles.sectionTitle}>
          <View className={styles.sectionDot} style={{ backgroundColor: dotColor }}></View>
          <Text className={styles.sectionLabel}>{title}</Text>
          <Text className={styles.sectionCount}>{list.length}人</Text>
        </View>
        {list.map(member => (
          <MemberCard 
            key={member.id} 
            member={member} 
            followed={isMemberFollowed(member.id)}
          />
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

      <View className={styles.followFilterBar}>
        {followFilters.map(filter => (
          <View
            key={filter.key}
            className={classnames(styles.followFilterTab, followFilter === filter.key && styles.followActive)}
            onClick={() => handleFollowFilterChange(filter.key)}
          >
            <Text className={styles.followFilterText}>{filter.label}</Text>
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
            {renderSection('紧急待办', groupedList.urgent, '#F53F3F')}
            {renderSection('近期补药', groupedList.warning, '#FF7D00')}
            {renderSection('观察名单', groupedList.observation, '#86909C')}
          </>
        )}
      </ScrollView>
    </View>
  );
};

export default IndexPage;
