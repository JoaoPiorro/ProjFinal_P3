import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  ScrollView, Alert, KeyboardAvoidingView, Platform, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useAuth } from '../../contexts/AuthContext';
import { userAPI, setAuthToken } from '../../services/api';
import { Colors, Spacing, Radius, Shadow } from '../../constants/theme';

export default function Perfil() {
  const { user, setUser, token, logout } = useAuth();
  const router = useRouter();
  const [form,   setForm]   = useState({ nome: '', email: '', telefone: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) setForm({ nome: user.nome || '', email: user.email || '', telefone: user.telefone || '' });
  }, [user]);

  const handleSave = async () => {
    if (!form.nome.trim()) { Alert.alert('Campo obrigatório', 'O nome não pode estar vazio.'); return; }
    setSaving(true);
    try {
      setAuthToken(token);
      const res = await userAPI.update(user.id, { nome: form.nome, telefone: form.telefone });
      const updatedUser = { ...user, nome: form.nome, telefone: form.telefone, ...res.data.data };
      setUser(updatedUser);
      Alert.alert('✓ Perfil atualizado', 'As alterações foram guardadas com sucesso.');
    } catch {
      Alert.alert('Erro', 'Não foi possível guardar as alterações. Tenta novamente.');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    Alert.alert('Terminar Sessão', 'Tens a certeza que queres sair?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Sair', style: 'destructive',
        onPress: async () => { await logout(); router.replace('/login'); },
      },
    ]);
  };

  const inicial = form.nome?.charAt(0).toUpperCase() || 'U';

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.pageTitle}>Perfil</Text>
      </View>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

          <View style={styles.avatarSection}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{inicial}</Text>
            </View>
            <Text style={styles.userName}>{form.nome || 'Utilizador'}</Text>
            <View style={styles.badge}><Text style={styles.badgeText}>Cliente</Text></View>
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Informações da Conta</Text>

            <Text style={styles.label}>Nome Completo</Text>
            <View style={styles.inputRow}>
              <Ionicons name="person-outline" size={18} color={Colors.textSecondary} style={{ marginRight: 8 }} />
              <TextInput style={styles.input} value={form.nome}
                onChangeText={t => setForm(f => ({ ...f, nome: t }))}
                autoCapitalize="words" placeholderTextColor={Colors.textSecondary}
                accessibilityLabel="Nome completo" />
            </View>

            <Text style={[styles.label, { marginTop: Spacing.md }]}>Email</Text>
            <View style={[styles.inputRow, styles.disabledInput]}>
              <Ionicons name="mail-outline" size={18} color={Colors.textSecondary} style={{ marginRight: 8 }} />
              <TextInput style={[styles.input, { color: Colors.textSecondary }]}
                value={form.email} editable={false} accessibilityLabel="Email — não editável" />
              <Ionicons name="lock-closed" size={14} color={Colors.textSecondary} />
            </View>
            <Text style={styles.helperText}>O email não pode ser alterado.</Text>

            <Text style={[styles.label, { marginTop: Spacing.md }]}>Telefone</Text>
            <View style={styles.inputRow}>
              <Ionicons name="call-outline" size={18} color={Colors.textSecondary} style={{ marginRight: 8 }} />
              <TextInput style={styles.input} value={form.telefone}
                onChangeText={t => setForm(f => ({ ...f, telefone: t }))}
                keyboardType="phone-pad" placeholderTextColor={Colors.textSecondary}
                placeholder="912 345 678" accessibilityLabel="Telefone" />
            </View>

            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}
              activeOpacity={0.85} disabled={saving} accessibilityLabel="Guardar alterações do perfil">
              {saving
                ? <ActivityIndicator size="small" color={Colors.textLight} />
                : <><Ionicons name="checkmark-circle-outline" size={18} color={Colors.textLight} />
                    <Text style={styles.saveBtnText}>Guardar Alterações</Text></>
              }
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}
            activeOpacity={0.85} accessibilityLabel="Terminar sessão">
            <Ionicons name="log-out-outline" size={20} color={Colors.error} />
            <Text style={styles.logoutText}>Terminar Sessão</Text>
          </TouchableOpacity>

          <View style={{ height: Spacing.xl }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  header: { backgroundColor: Colors.surface, paddingHorizontal: Spacing.md, paddingVertical: Spacing.md, borderBottomWidth: 1, borderBottomColor: Colors.border },
  pageTitle: { fontSize: 18, fontWeight: '700', color: Colors.textPrimary },
  scroll: { padding: Spacing.md },
  avatarSection: { alignItems: 'center', paddingVertical: Spacing.xl },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center', marginBottom: Spacing.sm, ...Shadow.md },
  avatarText: { color: Colors.textLight, fontSize: 32, fontWeight: '700' },
  userName: { fontSize: 20, fontWeight: '700', color: Colors.textPrimary },
  badge: { marginTop: 4, backgroundColor: '#e8f4fd', borderRadius: Radius.full, paddingHorizontal: 12, paddingVertical: 3 },
  badgeText: { fontSize: 12, fontWeight: '600', color: Colors.primary },
  card: { backgroundColor: Colors.surface, borderRadius: Radius.md, padding: Spacing.lg, ...Shadow.sm, marginBottom: Spacing.md },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: Colors.textSecondary, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: Spacing.md },
  label: { fontSize: 13, fontWeight: '600', color: Colors.textPrimary, marginBottom: 6 },
  inputRow: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: Colors.border, borderRadius: 10, paddingHorizontal: Spacing.sm, backgroundColor: '#fafafa', height: 48 },
  disabledInput: { backgroundColor: '#f0f0f0' },
  input: { flex: 1, fontSize: 15, color: Colors.textPrimary },
  helperText: { fontSize: 11, color: Colors.textSecondary, marginTop: 4 },
  saveBtn: { marginTop: Spacing.lg, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: Colors.primary, borderRadius: 10, height: 50, ...Shadow.sm },
  saveBtnText: { color: Colors.textLight, fontSize: 16, fontWeight: '700' },
  logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: Colors.surface, borderRadius: Radius.md, height: 50, borderWidth: 1, borderColor: Colors.error + '40', ...Shadow.sm },
  logoutText: { color: Colors.error, fontSize: 15, fontWeight: '600' },
});
