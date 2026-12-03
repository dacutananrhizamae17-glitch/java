// StudioTab.js
// Tab 1: shows the shared profile (set in the Settings tab)
// and lets the user count finished practice sheets.

import React, { useContext } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppContext, colors, serif } from './AppContext';

export default function StudioTab() {
  const { profile, sheets, status, finishSheet } = useContext(AppContext);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Studio</Text>
        <Text style={styles.subtitle}>Good day, {profile.name}.</Text>
        <View style={styles.rule} />

        {/* Loading state while Settings is saving */}
        {status === 'saving' ? (
          <View style={styles.paper}>
            <ActivityIndicator color={colors.ink} />
            <Text style={styles.saving}>Saving...</Text>
          </View>
        ) : (
          <View style={styles.paper}>
            <View style={[styles.stroke, { backgroundColor: profile.ink }]} />
            <Text
              style={[
                styles.phrase,
                {
                  color: profile.ink,
                  fontStyle: profile.italic ? 'italic' : 'normal',
                },
              ]}
            >
              {profile.phrase}
            </Text>
          </View>
        )}

        <View style={styles.counterRow}>
          <View>
            <Text style={styles.counter}>{sheets}</Text>
            <Text style={styles.counterLabel}>
              {sheets === 1 ? 'sheet finished' : 'sheets finished'}
            </Text>
          </View>
          <Pressable
            onPress={finishSheet}
            style={({ pressed }) => [styles.button, pressed && { opacity: 0.8 }]}
          >
            <Text style={styles.buttonText}>Finish a sheet</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.paper },
  content: { paddingHorizontal: 26, paddingTop: 24, paddingBottom: 40 },
  title: {
    fontFamily: serif,
    fontStyle: 'italic',
    fontSize: 40,
    color: colors.ink,
  },
  subtitle: {
    fontFamily: serif,
    fontSize: 16,
    color: colors.softInk,
    marginTop: 6,
  },
  rule: {
    height: 2,
    width: 64,
    backgroundColor: colors.ink,
    marginTop: 20,
    marginBottom: 24,
  },
  paper: {
    minHeight: 190,
    backgroundColor: colors.card,
    borderRadius: 4,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.rule,
    padding: 24,
    justifyContent: 'center',
  },
  stroke: { width: 40, height: 3, borderRadius: 2, marginBottom: 16 },
  phrase: { fontFamily: serif, fontSize: 30, lineHeight: 42 },
  saving: {
    fontFamily: serif,
    fontSize: 16,
    color: colors.softInk,
    textAlign: 'center',
    marginTop: 10,
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 32,
  },
  counter: { fontFamily: serif, fontSize: 48, color: colors.ink },
  counterLabel: { fontFamily: serif, fontSize: 14, color: colors.softInk },
  button: {
    backgroundColor: colors.ink,
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 4,
  },
  buttonText: { fontFamily: serif, fontSize: 16, color: colors.paper },
});
