import { StyleSheet } from "react-native";
import COLORS from "../../../../constants/colors";

export default StyleSheet.create({
	container: {
		flex: 1,
		padding: 16,
		backgroundColor: COLORS.background,
	},
	title: {
		fontSize: 18,
		fontWeight: "700",
		color: COLORS.textPrimary,
		marginBottom: 12,
	},
});
