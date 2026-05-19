import React, { createContext, type ReactNode, useContext, useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
	runOnJS,
	useAnimatedStyle,
	useSharedValue,
	withSpring,
	withTiming,
} from 'react-native-reanimated';
import { ToastComponent } from './Toasts';
import { DEFAULT_CONFIG, type ShowToastOptions, type Toast, type ToastConfig } from './types';

export type ReceiverRef = React.MutableRefObject<((toast: Toast) => void) | null>;

export interface ToastContextType {
	showToast: (options: ShowToastOptions) => string;
	registerReceiver: (ref: ReceiverRef) => void;
	unregisterReceiver: (ref?: ReceiverRef) => void;
	config?: ToastConfig;
}

export const ToastContext = createContext<ToastContextType>({
	showToast: () => '',
	registerReceiver: () => { },
	unregisterReceiver: () => { },
});

export interface ToastProviderProps {
	children: ReactNode;
	config?: ToastConfig;
}

export const ToastProvider: React.FC<ToastProviderProps> = ({ children, config }) => {
	const [toasts, setToasts] = useState<Toast[]>([]);
	const receiverRefs = useRef<ReceiverRef[]>([]);

	const showToast = ({ id, message, type = 'info', duration, data }: ShowToastOptions) => {
		const toast: Toast = {
			id: id || `${Date.now()}-${Math.random().toString(36).slice(2)}`,
			message,
			type,
			duration,
			data,
		};

		const activeReceiver = receiverRefs.current[receiverRefs.current.length - 1];
		if (activeReceiver?.current) {
			activeReceiver.current(toast);
		} else {
			setToasts((prev) => [...prev, toast]);
		}

		return toast.id;
	};

	const registerReceiver = (ref: ReceiverRef) => {
		receiverRefs.current = [...receiverRefs.current.filter((receiver) => receiver !== ref), ref];
	};

	const unregisterReceiver = (ref?: ReceiverRef) => {
		if (!ref) {
			receiverRefs.current = receiverRefs.current.slice(0, -1);
			return;
		}

		receiverRefs.current = receiverRefs.current.filter((receiver) => receiver !== ref);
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
			const duration =
				toast.duration ?? config?.[toast.type]?.duration ?? config?.duration ?? DEFAULT_CONFIG.duration ?? 3000;
			if (duration === 0) return;

			const timer = setTimeout(() => dismiss(), duration);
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

		const panGesture = Gesture.Pan().onUpdate((e: { translationX: number }) => {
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
							marginVertical: 4,
							minWidth: 200,
							alignItems: 'center',
						},
						config?.toastWrapperStyle,
					]}
				>
					<ToastComponent toast={toast} dismiss={dismiss} config={config} />
				</Animated.View>
			</GestureDetector>
		);
	};

	return (
		<ToastContext.Provider value={{ showToast, registerReceiver, unregisterReceiver, config }}>
			{children}
			<View
				style={[
					{
						position: 'absolute',
						top: config?.topOffset ?? DEFAULT_CONFIG.topOffset,
						left: 0,
						right: 0,
						alignItems: 'center',
						zIndex: 999,
					},
					config?.overlayStyle,
				]}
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
