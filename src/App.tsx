/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *  hiii
 * @format
 */

import { StyleSheet, View } from 'react-native';
import NewView from './Screens/NewView';


function App(): React.JSX.Element {
  return (
    <View style={styles.mainPage}>
        <NewView />
    </View>
  );
}

const styles = StyleSheet.create({
  mainPage: {
    height: "100%",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignContent: "center",
    alignItems: "center",
    alignSelf: "center",

  },
  paintItBlack: {
    backgroundColor: "black",
    color: "black"
  },
  containerStyle: {
    height: "100%",
    width: "100%"
  },

});

export default App;
