import React, { useState, useMemo } from 'react';
import { View, Text, Textarea, Button, Switch } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import classnames from 'classnames';
import styles from './index.module.scss';
import { memberList } from '@/data/members';
import { useFollowRecordsStore } from '@/store/followRecords';

const timeOptions = [
  '今天下午',
  '明天上午',
  '明天下午',
  '后天全天'
];

const DeliveryPage: React.FC = () => {
  const router = useRouter();
  const memberId = router.params.memberId;
  const addRecord = useFollowRecordsStore(state => state.addRecord);

  const member = useMemo(() => {
    return memberList.find(m => m.id === memberId) || memberList[0];
  }, [memberId]);

  const [address, setAddress] = useState(member.address || '');
  const [selectedTime, setSelectedTime] = useState('');
  const [needPharmacist, setNeedPharmacist] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const canSubmit = address.trim() && selectedTime;

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
  };

  const handleSubmit = () => {
    if (!canSubmit || submitting) return;

    setSubmitting(true);

    const deliveryInfo = {
      address: address.trim(),
      receiveTime: selectedTime,
      needPharmacistReview: needPharmacist
    };

    console.log('[Delivery] 提交配送信息', {
      memberId: member.id,
      ...deliveryInfo
    });

    addRecord({
      memberId: member.id,
      memberName: member.name,
      result: 'delivery',
      deliveryInfo
    });

    setTimeout(() => {
      Taro.showToast({
        title: '提交成功',
        icon: 'success'
      });
      setSubmitting(false);
      setTimeout(() => {
        Taro.navigateBack();
      }, 1000);
    }, 500);
  };

  return (
    <View className={styles.page}>
      <View className={styles.memberBar}>
        <View>
          <Text className={styles.memberName}>{member.name}</Text>
          <Text className={styles.memberMed}>{member.regularMedicines[0]} 等{member.regularMedicines.length}种药品</Text>
        </View>
      </View>

      <View className={styles.form}>
        <View className={styles.card}>
          <Text className={styles.cardTitle}>
            <Text className={styles.required}>*</Text>
            收货地址
          </Text>
          <View className={styles.formItem}>
            <Textarea
              className={styles.textarea}
              value={address}
              onInput={(e) => setAddress(e.detail.value)}
              placeholder="请输入详细收货地址"
              maxlength={200}
              autoHeight
            />
          </View>
        </View>

        <View className={styles.card}>
          <Text className={styles.cardTitle}>
            <Text className={styles.required}>*</Text>
            可接受到货时间
          </Text>
          <View className={styles.timeOptions}>
            {timeOptions.map(time => (
              <View
                key={time}
                className={classnames(styles.timeOption, selectedTime === time && styles.active)}
                onClick={() => handleTimeSelect(time)}
              >
                <Text className={styles.timeText}>{time}</Text>
              </View>
            ))}
          </View>
        </View>

        <View className={styles.card}>
          <Text className={styles.cardTitle}>其他服务</Text>
          <View className={styles.switchRow}>
            <View className={styles.switchLabel}>
              <Text className={styles.switchTitle}>药师电话复核</Text>
              <Text className={styles.switchDesc}>配送前由执业药师电话确认用药注意事项</Text>
            </View>
            <Switch
              className={styles.switch}
              checked={needPharmacist}
              onChange={(e) => setNeedPharmacist(e.detail.value)}
              color="#165DFF"
            />
          </View>
        </View>
      </View>

      <View className={styles.bottomBar}>
        <Button
          className={styles.submitBtn}
          disabled={!canSubmit || submitting}
          onClick={handleSubmit}
        >
          {submitting ? '提交中...' : '确认提交'}
        </Button>
      </View>
    </View>
  );
};

export default DeliveryPage;
