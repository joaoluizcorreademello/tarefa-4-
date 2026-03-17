import React, {useState} from "react";
import {View, Text, TextInput, Button, FlatList} from "react-native";
import productController from "../controller/productController";

export default function ProductView(){

  const [name,setName] = useState("");
  const [list,setList] = useState([]);

  function add(){

    const result = productController.addProduct(name);

    if(result.error){
      alert(result.error);
      return;
    }

    setList(productController.getProducts());
    setName("");
  }

  return(

    <View style={{padding:20}}>

      <Text style={{fontSize:22}}>Lista de Produtos</Text>

      <TextInput
        placeholder="Digite o nome"
        value={name}
        onChangeText={setName}
        style={{borderWidth:1,marginTop:10,padding:8}}
      />

      <Button title="Adicionar" onPress={add}/>

      <FlatList
        data={list}
        keyExtractor={(item)=>item.id.toString()}
        renderItem={({item})=>(
          <Text style={{marginTop:10}}>
            {item.name}
          </Text>
        )}
      />

    </View>

  );
}