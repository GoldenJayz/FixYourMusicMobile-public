import * as React from 'react';
import {Text, View, StyleSheet} from 'react-native';

interface ContainersProps {
    height: number,
    children: any,
    containerColor?: any,
}

const Containers: React.FC<ContainersProps> = ({height, children, containerColor = "#d9d9d9"}: ContainersProps) => {
  return (

        <View style={
            {
                display: "flex",
                width: "90%",

                height: height,
                backgroundColor: containerColor,
                borderRadius: 40,
                opacity: 0.75,
                marginBottom: 20
            }
        }>
            {children}
        </View>
  )
}

const styles = StyleSheet.create({
    Container: {
        display: "flex",
        height: 200,
        width: "90%",
        backgroundColor: "#d9d9d9",
        borderRadius: 40,
        opacity: 0.75,
        marginBottom: 20
    }
});

export default Containers;
