import { CheckCircle, TriangleAlert } from 'lucide-react-native';
import { Dimensions, View } from 'react-native';
import { COLORS } from '@/styles/colors';
import ThemedText from '../ThemedText';


export const Toasts = {
	error: (message: string) => {
		const dimesions = Dimensions.get('screen');


		return <View
			style={{
				backgroundColor: '#FFDEDE',
				width: dimesions.width - 32,
			}}
			className="flex flex-row items-center gap-x-3 rounded-full p-3 px-4 mt-[16px] mx-[16px]"
		>
			<TriangleAlert color={COLORS.errorRed.color} />
			<View className="w-[90%]">
				<ThemedText text={message} />
			</View>
		</View>
	},
	success: (message: string) => {
		const dimesions = Dimensions.get('screen');

		return <View
			style={{
				backgroundColor: '#E6F4EA',
				width: dimesions.width - 32,
			}}
			className="flex flex-row items-center gap-x-3 rounded-full p-3 px-4 mt-[16px] mx-[16px]"
		>
			<CheckCircle color={COLORS.successGreen.color} />
			<View className="w-[90%]">
				<ThemedText text={message} />
			</View>
		</View>
	},
};
