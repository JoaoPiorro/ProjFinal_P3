import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../contexts/AuthContext';
import { Colors, Spacing, Radius, Shadow } from '../../constants/theme';

const FEATURES = [
  { icon: 'car',       color: Colors.primary, label: 'Veículos', desc: 'Registe e gira os seus veículos.', route: '/veiculos' },
  { icon: 'build',     color: Colors.accent,  label: 'Serviços', desc: 'Consulte o catálogo e preçário.',  route: '/servicos' },
  { icon: 'clipboard', color: '#2e7d32',      label: 'Pedidos',  desc: 'Acompanhe as suas reparações.',   route: '/pedidos'  },
  { icon: 'person',    color: '#7b1fa2',      label: 'Perfil',   desc: 'Gerir as informações da conta.',  route: '/perfil'   },
];

export default function Home() {
  const { user } = useAuth();
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.banner}>
          <View style={styles.bannerIcon}>
            <Ionicons name="build" size={28} color={Colors.textLight} />
          </View>
          <Text style={styles.bannerTitle}>Oficina ProP3</Text>
          <Text style={styles.bannerSub}>Soluções profissionais para o seu veículo</Text>
          <View style={styles.divider} />
          <Text style={styles.welcome}>
            {user?.nome ? `Bem‑vindo de volta, ${user.nome}! 👋` : 'Bem‑vindo à Oficina ProP3!'}
          </Text>
          <Text style={styles.bannerDesc}>
            Projeto full‑stack P3 — API RESTful + React Native (Expo)
          </Text>
        </View>

        <Text style={styles.sectionTitle}>O que podes fazer</Text>
        <View style={styles.grid}>
          {FEATURES.map((f) => (
            <TouchableOpacity
              key={f.label}
              style={styles.card}
              onPress={() => router.push(f.route)}
              activeOpacity={0.8}
            >
              <View style={[styles.cardIcon, { backgroundColor: f.color + '1a' }]}>
                <Ionicons name={f.icon} size={26} color={f.color} />
              </View>
              <Text style={styles.cardLabel}>{f.label}</Text>
              <Text style={styles.cardDesc}>{f.desc}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Ionicons name="time-outline" size={18} color={Colors.primary} />
            <View style={{ marginLeft: 10 }}>
              <Text style={styles.infoTitle}>Horário</Text>
              <Text style={styles.infoText}>Seg–Sex: 09h–18h30</Text>
              <Text style={styles.infoText}>Sábado: 09h–13h  |  Domingo: Encerrado</Text>
            </View>
          </View>
          <View style={[styles.infoRow, { marginTop: Spacing.md }]}>
            <Ionicons name="location-outline" size={18} color={Colors.primary} />
            <View style={{ marginLeft: 10 }}>
              <Text style={styles.infoTitle}>Localização</Text>
              <Text style={styles.infoText}>Rua Barca Ribeira de Eiras, 35 — Coimbra</Text>
            </View>
          </View>
        </View>

        <View style={{ height: Spacing.xl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  scroll: { flex: 1 },
  banner: { backgroundColor: Colors.primary, padding: Spacing.lg, paddingTop: Spacing.xl, marginBottom: Spacing.lg },
  bannerIcon: { width: 52, height: 52, borderRadius: 26, backgroundColor: 'rgba(255,255,255,0.15)', justifyContent: 'center', alignItems: 'center', marginBottom: Spacing.sm },
  bannerTitle: { color: Colors.textLight, fontSize: 22, fontWeight: '800', letterSpacing: 0.5 },
  bannerSub: { color: 'rgba(255,255,255,0.7)', fontSize: 13, marginTop: 2 },
  divider: { height: 1, backgroundColor: 'rgba(255,255,255,0.2)', marginVertical: Spacing.md },
  welcome: { color: Colors.textLight, fontSize: 16, fontWeight: '600' },
  bannerDesc: { color: 'rgba(255,255,255,0.7)', fontSize: 12, marginTop: 4 },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: Colors.textSecondary, marginHorizontal: Spacing.md, marginBottom: Spacing.sm },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: Spacing.sm, gap: Spacing.sm, marginBottom: Spacing.lg },
  card: { width: '47%', backgroundColor: Colors.surface, borderRadius: Radius.md, padding: Spacing.md, ...Shadow.sm },
  cardIcon: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: Spacing.sm },
  cardLabel: { fontSize: 14, fontWeight: '700', color: Colors.textPrimary, marginBottom: 2 },
  cardDesc: { fontSize: 12, color: Colors.textSecondary, lineHeight: 16 },
  infoCard: { marginHorizontal: Spacing.md, backgroundColor: Colors.surface, borderRadius: Radius.md, padding: Spacing.md, ...Shadow.sm },
  infoRow: { flexDirection: 'row', alignItems: 'flex-start' },
  infoTitle: { fontSize: 13, fontWeight: '700', color: Colors.textPrimary, marginBottom: 2 },
  infoText: { fontSize: 12, color: Colors.textSecondary },
});
