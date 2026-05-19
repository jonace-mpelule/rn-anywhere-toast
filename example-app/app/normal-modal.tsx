import { PhoneAuthSheet } from '@/components/phone-auth-sheet';
import { useNormalToast } from '@/components/normal-toast';

export default function NormalModalScreen() {
  const { showNormalToast } = useNormalToast();

  return (
    <PhoneAuthSheet
      title="Sign in with phone"
      description="This bottom sheet calls a normal root overlay toast, so the sheet can cover it."
      toastButtonTitle="Show normal toast"
      onShowToast={() => showNormalToast('Phone code accepted behind the sheet.')}
    />
  );
}
