import React from "react";
import { View, Text, ScrollView, RefreshControl, TouchableOpacity } from "react-native";
import { useFlow } from "../flow/FlowProvider";

export default function WatchlistScreen(){
  const { items: watch, refresh, ready } = useFlow("watchlist");
  const eq = watch?.equities || [];
  const op = watch?.options || [];
  return (
    <ScrollView style={{flex:1, padding:12}} refreshControl={<RefreshControl refreshing={!ready} onRefresh={refresh} />}>
      <Text style={{fontSize:36,fontWeight:"900", marginBottom:16}}>Watchlist</Text>
      <Text style={{fontSize:22,fontWeight:"800", marginBottom:8}}>Equities</Text>
      <View style={{backgroundColor:"#111827", borderRadius:10, padding:12, marginBottom:16}}>
        <Text style={{color:"white"}}>{JSON.stringify(eq, null, 2)}</Text>
      </View>
      <Text style={{fontSize:22,fontWeight:"800", marginBottom:8}}>Options</Text>
      <View style={{backgroundColor:"#111827", borderRadius:10, padding:12, marginBottom:16}}>
        <Text style={{color:"white"}}>{JSON.stringify(op, null, 2)}</Text>
      </View>
      <TouchableOpacity onPress={refresh} style={{borderWidth:1,borderColor:"#ddd", paddingVertical:8, borderRadius:6, alignSelf:"flex-start"}}>
        <Text style={{paddingHorizontal:12}}>Refresh</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

