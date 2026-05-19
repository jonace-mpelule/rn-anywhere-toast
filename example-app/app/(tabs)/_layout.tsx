import { NativeTabs } from 'expo-router/unstable-native-tabs';

import { PRIMARY_BLUE } from '@/constants/theme';

export default function TabLayout() {
  return (
    <NativeTabs tintColor={PRIMARY_BLUE} minimizeBehavior="onScrollDown">
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Icon sf="checkmark.circle.fill" md="check_circle" />
        <NativeTabs.Trigger.Label>Package</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="explore">
        <NativeTabs.Trigger.Icon sf="exclamationmark.triangle.fill" md="warning" />
        <NativeTabs.Trigger.Label>Normal</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
