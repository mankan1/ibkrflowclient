import React from "react";
import { View, FlatList, RefreshControl, Text } from "react-native";
import { useFlow } from "../flow/FlowProvider";
import FlowItem from "../components/FlowItem";
import BlockFilterBar from "../components/BlockFilterBar";

export default function EquityTSScreen(){
  const { items, refresh, ready } = useFlow("equity_ts");
  return (
    <View style={{flex:1}}>
      <BlockFilterBar />
      <Text style={{fontSize:28,fontWeight:"800",paddingHorizontal:16,paddingTop:10}}>Equities (live)</Text>
      <FlatList
        data={items}
        keyExtractor={(it)=> it.symbol}
        renderItem={({ item }) => <FlowItem m={item} />}
        refreshControl={<RefreshControl refreshing={!ready} onRefresh={refresh} />}
      />
    </View>
  );
}

