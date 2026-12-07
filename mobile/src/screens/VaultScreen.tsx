import { StyleSheet, Text, View } from 'react-native';

export function WalletScreen() {
  return (
    <View testID="vault-screen" style={styles.container}>
      <Text style={styles.title}>Vault</Text>
      <Text>Placeholder vault tab — see #996/#997 for implementation.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 20, fontWeight: '600', marginBottom: 8 },
});
