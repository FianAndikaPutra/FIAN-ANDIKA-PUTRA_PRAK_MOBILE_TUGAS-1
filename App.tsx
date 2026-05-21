import React, { useState, useCallback } from 'react';
import {
  View, StyleSheet, Alert, Text,
  SafeAreaView, KeyboardAvoidingView,
  Platform, StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient'; // atau pakai View biasa
import Card from './src/components/Card';
import CustomButton from './src/components/CustomButton';
import CustomInput from './src/components/CustomInput';

export default function App() {
  const [nama, setNama] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = useCallback(() => {
    if (!nama.trim() || !password.trim()) {
      Alert.alert('Input Tidak Lengkap', 'Nama dan password wajib diisi.');
      return;
    }
    Alert.alert('Login Berhasil 🎉', `Selamat datang, ${nama}!`);
  }, [nama, password]);

  const handleRegister = useCallback(() => {
    Alert.alert('Menu Register');
  }, []);

  const handleDelete = useCallback(() => {
    Alert.alert('Konfirmasi', 'Yakin ingin menghapus data?', [
      { text: 'Batal', style: 'cancel' },
      { text: 'Hapus', style: 'destructive',
        onPress: () => Alert.alert('Data berhasil dihapus') },
    ]);
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.titleArea}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>WELCOME BACK</Text>
          </View>
          <Text style={styles.title}>React Native Login</Text>
          <Text style={styles.subtitle}>Masuk untuk melanjutkan</Text>
        </View>

        <Card>
          <CustomInput
            label="Nama"
            placeholder="Masukkan nama"
            value={nama}
            onChangeText={setNama}
          />
          <CustomInput
            label="Password"
            placeholder="Masukkan password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <CustomButton title="Login" onPress={handleLogin} />

          <View style={styles.divider} />

          <View style={styles.rowButtons}>
            <View style={{ flex: 1 }}>
              <CustomButton title="Register" variant="secondary" onPress={handleRegister} />
            </View>
            <View style={{ width: 10 }} />
            <View style={{ flex: 1 }}>
              <CustomButton title="Delete" variant="danger" onPress={handleDelete} />
            </View>
          </View>
        </Card>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0f0f1a',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    backgroundColor: '#0d1525',
  },
  titleArea: {
    alignItems: 'center',
    marginBottom: 28,
  },
  badge: {
    backgroundColor: 'rgba(139, 92, 246, 0.12)',
    borderWidth: 0.5,
    borderColor: 'rgba(139, 92, 246, 0.35)',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 5,
    marginBottom: 12,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 3,
    color: 'rgba(167, 139, 250, 0.9)',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    textAlign: 'center',
    color: '#fff',
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.35)',
    marginTop: 5,
    fontWeight: '300',
  },
  divider: {
    height: 0.5,
    backgroundColor: 'rgba(255,255,255,0.08)',
    marginVertical: 12,
  },
  rowButtons: {
    flexDirection: 'row',
  },
});