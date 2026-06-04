import React, { useState } from 'react';
import { StyleSheet, Text, View, useWindowDimensions, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

// Mock data: Daftar banyak notifikasi baru
const INITIAL_NOTIFICATIONS = [
  { id: '1', title: 'Sistem Terhubung', description: 'Kode kamu berhasil dijalankan di React Native Web!', icon: '🚀', time: 'Baru saja' },
  { id: '2', title: 'Pesan Masuk', description: 'Budi mengirimkan pesan: "Kapan kita mulai meeting?"', icon: '💬', time: '2 mnt yang lalu' },
  { id: '3', title: 'Pembaruan Aplikasi', description: 'Versi 2.0.1 kini tersedia. Silakan perbarui aplikasi Anda.', icon: '🔄', time: '10 mnt yang lalu' },
  { id: '4', title: 'Pembayaran Sukses', description: 'Tagihan internet bulan ini telah berhasil dibayar.', icon: '✅', time: '1 jam yang lalu' },
  { id: '5', title: 'Promo Terbatas!', description: 'Dapatkan diskon hingga 50% untuk langganan premium hari ini.', icon: '🎉', time: '2 jam yang lalu' },
  { id: '6', title: 'Peringatan Keamanan', description: 'Ada perangkat baru yang masuk ke akun Anda.', icon: '🛡️', time: 'Kemarin' },
];

const App = () => {
  const { width } = useWindowDimensions();
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  // Menentukan lebar notifikasi agar responsif (maksimal 480px jika di web/layar lebar)
  const isLargeScreen = width > 600;
  const notificationWidth = isLargeScreen ? 480 : width - 32;

  // Fungsi untuk menghapus notifikasi tertentu saat tombol '✕' ditekan
  const handleRemoveNotification = (id) => {
    setNotifications(prev => prev.filter(item => item.id !== id));
  };

  // Komponen Card Notifikasi Tunggal
  const renderItem = ({ item }) => (
    <View style={[styles.notificationCard, { width: notificationWidth }]}>
      <View style={styles.iconContainer}>
        <Text style={styles.iconText}>{item.icon}</Text>
      </View>
      
      <View style={styles.textContainer}>
        <View style={styles.headerCard}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.timeText}>{item.time}</Text>
        </View>
        <Text style={styles.description}>{item.description}</Text>
      </View>

      <TouchableOpacity 
        style={styles.closeButton}
        onPress={() => handleRemoveNotification(item.id)}
      >
        <Text style={styles.closeButtonText}>✕</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text style={styles.mainTitle}>Pusat Notifikasi ({notifications.length})</Text>
        
        {notifications.length > 0 ? (
          <FlatList
            data={notifications}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
          />
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Semua notifikasi sudah dibaca! 🎉</Text>
          </View>
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    alignItems: 'center', 
    justifyContent: 'flex-start',
    paddingTop: 20,
  },
  mainTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 16,
  },
  listContainer: {
    paddingBottom: 24, // Ruang ekstra di bawah list saat di-scroll
    gap: 12, // Memberikan jarak otomatis antar card (React Native modern)
  },
  notificationCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    alignItems: 'flex-start', // Mengubah ke flex-start agar ikon tetap di atas jika teks panjang
    // Shadow untuk iOS & Web
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    // Shadow untuk Android
    elevation: 2,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  iconContainer: {
    backgroundColor: '#f0fdf4',
    padding: 10,
    borderRadius: 10,
    marginRight: 12,
  },
  iconText: {
    fontSize: 18,
  },
  textContainer: {
    flex: 1,
  },
  headerCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1e293b',
  },
  timeText: {
    fontSize: 11,
    color: '#94a3b8',
  },
  description: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 18,
  },
  closeButton: {
    marginLeft: 12,
    padding: 4,
  },
  closeButtonText: {
    color: '#cbd5e1',
    fontSize: 14,
    fontWeight: 'bold',
  },
  emptyContainer: {
    marginTop: 40,
  },
  emptyText: {
    color: '#64748b',
    fontSize: 15,
  },
});

export default App;