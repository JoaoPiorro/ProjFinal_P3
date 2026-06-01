import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, FlatList, StyleSheet, TouchableOpacity, Modal,
  TextInput, Alert, KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../contexts/AuthContext';
import { pedidoAPI, veiculoAPI, servicoAPI, setAuthToken } from '../../services/api';
import { Colors, Spacing, Radius, Shadow } from '../../constants/theme';

const ESTADO_COR   = { pendente: Colors.pendente,   em_progresso: Colors.emProgresso,   concluido: Colors.concluido   };
const ESTADO_BG    = { pendente: Colors.pendenteBg, em_progresso: Colors.emProgressoBg, concluido: Colors.concluidoBg };
const ESTADO_LABEL = { pendente: 'Pendente',        em_progresso: 'Em Progresso',       concluido: 'Concluído'        };

export default function Pedidos() {
  const { token, user } = useAuth();
  const [pedidos,  setPedidos]  = useState([]);
  const [veiculos, setVeiculos] = useState([]);
  const [servicos, setServicos] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [saving,   setSaving]   = useState(false);
  const [modalVisible,      setModalVisible]      = useState(false);
  const [selectedVeiculo,   setSelectedVeiculo]   = useState('');
  const [selectedServico,   setSelectedServico]   = useState('');
  const [descricao,         setDescricao]         = useState('');
  const [showVeiculoPicker, setShowVeiculoPicker] = useState(false);
  const [showServicoPicker, setShowServicoPicker] = useState(false);

  const fetchDados = useCallback(async () => {
    try {
      setLoading(true);
      setAuthToken(token);
      const [pedRes, veiRes, serRes] = await Promise.all([
        pedidoAPI.getAll(),
        veiculoAPI.getAll(),
        servicoAPI.getAll(),
      ]);
      setPedidos(pedRes.data.data.filter(p => p.id_utilizador === user?.id));
      setVeiculos(veiRes.data.data.filter(v => v.id_utilizador === user?.id));
      setServicos(serRes.data.data);
    } catch {
      Alert.alert('Erro', 'Não foi possível carregar os dados.');
    } finally {
      setLoading(false);
    }
  }, [token, user]);

  useEffect(() => { if (token) fetchDados(); }, [token, fetchDados]);

  const openCreate = () => {
    setSelectedVeiculo(''); setSelectedServico(''); setDescricao('');
    setShowVeiculoPicker(false); setShowServicoPicker(false);
    setModalVisible(true);
  };

  const handleSubmit = async () => {
    if (!selectedVeiculo) { Alert.alert('Campo obrigatório', 'Por favor selecione um veículo.'); return; }
    setSaving(true);
    try {
      setAuthToken(token);
      await pedidoAPI.create({ id_utilizador: user?.id, id_veiculo: Number(selectedVeiculo), descricao, estado: 'pendente' });
      setModalVisible(false);
      Alert.alert('✓ Pedido submetido!', 'O seu pedido foi registado com sucesso.');
      fetchDados();
    } catch {
      Alert.alert('Erro', 'Não foi possível submeter o pedido. Tenta novamente.');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = (id) => {
    Alert.alert('Cancelar Pedido', 'Tem a certeza que pretende cancelar este pedido?', [
      { text: 'Não', style: 'cancel' },
      {
        text: 'Sim, cancelar', style: 'destructive',
        onPress: async () => {
          try {
            setAuthToken(token);
            await pedidoAPI.delete(id);
            setPedidos(prev => prev.filter(p => p.id !== id));
          } catch {
            Alert.alert('Erro', 'Não foi possível cancelar o pedido.');
          }
        },
      },
    ]);
  };

  const veiculoLabel = veiculos.find(v => String(v.id) === selectedVeiculo);
  const servicoLabel = servicos.find(s => String(s.id) === selectedServico);

  const renderItem = ({ item }) => {
    const estado = item.estado;
    return (
      <View style={styles.card}>
        <View style={styles.cardRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardVeiculo}>
              {item.veiculo ? `${item.veiculo.marca} ${item.veiculo.modelo}` : '—'}
              {item.veiculo?.matricula ? ` • ${item.veiculo.matricula}` : ''}
            </Text>
            <Text style={styles.cardDesc} numberOfLines={2}>{item.descricao || '—'}</Text>
            <Text style={styles.cardDate}>{new Date(item.createdAt).toLocaleDateString('pt-PT')}</Text>
          </View>
          <View style={[styles.estadoBadge, { backgroundColor: ESTADO_BG[estado] }]}>
            <Text style={[styles.estadoText, { color: ESTADO_COR[estado] }]}>{ESTADO_LABEL[estado]}</Text>
          </View>
        </View>
        {estado !== 'concluido' && (
          <TouchableOpacity style={styles.cancelBtn} onPress={() => handleCancel(item.id)}
            accessibilityLabel={`Cancelar pedido ${item.id}`}>
            <Text style={styles.cancelBtnText}>Cancelar Pedido</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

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
          <Text style={styles.pageTitle}>Os Meus Pedidos</Text>
          <Text style={styles.pageCount}>{pedidos.length} pedido(s)</Text>
        </View>
        <TouchableOpacity style={styles.addBtn} onPress={openCreate} activeOpacity={0.85}>
          <Ionicons name="add" size={20} color={Colors.textLight} />
          <Text style={styles.addBtnText}>Novo</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={pedidos}
        keyExtractor={i => String(i.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>Nenhum pedido registado.</Text>}
        showsVerticalScrollIndicator={false}
      />

      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.overlay}>
          <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.modalWrap}>
            <ScrollView keyboardShouldPersistTaps="handled">
              <View style={styles.modalCard}>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>Novo Pedido de Serviço</Text>
                  <TouchableOpacity onPress={() => setModalVisible(false)} accessibilityLabel="Fechar modal">
                    <Ionicons name="close" size={24} color={Colors.textSecondary} />
                  </TouchableOpacity>
                </View>

                <Text style={styles.fieldLabel}>Veículo *</Text>
                <TouchableOpacity style={styles.pickerBtn} accessibilityLabel="Selecionar veículo"
                  onPress={() => { setShowVeiculoPicker(!showVeiculoPicker); setShowServicoPicker(false); }}>
                  <Text style={[styles.pickerText, !veiculoLabel && { color: Colors.textSecondary }]}>
                    {veiculoLabel ? `${veiculoLabel.marca} ${veiculoLabel.modelo} — ${veiculoLabel.matricula}`
                      : veiculos.length === 0 ? 'Não tem veículos registados' : 'Selecione um veículo'}
                  </Text>
                  <Ionicons name={showVeiculoPicker ? 'chevron-up' : 'chevron-down'} size={18} color={Colors.textSecondary} />
                </TouchableOpacity>
                {showVeiculoPicker && (
                  <View style={styles.pickerList}>
                    {veiculos.map(v => (
                      <TouchableOpacity key={v.id} style={styles.pickerItem}
                        onPress={() => { setSelectedVeiculo(String(v.id)); setShowVeiculoPicker(false); }}>
                        <Text style={styles.pickerItemText}>{v.marca} {v.modelo} — {v.matricula}</Text>
                        {selectedVeiculo === String(v.id) && <Ionicons name="checkmark" size={16} color={Colors.primary} />}
                      </TouchableOpacity>
                    ))}
                  </View>
                )}

                <Text style={[styles.fieldLabel, { marginTop: Spacing.md }]}>Serviço Pretendido</Text>
                <TouchableOpacity style={styles.pickerBtn} accessibilityLabel="Selecionar serviço"
                  onPress={() => { setShowServicoPicker(!showServicoPicker); setShowVeiculoPicker(false); }}>
                  <Text style={[styles.pickerText, !servicoLabel && { color: Colors.textSecondary }]}>
                    {servicoLabel ? `${servicoLabel.nome} — ${Number(servicoLabel.preco).toFixed(2)} €` : 'Nenhum / Outro'}
                  </Text>
                  <Ionicons name={showServicoPicker ? 'chevron-up' : 'chevron-down'} size={18} color={Colors.textSecondary} />
                </TouchableOpacity>
                {showServicoPicker && (
                  <View style={styles.pickerList}>
                    <TouchableOpacity style={styles.pickerItem} onPress={() => { setSelectedServico(''); setShowServicoPicker(false); }}>
                      <Text style={styles.pickerItemText}>— Nenhum / Outro —</Text>
                    </TouchableOpacity>
                    {servicos.map(s => (
                      <TouchableOpacity key={s.id} style={styles.pickerItem}
                        onPress={() => { setSelectedServico(String(s.id)); setShowServicoPicker(false); }}>
                        <Text style={styles.pickerItemText}>{s.nome} — {Number(s.preco).toFixed(2)} €</Text>
                        {selectedServico === String(s.id) && <Ionicons name="checkmark" size={16} color={Colors.primary} />}
                      </TouchableOpacity>
                    ))}
                  </View>
                )}

                {servicoLabel && (
                  <View style={styles.infoBox}>
                    <Text style={styles.infoBoxText}>
                      <Text style={{ fontWeight: '700' }}>{servicoLabel.nome}</Text>: {servicoLabel.descricao}
                      {'\n'}Preço estimado: <Text style={{ fontWeight: '700' }}>{Number(servicoLabel.preco).toFixed(2)} €</Text>
                    </Text>
                  </View>
                )}

                <Text style={[styles.fieldLabel, { marginTop: Spacing.md }]}>Descrição / Sintomas</Text>
                <TextInput
                  style={[styles.fieldInput, { height: 80, textAlignVertical: 'top', paddingTop: 8 }]}
                  value={descricao} onChangeText={setDescricao}
                  placeholder="Ex: O carro faz barulho ao travar..."
                  placeholderTextColor={Colors.textSecondary}
                  multiline accessibilityLabel="Descrição ou sintomas"
                />

                <View style={styles.modalBtns}>
                  <TouchableOpacity style={styles.cancelModalBtn} onPress={() => setModalVisible(false)} disabled={saving}>
                    <Text style={styles.cancelModalText}>Cancelar</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.saveBtn} onPress={handleSubmit} disabled={saving}>
                    {saving ? <ActivityIndicator size="small" color={Colors.textLight} />
                      : <Text style={styles.saveBtnText}>Submeter</Text>}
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
  card: { backgroundColor: Colors.surface, borderRadius: Radius.md, padding: Spacing.md, ...Shadow.sm },
  cardRow: { flexDirection: 'row', gap: Spacing.sm, alignItems: 'flex-start' },
  cardVeiculo: { fontSize: 14, fontWeight: '700', color: Colors.textPrimary },
  cardDesc: { fontSize: 12, color: Colors.textSecondary, marginTop: 2, lineHeight: 16 },
  cardDate: { fontSize: 11, color: Colors.textSecondary, marginTop: 4 },
  estadoBadge: { borderRadius: Radius.full, paddingHorizontal: 10, paddingVertical: 4, alignSelf: 'flex-start' },
  estadoText: { fontSize: 11, fontWeight: '700' },
  cancelBtn: { marginTop: Spacing.sm, borderWidth: 1, borderColor: Colors.error, borderRadius: 8, paddingVertical: 7, alignItems: 'center' },
  cancelBtnText: { color: Colors.error, fontSize: 13, fontWeight: '600' },
  empty: { textAlign: 'center', color: Colors.textSecondary, marginTop: 60, fontSize: 14 },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  modalWrap: { maxHeight: '92%' },
  modalCard: { backgroundColor: Colors.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: Spacing.lg, paddingBottom: 40 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.lg },
  modalTitle: { fontSize: 18, fontWeight: '700', color: Colors.textPrimary },
  fieldLabel: { fontSize: 13, fontWeight: '600', color: Colors.textPrimary, marginBottom: 6 },
  fieldInput: { borderWidth: 1, borderColor: Colors.border, borderRadius: 10, height: 46, paddingHorizontal: Spacing.sm, fontSize: 15, color: Colors.textPrimary, backgroundColor: '#fafafa' },
  pickerBtn: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: Colors.border, borderRadius: 10, height: 46, paddingHorizontal: Spacing.sm, backgroundColor: '#fafafa' },
  pickerText: { fontSize: 14, color: Colors.textPrimary, flex: 1 },
  pickerList: { borderWidth: 1, borderColor: Colors.border, borderRadius: 10, marginTop: 4, backgroundColor: Colors.surface, overflow: 'hidden' },
  pickerItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: Spacing.sm, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: Colors.border },
  pickerItemText: { fontSize: 13, color: Colors.textPrimary },
  infoBox: { backgroundColor: Colors.emProgressoBg, borderRadius: 8, padding: Spacing.sm, marginTop: Spacing.sm },
  infoBoxText: { fontSize: 12, color: Colors.emProgresso, lineHeight: 18 },
  modalBtns: { flexDirection: 'row', gap: Spacing.sm, marginTop: Spacing.lg },
  cancelModalBtn: { flex: 1, height: 46, borderRadius: 10, borderWidth: 1, borderColor: Colors.border, justifyContent: 'center', alignItems: 'center' },
  cancelModalText: { fontSize: 15, color: Colors.textSecondary, fontWeight: '600' },
  saveBtn: { flex: 1, height: 46, borderRadius: 10, backgroundColor: Colors.primary, justifyContent: 'center', alignItems: 'center' },
  saveBtnText: { fontSize: 15, color: Colors.textLight, fontWeight: '700' },
});
