import React from "react";
import { View, Text } from "react-native";

export default function ConfirmFilterBar(){
  return (
    <View style={{padding:12, backgroundColor:"#f7f8fa", borderBottomWidth:1, borderColor:"#eee"}}>
      <Text style={{fontWeight:"700", marginBottom:4}}>Options Filters</Text>
      <Text>Min Qty:   Multiples:  ×10   ×100   Any</Text>
    </View>
  );
}

