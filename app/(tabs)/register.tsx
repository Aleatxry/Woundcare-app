import { useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function RegisterScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>สร้างบัญชีใหม่</Text>
        <Text style={styles.subtitle}>WoundCare ยินดีต้อนรับ</Text>

        {/* ปุ่มกดย้อนกลับ */}
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => router.back()} // คำสั่ง router.back() จะพากลับไปหน้าเดิมอัตโนมัติ
        >
          <Text style={styles.backButtonText}>ย้อนกลับไปหน้าเข้าสู่ระบบ</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: '#1A202C',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#4A8E8F',
    marginBottom: 40,
    fontWeight: '600',
  },
  backButton: {
    width: '100%',
    height: 55,
    backgroundColor: '#E2E8F0',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    color: '#1A202C',
    fontSize: 16,
    fontWeight: 'bold',
  }
});