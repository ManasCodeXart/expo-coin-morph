import CoinMorphList from '@/components/CoinMorphList';
import { MOCK_COINS } from '@/constants/mockcoins';
import { verticalScale } from '@/constants/scaling';
import { View } from 'react-native';

const index = () => (
  <View style={{ flex: 1, paddingTop: verticalScale(300), backgroundColor: '#000' }}>
    <CoinMorphList coins={MOCK_COINS} />
  </View>
);

export default index;