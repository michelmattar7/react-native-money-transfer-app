import { StyleSheet } from "react-native";

const PRIMARY = "#0070BA";
const LIGHT_BG = "#f4f7fb";
const CARD_BG = "#ffffff";
const TEXT_PRIMARY = "#1E1E1E";
const TEXT_SECONDARY = "#6c757d";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: LIGHT_BG,
    paddingHorizontal: 20,
    paddingTop: 20,     
    paddingBottom: 20,    
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: TEXT_PRIMARY,
    textAlign: "center",
    marginBottom: 15,
  },

  subtitle: {
    fontSize: 16,
    color: TEXT_SECONDARY,
    textAlign: "center",
    marginBottom: 30,
    lineHeight: 22,
  },

  logo: {
    width: 160,
    height: 160,
    alignSelf: "center",
    marginBottom: 20,
    resizeMode: "contain",
  },

  primaryButton: {
    width: "100%",
    backgroundColor: PRIMARY,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginVertical: 8,
  },

  primaryButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },

  outlinedButton: {
    width: "100%",
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: PRIMARY,
    alignItems: "center",
    marginVertical: 8,
  },

  outlinedButtonText: {
    color: PRIMARY,
    fontSize: 16,
    fontWeight: "600",
  },

  form: {
    backgroundColor: CARD_BG,
    padding: 25,
    borderRadius: 18,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
    width: "100%",
  },

  formLabel: {
    color: TEXT_PRIMARY,
    fontWeight: "600",
    marginBottom: 5,
  },

  input: {
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#d0d7e2",
    padding: 12,
    marginBottom: 15,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  balanceCard: {
    backgroundColor: PRIMARY,
    borderRadius: 18,
    padding: 25,
    alignItems: "center",
    marginBottom: 25,
  },

  balanceLabel: {
    color: "#fff",
    opacity: 0.8,
    fontSize: 16,
  },

  balanceAmount: {
    color: "#fff",
    fontSize: 36,
    fontWeight: "700",
    marginTop: 5,
  },

  actionsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },

  actionButton: {
    backgroundColor: PRIMARY,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 16,
    alignItems: "center",
    width: "30%",
  },

  actionText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 5,
  },

  transactionItem: {
    backgroundColor: CARD_BG,
    padding: 16,
    borderRadius: 14,
    marginBottom: 8,  
    flexDirection: "row",
    justifyContent: "space-between",
    minHeight: 60,       
  },

  transactionName: {
    fontSize: 16,
    fontWeight: "600",
    color: TEXT_PRIMARY,
  },

  transactionDate: {
    fontSize: 13,
    color: TEXT_SECONDARY,
    marginTop: 3,
  },

  transactionAmount: {
    fontSize: 18,
    fontWeight: "700",
  },

  qrContainer: {
    marginTop: 30,
    alignItems: "center",
    backgroundColor: CARD_BG,
    padding: 20,
    borderRadius: 16,
    shadowOpacity: 0.08,
    elevation: 2,
  },
});

export default styles;
