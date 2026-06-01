import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator, Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Shadow } from '../constants/theme';

export default function Register() {
  const [form, setForm] = useState({ nome: '', email: '', password: '', telefone: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async () => {
    if (!form.nome.trim() || !form.email.trim() || !form.password.trim()) {
      Alert.alert('Campos obrigatórios', 'Nome, email e password são obrigatórios.');
      return;
    }
    setLoading(true);
    try {
      Alert.alert('Conta criada!', 'Registo efetuado com sucesso. Podes fazer login.', [
        { text: 'OK', onPress: () => router.replace('/login') },
      ]);
    } catch {
      Alert.alert('Erro', 'Não foi possível criar a conta. Tenta novamente.');
    } finally {
      setLoading(false);
    }
  };

  const set = (key) => (val) => setForm((f) => ({ ...f, [key]: val }));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={Colors.textLight} />
        </TouchableOpacity>
        <View style={styles.iconWrap}>
          <Ionicons name="person-add" size={30} color={Colors.textLight} />
        </View>
        <Text style={styles.title}>Criar Conta</Text>
        <Text style={styles.subtitle}>Oficina ProP3</Text>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.formWrapper}
      >
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <View style={styles.card}>
            <Field label="Nome Completo" icon="person-outline">
              <TextInput
                style={styles.input}
                value={form.nome}
                onChangeText={set('nome')}
                autoCapitalize="words"
                placeholderTextColor={Colors.textSecondary}
                placeholder="João Silva"
              />
            </Field>

            <Field label="Email" icon="mail-outline">
              <TextInput
                style={styles.input}
                value={form.email}
                onChangeText={set('email')}
                keyboardType="email-address"
                autoCapitalize="none"
                placeholderTextColor={Colors.textSecondary}
                placeholder="email@exemplo.com"
              />
            </Field>

            <Field label="Telefone (opcional)" icon="call-outline">
              <TextInput
                style={styles.input}
                value={form.telefone}
                onChangeText={set('telefone')}
                keyboardType="phone-pad"
                placeholderTextColor={Colors.textSecondary}
                placeholder="912 345 678"
              />
            </Field>

            <Text style={[styles.label, { marginTop: Spacing.md }]}>Password</Text>
            <View style={styles.inputRow}>
              <Ionicons name="lock-closed-outline" size={18} color={Colors.textSecondary} style={{ marginRight: 8 }} />
              <TextInput
                style={[styles.input, { flex: 1 }]}
                value={form.password}
                onChangeText={set('password')}
                secureTextEntry={!showPassword}
                placeholderTextColor={Colors.textSecondary}
                placeholder="••••••••"
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={{ padding: 4 }}>
                <Ionicons name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={20} color={Colors.textSecondary} />
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.btn} onPress={handleRegister} disabled={loading} activeOpacity={0.85}>
              {loading
                ? <ActivityIndicator color={Colors.textLight} />
                : <Text style={styles.btnText}>Criar Conta</Text>}
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.back()} style={styles.linkRow}>
              <Text style={[styles.linkText, { color: Colors.accent, fontWeight: '600' }]}>
                ← Já tenho conta
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

function Field({ label, icon, children }) {
  return (
    <>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputRow}>
        <Ionicons name={icon} size={18} color={Colors.textSecondary} style={{ marginRight: 8 }} />
        {children}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.primary },
  header: { alignItems: 'center', paddingTop: 60, paddingBottom: Spacing.xl },
  backBtn: { position: 'absolute', top: 60, left: Spacing.lg, padding: 8 },
  iconWrap: { width: 60, height: 60, borderRadius: 30, backgroundColor: 'rgba(255,255,255,0.15)', justifyContent: 'center', alignItems: 'center', marginBottom: Spacing.sm },
  title: { color: Colors.textLight, fontSize: 24, fontWeight: '700' },
  subtitle: { color: 'rgba(255,255,255,0.7)', fontSize: 13, marginTop: 2 },
  formWrapper: { flex: 1, backgroundColor: Colors.background, borderTopLeftRadius: 28, borderTopRightRadius: 28 },
  scroll: { padding: Spacing.lg, paddingTop: Spacing.xl },
  card: { backgroundColor: Colors.surface, borderRadius: 16, padding: Spacing.lg, ...Shadow.md },
  label: { fontSize: 13, fontWeight: '600', color: Colors.textPrimary, marginBottom: 6, marginTop: Spacing.sm },
  inputRow: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: Colors.border, borderRadius: 10, paddingHorizontal: Spacing.sm, backgroundColor: '#fafafa', height: 48 },
  input: { flex: 1, fontSize: 15, color: Colors.textPrimary },
  btn: { marginTop: Spacing.lg, backgroundColor: Colors.primary, borderRadius: 10, height: 50, justifyContent: 'center', alignItems: 'center', ...Shadow.sm },
  btnText: { color: Colors.textLight, fontSize: 16, fontWeight: '700' },
  linkRow: { alignItems: 'center', marginTop: Spacing.md },
  linkText: { fontSize: 14, color: Colors.textSecondary },
});
