import * as MailComposer from 'expo-mail-composer';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function EmailScreen() {
  const contact = {
    name:  'Ikenna Opara',          
    email: 'ikennaopara37@gmail.com',   
  };

  const sendEmailHandler = async () => {
    const mail = await MailComposer.composeAsync({
      recipients: [contact.email],
      subject:    'My Contact Info',
      body:       `Name: ${contact.name}\nEmail: ${contact.email}`,
    });

    // MailComposer always resolves to { status: 'sent' | 'cancelled' }
    if (mail.status === 'sent') {
      Alert.alert('Success', 'Email sent successfully!');
    } else {
      Alert.alert('Cancelled', 'Email was not sent.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Email Screen</Text>
      <Text style={styles.info}>
        Name: {contact.name}{'\n'}Email: {contact.email}
      </Text>
      <TouchableOpacity style={styles.button} onPress={sendEmailHandler}>
        <Text style={styles.buttonText}>Send Email</Text>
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