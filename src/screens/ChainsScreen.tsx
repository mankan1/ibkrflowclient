import React, { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView } from "react-native";
import { fetchChains } from "../api";

export default function ChainsScreen(){
  const [symbols, setSymbols] = useState("AAPL,NVDA,MSFT");
  const [rows, setRows] = useState<any[]>([]);
  const load = async ()=> setRows(await fetchChains(symbols));
  useEffect(()=>{ load(); },[]);
  return (
    <ScrollView style={{flex:1, padding:12}}>
      <Text style={{fontSize:36,fontWeight:"900", marginBottom:12}}>Chains (expirations)</Text>
      <View style={{flexDirection:"row", gap:8, marginBottom:12}}>
        <TextInput value={symbols} onChangeText={setSymbols} style={{flex:1, padding:10, borderWidth:1, borderColor:"#ddd", borderRadius:6}} />
        <TouchableOpacity onPress={load} style={{paddingHorizontal:14, justifyContent:"center", borderWidth:1, borderColor:"#ddd", borderRadius:6}}><Text>Load</Text></TouchableOpacity>
      </View>
      {rows.map((r,i)=>(
        <View key={i} style={{padding:16, backgroundColor:"white", borderRadius:10, marginBottom:12, shadowColor:"#0003", shadowOpacity:0.2}}>
          <Text style={{fontWeight:"900", fontSize:22}}>{r.symbol} <Text style={{color:"#6b7280"}}>(conid {r.conid})</Text></Text>
          <Text style={{marginTop:4, color:"#111827"}}>{r.expirations?.join(", ")||"—"}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

