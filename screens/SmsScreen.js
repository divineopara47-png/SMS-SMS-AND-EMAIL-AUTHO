import * as SMS from 'expo-sms';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function SmsScreen() {
  const contact = {
    name: 'Ikenna Opara',      
    phone: '123-456-7890',      
  };

  const sendSmsHandler = async () => {
    const { result } = await SMS.sendSMSAsync(
      [contact.phone],          // recipients array
      `Hi, my contact info:\nName: ${contact.name}\nPhone: ${contact.phone}`
    );

    if (result === SMS.SMSResult.SENT) {
      Alert.alert('Success', 'SMS sent successfully!');
    } else {
      Alert.alert('Cancelled', 'SMS was not sent.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>SMS Screen</Text>
      <Text style={styles.info}>
        Name: {contact.name}{'\n'}Phone: {contact.phone}
      </Text>
      <TouchableOpacity style={styles.button} onPress={sendSmsHandler}>
        <Text style={styles.buttonText}>Send SMS</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  info: { fontSize: 16, marginBottom: 30, textAlign: 'center' },
  button: { backgroundColor: '#6200ee', padding: 15, borderRadius: 8 },
  buttonText: { color: '#fff', fontSize: 18 },
});