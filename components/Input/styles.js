import { StyleSheet } from "react-native";
import COLORS from "../../constants/colors";

export default StyleSheet.create({
	container: {
		width: "100%",
		marginVertical: 8,
	},
	input: {
		backgroundColor: COLORS.surface,
		color: COLORS.textPrimary,
		paddingVertical: 10,
		paddingHorizontal: 12,
		borderRadius: 8,
	},
	label: {
		color: COLORS.textSecondary,
		marginBottom: 6,
	},
});
