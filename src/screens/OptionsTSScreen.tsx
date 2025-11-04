import React from "react";
import { View, FlatList, RefreshControl, Text } from "react-native";
import { useFlow } from "../flow/FlowProvider";
import FlowItem from "../components/FlowItem";
import ConfirmFilterBar from "../components/ConfirmFilterBar";

export default function OptionsTSScreen(){
  const { items, refresh, ready } = useFlow("options_ts");
  return (
    <View style={{flex:1}}>
      <ConfirmFilterBar />
      <Text style={{fontSize:28,fontWeight:"800",paddingHorizontal:16,paddingTop:10}}>Options (live)</Text>
      <FlatList
        data={items}
        keyExtractor={(it, i)=> `${it.underlying}-${it.expiration}-${it.strike}-${it.right}-${i}`}
        renderItem={({ item }) => <FlowItem m={item} />}
        refreshControl={<RefreshControl refreshing={!ready} onRefresh={refresh} />}
      />
    </View>
  );
}

