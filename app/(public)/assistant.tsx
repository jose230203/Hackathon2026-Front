import { StyleSheet, Text, View, Button, ActivityIndicator, ScrollView } from 'react-native';
import { useAssistant } from '../../src/presentation/hooks/useAssistant';

export default function AssistantScreen() {
  const { messages, loading, handleSend } = useAssistant();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🤖 Consulta Médica Comunitaria</Text>
      
      <ScrollView style={styles.chatArea}>
        {messages.map((msg) => (
          <Text key={msg.id} style={msg.role === 'user' ? styles.userText : styles.aiText}>
            {msg.role === 'user' ? 'Paciente: ' : 'Asistente: '} {msg.content}
          </Text>
        ))}
        {loading && <ActivityIndicator size="small" color="#10B981" />}
      </ScrollView>

      <Button 
        title="Simular Consulta Síntomas" 
        color="#10B981" 
        onPress={() => handleSend("Tengo fiebre persistente desde hace 2 días")} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB', padding: 20, paddingTop: 50 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#111827', marginBottom: 20, textAlign: 'center' },
  chatArea: { flex: 1, marginVertical: 10 },
  userText: { alignSelf: 'flex-end', backgroundColor: '#D1FAE5', padding: 10, borderRadius: 8, marginVertical: 4 },
  aiText: { alignSelf: 'flex-start', backgroundColor: '#E5E7EB', padding: 10, borderRadius: 8, marginVertical: 4 },
});