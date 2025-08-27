import { Image, View, SafeAreaView} from "react-native";
import { useState } from "react";

import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { styles } from "./styles";

export function Home() {
  const [password, setPassword] = useState("");

  return (
    <View style={styles.container}>
      {/* Logo */}
      <Image source={require("@/assets/logo.png")} style={styles.logo} />


      <View style = { styles.form}>
        {/* Usuário */}
        <Input placeholder="Usuário" placeholderTextColor={"#333333"}/>

        {/* Senha */}
        <SafeAreaView>
          <Input
            placeholder="Digite sua senha"
            value={password}
            onChangeText={setPassword}
            placeholderTextColor={"#333333"}
            secureTextEntry={true} // senha oculta
          />
        </SafeAreaView>

      {/* Botão */}
        <Button
          title="Entrar"
          // onPress={() => console.log("Usuário entrou")}
        />
    </View>

      </View>



  );
}
