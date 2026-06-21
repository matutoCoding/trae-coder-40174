import React, { useState, useMemo } from 'react';
import { View, Text, Button } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';
import StatusTag from '@/components/StatusTag';
import { memberList, getResultText } from '@/data/members';
import { CallResult } from '@/types/member';
import { useFollowRecordsStore } from '@/store/followRecords';

const MemberDetailPage: React.FC = () => {
  const router = useRouter();
  const memberId = router.params.id;
  const addRecord = useFollowRecordsStore(state => state.addRecord);

  const member = useMemo(() => {
    return memberList.find(m => m.id === memberId) || memberList[0];
  }, [memberId]);

  const [recording, setRecording] = useState(false);

  const handleCall = () => {
    console.log('[MemberDetail] 拨打电话', member.phone);
    Taro.makePhoneCall({
      phoneNumber: '13800000000',
      fail: (err) => {
        console.error('[MemberDetail] 拨打电话失败', err);
      }
    });
  };

  const copyScript = () => {
    Taro.setClipboardData({
      data: member.openingScript,
      success: () => {
        Taro.showToast({ title: '话术已复制', icon: 'success' });
      }
    });
  };

  const handleResult = (result: CallResult) => {
    if (recording) return;
    setRecording(true);

    console.log('[MemberDetail] 记录跟进结果', result);

    if (result === 'delivery') {
      Taro.navigateTo({
        url: `/pages/delivery/index?memberId=${member.id}`
      });
      setTimeout(() => setRecording(false), 500);
      return;
    }

    addRecord({
      memberId: member.id,
      memberName: member.name,
      result
    });

    setTimeout(() => {
      Taro.showToast({
        title: getResultText(result) + ' ✓',
        icon: 'success'
      });
      setRecording(false);
      setTimeout(() => {
        Taro.navigateBack();
      }, 1000);
    }, 300);
  };

  const actionButtons = [
    { key: 'appointed' as const, text: '已预约到店', icon: '✓', type: 'primary' },
    { key: 'delivery' as const, text: '需要配送', icon: '🚚', type: 'warning' },
    { key: 'expired' as const, text: '处方已过期', icon: '📋', type: 'danger' },
    { key: 'family' as const, text: '家属接听', icon: '👨‍👩‍👧', type: 'secondary' },
    { key: 'refused' as const, text: '拒绝联系', icon: '✕', type: 'secondary' }
  ];

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <View className={styles.memberInfo}>
          <View className={styles.left}>
            <Text className={styles.name}>{member.name}</Text>
            <Text className={styles.ageGroup}>{member.ageGroup}</Text>
            <View className={styles.phone}>
              <Text>{member.phone}</Text>
            </View>
          </View>
          <View className={styles.right}>
            <Button className={styles.callBtn} onClick={handleCall}>
              <Text className={styles.callIcon}>📞</Text>
            </Button>
            <StatusTag level={member.urgencyLevel} text={member.urgencyText} />
          </View>
        </View>
      </View>

      <View className={styles.content}>
        <View className={styles.card}>
          <Text className={styles.cardTitle}>常购药品</Text>
          <View className={styles.medicineList}>
            {member.regularMedicines.map((med, index) => (
              <View key={index} className={styles.medicineTag}>
                <Text>{med}</Text>
              </View>
            ))}
          </View>
        </View>

        <View className={styles.card}>
          <Text className={styles.cardTitle}>购买信息</Text>
          <View className={styles.infoRow}>
            <Text className={styles.infoLabel}>上次购买门店</Text>
            <Text className={styles.infoValue}>{member.lastStore}</Text>
          </View>
          <View className={styles.infoRow}>
            <Text className={styles.infoLabel}>上次购买日期</Text>
            <Text className={styles.infoValue}>{member.lastPurchaseDate}</Text>
          </View>
          <View className={styles.infoRow}>
            <Text className={styles.infoLabel}>预计用完日期</Text>
            <Text className={styles.infoValue}>{member.estimatedEndDate}</Text>
          </View>
        </View>

        <View className={styles.card}>
          <Text className={styles.cardTitle}>建议开场话术</Text>
          <View className={styles.scriptBox}>
            <Button className={styles.copyBtn} onClick={copyScript}>复制</Button>
            <Text className={styles.scriptText}>{member.openingScript}</Text>
          </View>
        </View>

        <View className={styles.card}>
          <Text className={styles.cardTitle}>注意事项</Text>
          <View className={styles.precautionList}>
            {member.precautions.map((item, index) => (
              <View key={index} className={styles.precautionItem}>
                <View className={styles.precautionDot}></View>
                <Text className={styles.precautionText}>{item}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      <View className={styles.actionBar}>
        <Text className={styles.actionTitle}>通话结果记录</Text>
        <View className={styles.actionButtons}>
          {actionButtons.map(btn => (
            <Button
              key={btn.key}
              className={classnames(styles.actionBtn, styles[btn.type])}
              onClick={() => handleResult(btn.key)}
            >
              <Text className={styles.btnIcon}>{btn.icon}</Text>
              <Text className={styles.btnText}>{btn.text}</Text>
            </Button>
          ))}
        </View>
      </View>
    </View>
  );
};

export default MemberDetailPage;
