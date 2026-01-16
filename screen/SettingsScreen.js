
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Switch,
  Alert,
} from 'react-native';

const SettingsScreen = ({ navigation }) => {
  const [settings, setSettings] = useState({
    notifications: true,
    emailNotifications: false,
    darkMode: false,
    autoSync: true,
    biometricAuth: false,
  });

  const toggleSetting = (key) => {
    setSettings({ ...settings, [key]: !settings[key] });
  };

  const SettingItem = ({ icon, title, subtitle, value, onToggle, type = 'toggle' }) => (
    <TouchableOpacity
      style={styles.settingItem}
      onPress={type === 'button' ? onToggle : null}
      activeOpacity={type === 'button' ? 0.7 : 1}
    >
      <View style={styles.settingLeft}>
        <Text style={styles.settingIcon}>{icon}</Text>
        <View style={styles.settingText}>
          <Text style={styles.settingTitle}>{title}</Text>
          {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      {type === 'toggle' ? (
        <Switch
          value={value}
          onValueChange={onToggle}
          trackColor={{ false: '#e0e0e0', true: '#b39ddb' }}
          thumbColor={value ? '#6200ee' : '#f4f3f4'}
        />
      ) : (
        <Text style={styles.arrow}>›</Text>
      )}
    </TouchableOpacity>
  );

  const SettingSection = ({ title, children }) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionContent}>{children}</View>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <SettingSection title="Notifications">
        <SettingItem
          icon="🔔"
          title="Push Notifications"
          subtitle="Receive push notifications"
          value={settings.notifications}
          onToggle={() => toggleSetting('notifications')}
        />
        <SettingItem
          icon="📧"
          title="Email Notifications"
          subtitle="Receive email updates"
          value={settings.emailNotifications}
          onToggle={() => toggleSetting('emailNotifications')}
        />
      </SettingSection>

      <SettingSection title="Appearance">
        <SettingItem
          icon="🌙"
          title="Dark Mode"
          subtitle="Enable dark theme"
          value={settings.darkMode}
          onToggle={() => toggleSetting('darkMode')}
        />
      </SettingSection>

      <SettingSection title="Data & Storage">
        <SettingItem
          icon="🔄"
          title="Auto Sync"
          subtitle="Automatically sync data"
          value={settings.autoSync}
          onToggle={() => toggleSetting('autoSync')}
        />
        <SettingItem
          icon="🗑️"
          title="Clear Cache"
          subtitle="Free up storage space"
          type="button"
          onToggle={() => Alert.alert('Clear Cache', 'Cache will be cleared')}
        />
      </SettingSection>

      <SettingSection title="Security">
        <SettingItem
          icon="🔐"
          title="Biometric Authentication"
          subtitle="Use fingerprint or face ID"
          value={settings.biometricAuth}
          onToggle={() => toggleSetting('biometricAuth')}
        />
        <SettingItem
          icon="🔑"
          title="Change Password"
          subtitle="Update your password"
          type="button"
          onToggle={() => Alert.alert('Coming Soon', 'Password change coming soon')}
        />
        <SettingItem
          icon="📱"
          title="Two-Factor Authentication"
          subtitle="Add extra security layer"
          type="button"
          onToggle={() => Alert.alert('Coming Soon', '2FA setup coming soon')}
        />
      </SettingSection>

      <SettingSection title="Account">
        <SettingItem
          icon="👤"
          title="Edit Profile"
          subtitle="Update your information"
          type="button"
          onToggle={() => navigation.navigate('Profile')}
        />
        <SettingItem
          icon="📄"
          title="Privacy Policy"
          subtitle="Read our privacy policy"
          type="button"
          onToggle={() => Alert.alert('Privacy Policy', 'Privacy policy will be displayed')}
        />
        <SettingItem
          icon="📋"
          title="Terms of Service"
          subtitle="Read terms and conditions"
          type="button"
          onToggle={() => Alert.alert('Terms of Service', 'Terms will be displayed')}
        />
      </SettingSection>

      <SettingSection title="About">
        <View style={styles.aboutCard}>
          <View style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>Version</Text>
            <Text style={styles.aboutValue}>1.0.0</Text>
          </View>
          <View style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>Build</Text>
            <Text style={styles.aboutValue}>100</Text>
          </View>
          <View style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>Last Updated</Text>
            <Text style={styles.aboutValue}>January 2025</Text>
          </View>
        </View>
      </SettingSection>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.feedbackButton}
          onPress={() => Alert.alert('Feedback', 'Send us your feedback')}
        >
          <Text style={styles.feedbackButtonText}>💬 Send Feedback</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.supportButton}
          onPress={() => Alert.alert('Support', 'Contact support team')}
        >
          <Text style={styles.supportButtonText}>🆘 Get Support</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  section: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  sectionContent: {
    backgroundColor: '#fff',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 13,
    color: '#666',
  },
  arrow: {
    fontSize: 24,
    color: '#999',
    marginLeft: 8,
  },
  aboutCard: {
    backgroundColor: '#fff',
    padding: 20,
  },
  aboutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  aboutLabel: {
    fontSize: 14,
    color: '#666',
  },
  aboutValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  footer: {
    padding: 20,
    gap: 12,
    marginBottom: 20,
  },
  feedbackButton: {
    backgroundColor: '#6200ee',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  feedbackButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  supportButton: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  supportButtonText: {
    color: '#333',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default SettingsScreen;