import { View, Text, Button, ScrollView } from 'react-native';


export default function HomeScreen({ navigation }) {

    const alunos = [
        { id: 1, nome: "Eloá", idade: 16, curso: "DES", cidade: "Rosário" },
        { id: 2, nome: "Laura", idade: 17, curso: "DES", cidade: "Maneriba" },
        { id: 3, nome: "Eduarda", idade: 16, curso: "DES", cidade: "Joinville" },
    ];

    return (
        <ScrollView contentContainerStyle={{ padding: 20 }}>
            <Text style={{ fontSize: 20, marginBottom: 10 }}>
                Lista de Alunos:
            </Text>

            {alunos.map((aluno) => (
                <View key={aluno.id} style={{ marginBottom: 10 }}>
                    <Button
                        title={aluno.nome}
                        onPress={() =>
                            navigation.navigate('Detalhes', { aluno })
                        }
                    />
                </View>
        ))}
        </ScrollView>
    );
}
