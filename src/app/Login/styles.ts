import { StyleSheet } from "react-native";


export const styles = StyleSheet.create({
  container: {
    flex:1, 
    backgroundColor: "#ffffffff", 
    alignItems: "center",
    paddingTop: 62,

  },
  text: {
    fontSize: 32,
    fontWeight: 700,
    color: "red",

  },
  logo: {
    height: 134,
    width:134,

  },
  form: {
    width: "100%",
    paddingHorizontal: 16,
    padding: 7,
    gap: 12,
    marginTop: 102,
  },
  content: {
    flex: 1,
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingTop:32,
    marginTop:24,


    
  },
  header: {
    width: "100%",
    flexDirection: "row",
    gap: 12,
    borderBottomWidth:1,
    borderBottomColor: "E4E6EC",
    paddingBottom: 12,


  },
  clearText: {
    fontSize: 12,
    color: "#828282",
    fontWeight: 600,
  },
  clearButton: {
    marginLeft: "auto",

  },
  loginButton: {
    paddingTop: 24
  }

  


})