import { useState } from "react";
import { Button } from "react-native/types_generated/index";

export default function App(){
    
    const [count, SetCount] = useState(0)
    return (
        <View Style={StyleSheet.container}>
            <Text>Open up  App.js to start working on your app!</Text>
            <StatusBar style = "auto"/>
            <Text style = {StyleSheet.text}>Counter : {count}</Text>
            <Button title='add' onPress={()=>SetCount(count+1)}/>
            <Button title="Minus" onPress={()=>SetCount(count-1)}/>
            <Button title="Minus 0" onPress ={minus}/>
            <Button title="Reset" onPress={()=>SetCount(count0)}/>
        </View>
    )
}

counts