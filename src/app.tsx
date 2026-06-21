import React, { useEffect } from 'react';
import { useDidShow, useDidHide } from '@tarojs/taro';
import './app.scss';
import { useFollowRecordsStore } from '@/store/followRecords';

function App(props) {
  const initStore = useFollowRecordsStore(state => state.initStore);

  useEffect(() => {
    initStore();
  }, [initStore]);

  useDidShow(() => {
    initStore();
  });

  useDidHide(() => {});

  return props.children;
}

export default App;
