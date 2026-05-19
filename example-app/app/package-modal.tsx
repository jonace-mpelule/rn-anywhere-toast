import { ToastReceiver, useToast } from 'rn-anywhere-toast';

import { PhoneAuthSheet } from '@/components/phone-auth-sheet';
import { View } from 'react-native';

export default function PackageModalScreen() {
  const { showToast } = useToast();

  return (
    <View
      style={{
        flex: 1,
      }}
    >
      <ToastReceiver />
      <PhoneAuthSheet
        title="Sign in with phone"
        description="This bottom sheet uses ToastReceiver, so the toast renders above the native sheet."
        toastButtonTitle="Show package toast"
        onShowToast={() =>
          showToast({
            type: 'success',
            message: 'Phone code accepted inside the sheet.',
          })
        }
      />
    </View>
  );
}
