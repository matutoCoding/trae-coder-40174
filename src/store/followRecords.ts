import { create } from 'zustand';
import Taro from '@tarojs/taro';
import { FollowRecord, CallResult, DeliveryInfo } from '@/types/member';
import { followRecords as initialRecords } from '@/data/members';

const STORAGE_KEY = 'pharmacy_follow_records';

interface FollowRecordsState {
  records: FollowRecord[];
  followedMemberIds: string[];
  initStore: () => void;
  addRecord: (record: Omit<FollowRecord, 'id' | 'followTime' | 'resultText'>) => void;
  isMemberFollowed: (memberId: string) => boolean;
  getTodayCount: () => number;
  getTotalCount: () => number;
  getAppointedRate: () => number;
}

const getCurrentTime = (): string => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  return `${year}-${month}-${day} ${hours}:${minutes}`;
};

const isToday = (dateStr: string): boolean => {
  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  return dateStr.startsWith(todayStr);
};

const getResultTextMap = (result: CallResult): string => {
  const map: Record<CallResult, string> = {
    appointed: '已预约到店',
    delivery: '需要配送',
    expired: '处方已过期',
    family: '家属接听',
    refused: '拒绝联系'
  };
  return map[result];
};

const loadFromStorage = (): FollowRecord[] => {
  try {
    const data = Taro.getStorageSync(STORAGE_KEY);
    if (data && Array.isArray(data) && data.length > 0) {
      return data;
    }
    return initialRecords;
  } catch (err) {
    console.error('[Store] 加载本地存储失败', err);
    return initialRecords;
  }
};

const saveToStorage = (records: FollowRecord[]) => {
  try {
    Taro.setStorageSync(STORAGE_KEY, records);
  } catch (err) {
    console.error('[Store] 保存本地存储失败', err);
  }
};

export const useFollowRecordsStore = create<FollowRecordsState>((set, get) => ({
  records: [],
  followedMemberIds: [],

  initStore: () => {
    const records = loadFromStorage();
    const followedMemberIds = Array.from(new Set(records.map(r => r.memberId)));
    set({ records, followedMemberIds });
    console.log('[Store] 初始化完成，共', records.length, '条记录');
  },

  addRecord: (record) => {
    const newRecord: FollowRecord = {
      ...record,
      id: `r_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      followTime: getCurrentTime(),
      resultText: getResultTextMap(record.result)
    };

    set((state) => {
      const records = [newRecord, ...state.records];
      const followedMemberIds = Array.from(new Set([...state.followedMemberIds, record.memberId]));
      saveToStorage(records);
      console.log('[Store] 新增跟进记录', newRecord);
      return { records, followedMemberIds };
    });
  },

  isMemberFollowed: (memberId: string) => {
    return get().followedMemberIds.includes(memberId);
  },

  getTodayCount: () => {
    return get().records.filter(r => isToday(r.followTime)).length;
  },

  getTotalCount: () => {
    return get().records.length;
  },

  getAppointedRate: () => {
    const records = get().records;
    if (records.length === 0) return 0;
    const successCount = records.filter(r => 
      r.result === 'appointed' || r.result === 'delivery'
    ).length;
    return Math.round((successCount / records.length) * 100);
  }
}));
