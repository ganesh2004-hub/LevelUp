import { Link, Stack } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { LinearGradient } from 'expo-linear-gradient';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: "404", headerShown: false }} />
      <LinearGradient
        colors={['#0F0F1E', '#1a1a2e', '#16213e']}
        style={styles.container}
      >
        <Text style={styles.title}>Quest Not Found</Text>
        <Text style={styles.subtitle}>This path doesn&apos;t exist in the Hunter&apos;s realm</Text>
        <Link href="/" style={styles.link}>
          <View style={styles.linkButton}>
            <Text style={styles.linkText}>Return to Dashboard</Text>
          </View>
        </Link>
      </LinearGradient>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center" as const,
    justifyContent: "center" as const,
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "700" as const,
    color: '#FFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 32,
    textAlign: 'center' as const,
  },
  link: {
    marginTop: 15,
  },
  linkButton: {
    paddingHorizontal: 24,
    paddingVertical: 14,
    backgroundColor: '#00D9FF',
    borderRadius: 12,
  },
  linkText: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: "#FFF",
  },
});
