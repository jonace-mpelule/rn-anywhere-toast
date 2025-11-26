/** biome-ignore-all lint/correctness/noNestedComponentDefinitions: <'explanation'> */
/** biome-ignore-all lint/correctness/useExhaustiveDependencies: <''explanation''> */
import type React from 'react';
import { createContext, type ReactNode, useContext, useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
	runOnJS,
	useAnimatedStyle,
	useSharedValue,
	withSpring,
	withTiming,
} from 'react-native-reanimated';
import { Toasts } from './Toasts';

export type Toast = { id: string; message: string, type: 'error' | 'info' | 'success' };
export type ReceiverRef = React.MutableRefObject<((toast: Toast) => void) | null>;

interface ToastContextType {
	showToast: ({ message, type }: { message: string, type: 'error' | 'info' | 'success' }) => void;
	registerReceiver: (ref: ReceiverRef) => void;
	unregisterReceiver: () => void;
}

export const ToastContext = createContext<ToastContextType>({
	showToast: () => { },
	registerReceiver: () => { },
	unregisterReceiver: () => { },
});

interface ToastProviderProps {
	children: ReactNode;
}

export const ToastProvider: React.FC<ToastProviderProps> = ({ children }) => {
	const [toasts, setToasts] = useState<Toast[]>([]);
	const receiverRef = useRef<ReceiverRef | null>(null);

	const showToast = ({ message, type }: { message: string, type: 'error' | 'info' | 'success' }) => {
		const toast: Toast = { id: Math.random().toString(), message, type: type, };
		if (receiverRef.current?.current) {
			receiverRef.current.current(toast);
		} else {
			setToasts((prev) => [...prev, toast]);
		}
	};

	const registerReceiver = (ref: ReceiverRef) => {
		receiverRef.current = ref;
	};

	const unregisterReceiver = () => {
		receiverRef.current = null;
	};

	const removeToast = (id: string) => {
		setToasts((prev) => prev.filter((t) => t.id !== id));
	};

	const AnimatedToastWrapper: React.FC<{ toast: Toast }> = ({ toast }) => {
		const translateY = useSharedValue(-50);
		const translateX = useSharedValue(0);
		const opacity = useSharedValue(0);

		useEffect(() => {
			translateY.value = withSpring(0);
			opacity.value = withTiming(1);
		}, []);

		useEffect(() => {
			const timer = setTimeout(() => dismiss(), 3000);
			return () => clearTimeout(timer);
		}, []);

		const dismiss = () => {
			translateY.value = withTiming(-50);
			opacity.value = withTiming(0, undefined, () => runOnJS(removeToast)(toast.id));
		};

		const animatedStyle = useAnimatedStyle(() => ({
			transform: [{ translateY: translateY.value }, { translateX: translateX.value }],
			opacity: opacity.value,
		}));

		const panGesture = Gesture.Pan().onUpdate((e) => {
			if (e.translationX > 50 || e.translationX < -50) {
				dismiss();
			}
		});

		return (
			<GestureDetector gesture={panGesture}>
				<Animated.View
					style={[
						animatedStyle,
						{

							padding: 12,
							borderRadius: 8,
							marginVertical: 4,
							minWidth: 200,
						},
					]}
				>
					{toast.type === 'error' && Toasts.error(toast.message)}
					{toast.type === 'success' && Toasts.success(toast.message)}

				</Animated.View>
			</GestureDetector>
		);
	};

	return (
		<ToastContext.Provider value={{ showToast, registerReceiver, unregisterReceiver }}>
			{children}
			<View
				style={{
					position: 'absolute',
					top: 50,
					left: 0,
					right: 0,
					alignItems: 'center',
					zIndex: 999,
				}}
				pointerEvents="box-none"
			>
				{toasts.map((t) => (
					<AnimatedToastWrapper key={t.id} toast={t} />
				))}
			</View>
		</ToastContext.Provider>
	);
};

export const useToast = () => useContext(ToastContext);
