// SettingsTab.js
// Tab 2: edits the shared profile. Saving here instantly updates the Studio tab.

import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  StyleSheet,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppContext, INKS, colors, serif } from './AppContext';

export default function SettingsTab() {
  const {
    profile,
    sheets,
    status,
    errorMessage,
    saveProfile,
    resetStatus,
    resetSheets,
  } = useContext(AppContext);

  // Local draft: only becomes shared data after pressing Save
  const [draft, setDraft] = useState(profile);

  const update = (key, value) => {
    setDraft((d) => ({ ...d, [key]: value }));
    if (status !== 'idle') resetStatus();
  };

  const saving = status === 'saving';

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.subtitle}>Changes show up in the Studio tab.</Text>
        <View style={styles.rule} />

        <Text style={styles.label}>Your name</Text>
        <TextInput
          style={styles.input}
          value={draft.name}
          onChangeText={(t) => update('name', t)}
          placeholder="Name"
          placeholderTextColor={colors.softInk}
        />

        <Text style={styles.label}>Practice phrase</Text>
        <TextInput
          style={[styles.input, { minHeight: 76 }]}
          value={draft.phrase}
          onChangeText={(t) => update('phrase', t)}
          placeholder="What will you write today?"
          placeholderTextColor={colors.softInk}
          multiline
        />

        <Text style={styles.label}>Ink color</Text>
        <View style={styles.inkRow}>
          {INKS.map((ink) => {
            const selected = draft.ink === ink.color;
            return (
              <Pressable
                key={ink.id}
                onPress={() => update('ink', ink.color)}
                style={styles.inkItem}
              >
                <View
                  style={[
                    styles.swatch,
                    { backgroundColor: ink.color },
                    selected && styles.swatchSelected,
                  ]}
                />
                <Text style={[styles.inkLabel, selected && { color: colors.ink }]}>
                  {ink.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>Italic style</Text>
          <Switch
            value={draft.italic}
            onValueChange={(v) => update('italic', v)}
            trackColor={{ true: colors.ink, false: colors.rule }}
            thumbColor={colors.card}
          />
        </View>

        {/* Error and saved messages */}
        {status === 'error' && <Text style={styles.error}>{errorMessage}</Text>}
        {status === 'saved' && <Text style={styles.saved}>Saved.</Text>}

        <Pressable
          onPress={() => saveProfile(draft)}
          disabled={saving}
          style={({ pressed }) => [
            styles.button,
            (pressed || saving) && { opacity: 0.7 },
          ]}
        >
          <Text style={styles.buttonText}>
            {saving ? 'Saving...' : 'Save changes'}
          </Text>
        </Pressable>

        <View style={styles.divider} />

        <Text style={styles.label}>Practice count</Text>
        <View style={styles.resetRow}>
          <Text style={styles.resetText}>
            {sheets} {sheets === 1 ? 'sheet' : 'sheets'} finished
          </Text>
          <Pressable onPress={resetSheets}>
            <Text style={styles.resetLink}>Reset count</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.paper },
  content: { paddingHorizontal: 26, paddingTop: 24, paddingBottom: 48 },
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
    marginBottom: 20,
  },
  label: {
    fontFamily: serif,
    fontSize: 15,
    color: colors.softInk,
    marginTop: 18,
    marginBottom: 8,
  },
  input: {
    fontFamily: serif,
    fontSize: 18,
    color: colors.ink,
    backgroundColor: colors.card,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.rule,
    borderRadius: 4,
    paddingHorizontal: 14,
    paddingVertical: 12,
    textAlignVertical: 'top',
  },
  inkRow: { flexDirection: 'row', justifyContent: 'space-between' },
  inkItem: { alignItems: 'center', flex: 1 },
  swatch: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 3,
    borderColor: 'transparent',
  },
  swatchSelected: { borderColor: colors.seal },
  inkLabel: {
    fontFamily: serif,
    fontSize: 13,
    color: colors.softInk,
    marginTop: 6,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 22,
  },
  switchLabel: { fontFamily: serif, fontSize: 17, color: colors.ink },
  error: {
    fontFamily: serif,
    fontSize: 15,
    color: colors.seal,
    marginTop: 18,
  },
  saved: {
    fontFamily: serif,
    fontSize: 15,
    color: colors.softInk,
    marginTop: 18,
  },
  button: {
    backgroundColor: colors.ink,
    paddingVertical: 15,
    borderRadius: 4,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: { fontFamily: serif, fontSize: 17, color: colors.paper },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.rule,
    marginTop: 32,
  },
  resetRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  resetText: { fontFamily: serif, fontSize: 17, color: colors.ink },
  resetLink: { fontFamily: serif, fontSize: 16, color: colors.seal },
});
