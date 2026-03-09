import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { logout } from './helper';

function CustomHeaderRight({ authCtx, navigation }) {
  return (
    <TouchableOpacity
      onPress={() => logout(authCtx)}
      style={{ paddingRight: 20 }}
      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
    >
      <Ionicons name="exit" size={35} color="white" />
    </TouchableOpacity>
  );
}

export default CustomHeaderRight;