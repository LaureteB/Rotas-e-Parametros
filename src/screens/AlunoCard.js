import react from "react";
import { View, Text, Button } from "react-native";
import { useState } from "react";

export default function AlunoCard({aluno}){
        const [dados, setDados] = useState(aluno);
        console.log(aluno);

return(
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>Nome: {dados.nome}</Text>
                <Text>Idade: {dados.idade}</Text>
                <Text>Curso: {dados.curso}</Text>
                <Text>Cidade: {dados.cidade}</Text>
                <Text>{dados.idade >= 18? "Maior de idade": "Menor de idade"}</Text>
                <Button style={{padding: 100}} title="Mudar Curso"
                onPress={() => setDados({ ...dados, curso: "ADS" })}
                /><Button title="Voltar Curso"
                onPress={() => setDados({ ...dados, curso: "TEC" })}
                />
            </View>
)}