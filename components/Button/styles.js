import { StyleSheet } from "react-native";
import COLORS from "../../constants/colors";

export default StyleSheet.create({
	container: {
		borderRadius: 8,
		overflow: "hidden",
	},
	primary: {
		backgroundColor: COLORS.primary,
		paddingVertical: 12,
		paddingHorizontal: 16,
		alignItems: "center",
		justifyContent: "center",
	},
	primaryText: {
		color: COLORS.textPrimary,
		fontWeight: "600",
	},
	outline: {
		borderWidth: 1,
		borderColor: COLORS.muted,
		paddingVertical: 10,
		paddingHorizontal: 14,
		alignItems: "center",
		justifyContent: "center",
	},
	outlineText: {
		color: COLORS.textPrimary,
	},
});
