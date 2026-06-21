import { Member, FollowRecord, CallResult } from '@/types/member';

export const memberList: Member[] = [
  {
    id: '1',
    name: '张阿姨',
    ageGroup: '65-70岁',
    phone: '138****1234',
    urgencyLevel: 'urgent',
    urgencyText: '预计今天断药',
    regularMedicines: ['苯磺酸氨氯地平片', '阿托伐他汀钙片'],
    lastStore: '康宁大药房（中心店）',
    lastPurchaseDate: '2026-05-22',
    estimatedEndDate: '2026-06-22',
    openingScript: '您好张阿姨，我是康宁大药房的会员专员小李。看到您常买的降压药快吃完了，特意打电话提醒您一下。最近血压控制得怎么样？',
    precautions: ['询问血压控制情况', '不承诺疗效', '提醒按时服药', '建议定期监测血压'],
    address: '北京市朝阳区建国路88号院3号楼1201'
  },
  {
    id: '2',
    name: '李叔叔',
    ageGroup: '70-75岁',
    phone: '139****5678',
    urgencyLevel: 'urgent',
    urgencyText: '预计今天断药',
    regularMedicines: ['盐酸二甲双胍缓释片', '格列美脲片'],
    lastStore: '康宁大药房（中心店）',
    lastPurchaseDate: '2026-05-20',
    estimatedEndDate: '2026-06-22',
    openingScript: '李叔叔您好，我是康宁大药房的小王。您的降糖药快用完了，想跟您确认一下是否需要续购？最近血糖控制得还稳定吗？',
    precautions: ['询问血糖控制情况', '提醒饮食控制', '不承诺疗效', '建议定期复查'],
    address: '北京市海淀区中关村大街1号'
  },
  {
    id: '3',
    name: '王奶奶',
    ageGroup: '75-80岁',
    phone: '136****9012',
    urgencyLevel: 'warning',
    urgencyText: '3天内需补药',
    regularMedicines: ['阿司匹林肠溶片', '硫酸氢氯吡格雷片'],
    lastStore: '康宁大药房（西门店）',
    lastPurchaseDate: '2026-05-25',
    estimatedEndDate: '2026-06-25',
    openingScript: '王奶奶您好，我是康宁大药房的会员专员。您常用的药还有几天就吃完了，想提醒您提前准备好。最近身体还好吧？',
    precautions: ['提醒按时服药', '询问有无不适', '不可擅自停药', '建议遵医嘱'],
    address: '北京市西城区西直门外大街甲1号'
  },
  {
    id: '4',
    name: '赵先生',
    ageGroup: '55-60岁',
    phone: '137****3456',
    urgencyLevel: 'warning',
    urgencyText: '2天内需补药',
    regularMedicines: ['厄贝沙坦片', '苯磺酸氨氯地平片'],
    lastStore: '康宁大药房（中心店）',
    lastPurchaseDate: '2026-05-28',
    estimatedEndDate: '2026-06-24',
    openingScript: '赵先生您好，我是康宁大药房的会员专员。看到您的降压药快吃完了，打电话跟您说一下。最近血压怎么样？',
    precautions: ['询问血压情况', '提醒低盐饮食', '不承诺疗效', '建议适量运动'],
    address: '北京市东城区东长安街10号'
  },
  {
    id: '5',
    name: '刘阿姨',
    ageGroup: '60-65岁',
    phone: '135****7890',
    urgencyLevel: 'warning',
    urgencyText: '3天内需补药',
    regularMedicines: ['辛伐他汀片', '拜阿司匹林'],
    lastStore: '康宁大药房（南门店）',
    lastPurchaseDate: '2026-05-26',
    estimatedEndDate: '2026-06-25',
    openingScript: '刘阿姨您好，我是康宁大药房的小周。您常吃的药还有几天就吃完了，想提醒您一下。最近去医院复查了吗？',
    precautions: ['提醒定期复查', '询问用药感受', '不承诺疗效', '建议清淡饮食'],
    address: '北京市丰台区南三环西路16号'
  },
  {
    id: '6',
    name: '陈叔叔',
    ageGroup: '65-70岁',
    phone: '133****2345',
    urgencyLevel: 'observation',
    urgencyText: '一周内需补药',
    regularMedicines: ['甲钴胺片', '维生素B12'],
    lastStore: '康宁大药房（中心店）',
    lastPurchaseDate: '2026-06-01',
    estimatedEndDate: '2026-06-30',
    openingScript: '陈叔叔您好，我是康宁大药房的会员专员。看到您的药还有一周左右吃完，先跟您打个招呼。最近身体怎么样？',
    precautions: ['提醒按时服药', '观察用药效果', '有问题及时咨询', '建议营养均衡'],
    address: '北京市朝阳区望京街道阜通东大街'
  },
  {
    id: '7',
    name: '孙阿姨',
    ageGroup: '70-75岁',
    phone: '132****6789',
    urgencyLevel: 'observation',
    urgencyText: '一周后需补药',
    regularMedicines: ['碳酸钙D3片', '骨化三醇胶丸'],
    lastStore: '康宁大药房（北门店）',
    lastPurchaseDate: '2026-06-03',
    estimatedEndDate: '2026-07-03',
    openingScript: '孙阿姨您好，我是康宁大药房的会员专员。您的钙片还有一段时间才吃完，先跟您说一声。最近有没有多晒晒太阳呀？',
    precautions: ['提醒适量补钙', '建议多晒太阳', '不承诺疗效', '注意防止跌倒'],
    address: '北京市西城区德胜门外大街'
  },
  {
    id: '8',
    name: '周先生',
    ageGroup: '50-55岁',
    phone: '131****0123',
    urgencyLevel: 'observation',
    urgencyText: '一周内需补药',
    regularMedicines: ['奥美拉唑肠溶胶囊', '多潘立酮片'],
    lastStore: '康宁大药房（中心店）',
    lastPurchaseDate: '2026-06-05',
    estimatedEndDate: '2026-07-05',
    openingScript: '周先生您好，我是康宁大药房的会员专员。看到您的胃药快吃完了，跟您说一声。最近胃还好吗？',
    precautions: ['提醒规律饮食', '避免辛辣刺激', '不承诺疗效', '建议少食多餐'],
    address: '北京市海淀区学院路'
  }
];

