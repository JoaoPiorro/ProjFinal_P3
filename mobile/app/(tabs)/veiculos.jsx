import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, FlatList, StyleSheet, TouchableOpacity, Modal,
  TextInput, Alert, KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../contexts/AuthContext';
import { veiculoAPI, setAuthToken } from '../../services/api';
import { Colors, Spacing, Radius, Shadow } from '../../constants/theme';

const EMPTY_FORM = { marca: '', modelo: '', matricula: '' };
const FIELDS = ['marca', 'modelo', 'matricula'];

export default function Veiculos() {
  const { token, user } = useAuth();
  const [veiculos, setVeiculos] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [saving,   setSaving]   = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const fetchVeiculos = useCallback(async () => {
    try {
      setLoading(true);
      setAuthToken(token);
      const res = await veiculoAPI.getAll();
      const meus = res.data.data.filter(v => v.id_utilizador === user?.id);
      setVeiculos(meus);
    } catch {
      Alert.alert('Erro', 'Não foi possível carregar os veículos.');
    } finally {
      setLoading(false);
    }
  }, [token, user]);

  useEffect(() => { if (token) fetchVeiculos(); }, [token, fetchVeiculos]);

  const openCreate = () => { setEditing(null); setForm(EMPTY_FORM); setModalVisible(true); };
  const openEdit = (v) => {
    setEditing(v);
    setForm({ marca: v.marca, modelo: v.modelo, matricula: v.matricula });
    setModalVisible(true);
  };

  const handleSave = async () => {
    if (!form.marca.trim() || !form.modelo.trim() || !form.matricula.trim()) {
      Alert.alert('Campos obrigatórios', 'Preenche todos os campos.');
      return;
    }
    setSaving(true);
    try {
      setAuthToken(token);
      if (editing) {
        await veiculoAPI.update(editing.id, form);
        setVeiculos(prev => prev.map(v => v.id === editing.id ? { ...v, ...form } : v));
      } else {
        const res = await veiculoAPI.create({ ...form, id_utilizador: user?.id });
        setVeiculos(prev => [...prev, res.data.data]);
      }
      setModalVisible(false);
    } catch {
      Alert.alert('Erro', 'Não foi possível guardar o veículo. Tenta novamente.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = (id) => {
    Alert.alert('Eliminar Veículo', 'Tem a certeza que pretende apagar este veículo?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Apagar', style: 'destructive',
        onPress: async () => {
          try {
            setAuthToken(token);
            await veiculoAPI.delete(id);
            setVeiculos(prev => prev.filter(v => v.id !== id));
          } catch {
            Alert.alert('Erro', 'Não foi possível apagar o veículo.');
          }
        },
      },
    ]);
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardLeft}>
        <View style={styles.carIcon}>
          <Ionicons name="car" size={22} color={Colors.primary} />
        </View>
        <View>
          <Text style={styles.cardTitle}>{item.marca} {item.modelo}</Text>
          <Text style={styles.cardSub}>{item.matricula}</Text>
          <Text style={styles.cardDate}>{new Date(item.createdAt).toLocaleDateString('pt-PT')}</Text>
        </View>
      </View>
      <View style={styles.cardActions}>
        <TouchableOpacity style={styles.editBtn} onPress={() => openEdit(item)}
          accessibilityLabel={`Editar ${item.marca} ${item.modelo}`}>
          <Ionicons name="pencil" size={16} color={Colors.primary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.deleteBtn} onPress={() => handleDelete(item.id)}
          accessibilityLabel={`Apagar ${item.marca} ${item.modelo}`}>
          <Ionicons name="trash" size={16} color={Colors.error} />
        </TouchableOpacity>
      </View>
    </View>
  );

  if (loading) {
    return (
      <SafeAreaView style={[styles.safe, { justifyContent: 'center', alignItems: 'center' }]} edges={['top']}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <View>
          <Text style={styles.pageTitle}>Os Meus Veículos</Text>
          <Text style={styles.pageCount}>{veiculos.length} veículo(s)</Text>
        </View>
        <TouchableOpacity style={styles.addBtn} onPress={openCreate} activeOpacity={0.85}>
          <Ionicons name="add" size={20} color={Colors.textLight} />
          <Text style={styles.addBtnText}>Novo</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={veiculos}
        keyExtractor={i => String(i.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>Nenhum veículo registado.</Text>}
        showsVerticalScrollIndicator={false}
      />

      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.overlay}>
          <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.modalWrap}>
            <ScrollView keyboardShouldPersistTaps="handled">
              <View style={styles.modalCard}>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>{editing ? 'Editar Veículo' : 'Novo Veículo'}</Text>
                  <TouchableOpacity onPress={() => setModalVisible(false)} accessibilityLabel="Fechar">
                    <Ionicons name="close" size={24} color={Colors.textSecondary} />
                  </TouchableOpacity>
                </View>
                {FIELDS.map(field => (
                  <React.Fragment key={field}>
                    <Text style={styles.fieldLabel}>{field.charAt(0).toUpperCase() + field.slice(1)}</Text>
                    <TextInput
                      style={styles.fieldInput}
                      value={form[field]}
                      onChangeText={t => setForm(f => ({ ...f, [field]: t }))}
                      placeholder={field === 'matricula' ? 'Ex: AB-12-CD' : `Ex: ${field === 'marca' ? 'Volkswagen' : 'Golf'}`}
                      placeholderTextColor={Colors.textSecondary}
                      autoCapitalize={field === 'matricula' ? 'characters' : 'sentences'}
                      accessibilityLabel={field}
                    />
                  </React.Fragment>
                ))}
                <View style={styles.modalBtns}>
                  <TouchableOpacity style={styles.cancelBtn} onPress={() => setModalVisible(false)} disabled={saving}>
                    <Text style={styles.cancelBtnText}>Cancelar</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.saveBtn} onPress={handleSave} disabled={saving}>
                    {saving
                      ? <ActivityIndicator size="small" color={Colors.textLight} />
                      : <Text style={styles.saveBtnText}>{editing ? 'Guardar' : 'Registar'}</Text>}
                  </TouchableOpacity>
                </View>
              </View>
            </ScrollView>
          </KeyboardAvoidingView>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: Colors.surface, paddingHorizontal: Spacing.md, paddingVertical: Spacing.md, borderBottomWidth: 1, borderBottomColor: Colors.border },
  pageTitle: { fontSize: 18, fontWeight: '700', color: Colors.textPrimary },
  pageCount: { fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
  addBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.primary, borderRadius: Radius.sm, paddingHorizontal: 14, paddingVertical: 8, gap: 4 },
  addBtnText: { color: Colors.textLight, fontWeight: '700', fontSize: 14 },
  list: { padding: Spacing.md, gap: Spacing.sm },
  card: { backgroundColor: Colors.surface, borderRadius: Radius.md, padding: Spacing.md, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', ...Shadow.sm },
  cardLeft: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, flex: 1 },
  carIcon: { width: 44, height: 44, borderRadius: 12, backgroundColor: Colors.primary + '12', justifyContent: 'center', alignItems: 'center' },
  cardTitle: { fontSize: 14, fontWeight: '700', color: Colors.textPrimary },
  cardSub: { fontSize: 13, color: Colors.textSecondary, marginTop: 1 },
  cardDate: { fontSize: 11, color: Colors.textSecondary, marginTop: 2 },
  cardActions: { flexDirection: 'row', gap: 8 },
  editBtn: { width: 34, height: 34, borderRadius: 8, backgroundColor: Colors.primary + '12', justifyContent: 'center', alignItems: 'center' },
  deleteBtn: { width: 34, height: 34, borderRadius: 8, backgroundColor: Colors.error + '12', justifyContent: 'center', alignItems: 'center' },
  empty: { textAlign: 'center', color: Colors.textSecondary, marginTop: 60, fontSize: 14 },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  modalWrap: { maxHeight: '90%' },
  modalCard: { backgroundColor: Colors.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: Spacing.lg, paddingBottom: Spacing.xxl },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.lg },
  modalTitle: { fontSize: 18, fontWeight: '700', color: Colors.textPrimary },
  fieldLabel: { fontSize: 13, fontWeight: '600', color: Colors.textPrimary, marginBottom: 6, marginTop: Spacing.sm },
  fieldInput: { borderWidth: 1, borderColor: Colors.border, borderRadius: 10, height: 46, paddingHorizontal: Spacing.sm, fontSize: 15, color: Colors.textPrimary, backgroundColor: '#fafafa' },
  modalBtns: { flexDirection: 'row', gap: Spacing.sm, marginTop: Spacing.lg },
  cancelBtn: { flex: 1, height: 46, borderRadius: 10, borderWidth: 1, borderColor: Colors.border, justifyContent: 'center', alignItems: 'center' },
  cancelBtnText: { fontSize: 15, color: Colors.textSecondary, fontWeight: '600' },
  saveBtn: { flex: 1, height: 46, borderRadius: 10, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center' },
  saveBtnText: { fontSize: 15, color: Colors.textLight, fontWeight: '700' },
});
