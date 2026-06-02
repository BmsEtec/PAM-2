import { StyleSheet } from "react-native";
import COLORS from "../../constants/colors";

const styles = StyleSheet.create({
	container: {
		alignItems: "center",
		justifyContent: "center",
	},
	fullScreen: {
		flex: 1,
		backgroundColor: COLORS.background,
	},
	label: {
		marginTop: 12,
		fontSize: 16,
		color: COLORS.textSecondary,
	},
});

export default styles;
