import { StyleSheet } from "react-native";
import COLORS from "../../../../constants/colors";

export default StyleSheet.create({
  container: {
    marginBottom: 16,
    backgroundColor: COLORS.surface,
    borderRadius: 8,
    padding: 8,
  },
  image: {
    width: "100%",
    height: 200,
    borderRadius: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    paddingBlock: 8,
    color: COLORS.textPrimary,
  },
  year: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
});