export const followRecords: FollowRecord[] = [
  {
    id: 'r1',
    memberId: '101',
    memberName: '吴阿姨',
    result: 'appointed',
    resultText: '已预约到店',
    followTime: '2026-06-21 10:30',
    note: '预约明天上午到店取药'
  },
  {
    id: 'r2',
    memberId: '102',
    memberName: '郑叔叔',
    result: 'delivery',
    resultText: '需要配送',
    followTime: '2026-06-21 09:15',
    deliveryInfo: {
      address: '北京市朝阳区xxx小区',
      receiveTime: '明天下午',
      needPharmacistReview: true
    }
  },
  {
    id: 'r3',
    memberId: '103',
    memberName: '马阿姨',
    result: 'refused',
    resultText: '拒绝联系',
    followTime: '2026-06-20 16:45'
  },
  {
    id: 'r4',
    memberId: '104',
    memberName: '胡叔叔',
    result: 'expired',
    resultText: '处方已过期',
    followTime: '2026-06-20 14:20',
    note: '提醒去医院重新开处方'
  },
  {
    id: 'r5',
    memberId: '105',
    memberName: '林阿姨',
    result: 'family',
    resultText: '家属接听',
    followTime: '2026-06-20 11:00',
    note: '女儿接的电话，转告老人后再联系'
  }
];

export const getResultText = (result: CallResult): string => {
  const map: Record<CallResult, string> = {
    appointed: '已预约到店',
    delivery: '需要配送',
    expired: '处方已过期',
    family: '家属接听',
    refused: '拒绝联系'
  };
  return map[result];
};
