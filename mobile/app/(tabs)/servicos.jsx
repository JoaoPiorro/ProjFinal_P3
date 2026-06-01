import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useAuth } from '../../contexts/AuthContext';
import { servicoAPI, setAuthToken } from '../../services/api';
import { Colors, Spacing, Radius, Shadow } from '../../constants/theme';

export default function Servicos() {
  const { token } = useAuth();
  const [servicos, setServicos] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const router = useRouter();

  const fetchServicos = useCallback(async () => {
    try {
      setLoading(true);
      setAuthToken(token);
      const res = await servicoAPI.getAll();
      setServicos(res.data.data);
    } catch {
      Alert.alert('Erro', 'Não foi possível carregar os serviços.');
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => { if (token) fetchServicos(); }, [token, fetchServicos]);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardTop}>
        <View style={styles.iconWrap}>
          <Ionicons name="build" size={20} color={Colors.primary} />
        </View>
        <View style={{ flex: 1, marginLeft: Spacing.sm }}>
          <Text style={styles.cardTitle}>{item.nome}</Text>
          <Text style={styles.cardDesc}>{item.descricao}</Text>
        </View>
        <View style={styles.priceBadge}>
          <Text style={styles.priceText}>{Number(item.preco).toFixed(2)} €</Text>
        </View>
      </View>
      <TouchableOpacity
        style={styles.solicitarBtn}
        onPress={() => router.push('/(tabs)/pedidos')}
        activeOpacity={0.85}
        accessibilityLabel={`Solicitar serviço ${item.nome}`}
      >
        <Ionicons name="add-circle-outline" size={16} color={Colors.textLight} />
        <Text style={styles.solicitarText}>Solicitar</Text>
      </TouchableOpacity>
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
        <Text style={styles.pageTitle}>Serviços e Preçário</Text>
        <Text style={styles.pageCount}>{servicos.length} serviços disponíveis</Text>
      </View>
      <FlatList
        data={servicos}
        keyExtractor={i => String(i.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>Nenhum serviço disponível.</Text>}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  header: { backgroundColor: Colors.surface, paddingHorizontal: Spacing.md, paddingVertical: Spacing.md, borderBottomWidth: 1, borderBottomColor: Colors.border },
  pageTitle: { fontSize: 18, fontWeight: '700', color: Colors.textPrimary },
  pageCount: { fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
  list: { padding: Spacing.md, gap: Spacing.sm },
  card: { backgroundColor: Colors.surface, borderRadius: Radius.md, padding: Spacing.md, ...Shadow.sm },
  cardTop: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: Spacing.sm },
  iconWrap: { width: 40, height: 40, borderRadius: 10, backgroundColor: Colors.primary + '12', justifyContent: 'center', alignItems: 'center' },
  cardTitle: { fontSize: 14, fontWeight: '700', color: Colors.textPrimary },
  cardDesc: { fontSize: 12, color: Colors.textSecondary, marginTop: 2, lineHeight: 16 },
  priceBadge: { backgroundColor: Colors.concluidoBg, borderRadius: Radius.full, paddingHorizontal: 10, paddingVertical: 4, alignSelf: 'flex-start' },
  priceText: { fontSize: 13, fontWeight: '700', color: Colors.success },
  solicitarBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, backgroundColor: Colors.primary, borderRadius: 8, paddingVertical: 8 },
  solicitarText: { color: Colors.textLight, fontSize: 13, fontWeight: '600' },
  empty: { textAlign: 'center', color: Colors.textSecondary, marginTop: 60, fontSize: 14 },
});
