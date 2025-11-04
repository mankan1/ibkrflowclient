import React from "react";
import { View, Text } from "react-native";

export default function FlowItem({ m }:{ m:any }){
  if (m.symbol){ // equity row
    return (
      <View style={{padding:14,borderBottomWidth:1,borderColor:"#eee", backgroundColor:"white"}}>
        <Text style={{fontWeight:"700"}}>{m.symbol}</Text>
        <Text>Last: {fmt(m.last)}   Bid: {fmt(m.bid)}   Ask: {fmt(m.ask)}   IV: {fmt(m.iv,2)}</Text>
      </View>
    );
  }
  // option row
  return (
    <View style={{padding:14,borderBottomWidth:1,borderColor:"#eee", backgroundColor:"white"}}>
      <Text style={{fontWeight:"700"}}>{m.underlying}   {m.expiration}   {m.strike}{m.right}</Text>
      <Text>Last: {fmt(m.last)}   Bid: <Text style={{fontWeight:"700"}}>{fmt(m.bid)}</Text>   Ask: {fmt(m.ask)}</Text>
    </View>
  );
}
function fmt(x:number|undefined, dp=2){ return x==null? "–" : Number(x).toFixed(dp).replace(/\.00$/,""); }

