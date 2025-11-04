import React from "react";
import { View, FlatList, Text, RefreshControl } from "react-native";
import { useFlow } from "../flow/FlowProvider";

function Row({m}:{m:any}){
  return (
    <View style={{padding:14,borderBottomWidth:1,borderColor:"#eee", backgroundColor:"white"}}>
      <Text style={{fontWeight:"800"}}>SWEEP • {m.ul} • {m.right} {m.strike}</Text>
      <Text>BUY  {m.qty} @ {m.price} • ${m.notional.toLocaleString()} • {m.ul} {m.expiry}</Text>
      <Text>prints: {m.prints} • {new Date(m.ts).toLocaleTimeString()} • {m.venue}</Text>
    </View>
  );
}

export default function SweepsScreen(){
  const { items, refresh, ready } = useFlow("sweeps");
  return (
    <View style={{flex:1}}>
      <FlatList
        data={items}
        keyExtractor={(_,i)=>String(i)}
        renderItem={({ item }) => <Row m={item} />}
        refreshControl={<RefreshControl refreshing={!ready} onRefresh={refresh} />}
      />
    </View>
  );
}

