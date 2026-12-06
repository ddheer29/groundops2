import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AppStackParamList } from '../types/navigation';
import BottomTab from './BottomTab';

// Job Screens
import JobDetailsScreen from '../screens/jobs/JobDetailsScreen';
import JobExecutionScreen from '../screens/jobs/JobExecutionScreen';
import JobChecklistScreen from '../screens/jobs/JobChecklistScreen';
import AddNotesScreen from '../screens/jobs/AddNotesScreen';
import AddMaterialsScreen from '../screens/jobs/AddMaterialsScreen';
import AddAttachmentsScreen from '../screens/jobs/AddAttachmentsScreen';
import JobCompletionScreen from '../screens/jobs/JobCompletionScreen';
import CompletionSummaryScreen from '../screens/jobs/CompletionSummaryScreen';
import JobHistoryScreen from '../screens/jobs/JobHistoryScreen';
import ServiceReportScreen from '../screens/jobs/ServiceReportScreen';
import ReportPreviewScreen from '../screens/jobs/ReportPreviewScreen';

// Asset Screens
import AssetDetailsScreen from '../screens/assets/AssetDetailsScreen';
import QRScannerScreen from '../screens/assets/QRScannerScreen';
import MaintenanceHistoryScreen from '../screens/assets/MaintenanceHistoryScreen';
import ReportIssueScreen from '../screens/assets/ReportIssueScreen';

// Schedule Screens
import ScheduleDetailsScreen from '../screens/schedule/ScheduleDetailsScreen';
import JobRouteScreen from '../screens/schedule/JobRouteScreen';

// Notification Screens
import NotificationCentreScreen from '../screens/notifications/NotificationCentreScreen';
import NotificationDetailsScreen from '../screens/notifications/NotificationDetailsScreen';

// Activity Screens
import ActivityHistoryScreen from '../screens/activity/ActivityHistoryScreen';

// Profile & Settings Screens
import EditProfileScreen from '../screens/profile/EditProfileScreen';
import SkillsAndCertificationsScreen from '../screens/profile/SkillsAndCertificationsScreen';
import DocumentsScreen from '../screens/profile/DocumentsScreen';
import SettingsScreen from '../screens/settings/SettingsScreen';
import PreferencesScreen from '../screens/settings/PreferencesScreen';
import SecurityScreen from '../screens/settings/SecurityScreen';
import AboutScreen from '../screens/settings/AboutScreen';

// Sync Screen
import SyncCentreScreen from '../screens/sync/SyncCentreScreen';

const Stack = createNativeStackNavigator<AppStackParamList>();

export const AppStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="BottomTab"
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      {/* 5 Bottom Tabs */}
      <Stack.Screen name="BottomTab" component={BottomTab} />

      {/* Full-screen Job Flow */}
      <Stack.Screen name="JobDetailsScreen" component={JobDetailsScreen} />
      <Stack.Screen
        name="JobExecutionScreen"
        component={JobExecutionScreen}
        options={{ gestureEnabled: false }}
      />
      <Stack.Screen name="JobChecklistScreen" component={JobChecklistScreen} />
      <Stack.Screen name="AddNotesScreen" component={AddNotesScreen} />
      <Stack.Screen name="AddMaterialsScreen" component={AddMaterialsScreen} />
      <Stack.Screen name="AddAttachmentsScreen" component={AddAttachmentsScreen} />
      <Stack.Screen
        name="JobCompletionScreen"
        component={JobCompletionScreen}
        options={{ gestureEnabled: false }}
      />
      <Stack.Screen
        name="CompletionSummaryScreen"
        component={CompletionSummaryScreen}
        options={{ gestureEnabled: false }}
      />
      <Stack.Screen name="JobHistoryScreen" component={JobHistoryScreen} />
      <Stack.Screen name="ServiceReportScreen" component={ServiceReportScreen} />
      <Stack.Screen name="ReportPreviewScreen" component={ReportPreviewScreen} />

      {/* Full-screen Asset Flow */}
      <Stack.Screen name="AssetDetailsScreen" component={AssetDetailsScreen} />
      <Stack.Screen
        name="QRScannerScreen"
        component={QRScannerScreen}
        options={{ animation: 'fade' }}
      />
      <Stack.Screen name="MaintenanceHistoryScreen" component={MaintenanceHistoryScreen} />
      <Stack.Screen name="ReportIssueScreen" component={ReportIssueScreen} />

      {/* Full-screen Schedule Flow */}
      <Stack.Screen name="ScheduleDetailsScreen" component={ScheduleDetailsScreen} />
      <Stack.Screen name="JobRouteScreen" component={JobRouteScreen} />

      {/* Full-screen Notification Flow */}
      <Stack.Screen name="NotificationCentreScreen" component={NotificationCentreScreen} />
      <Stack.Screen name="NotificationDetailsScreen" component={NotificationDetailsScreen} />

      {/* Full-screen Activity Flow */}
      <Stack.Screen name="ActivityHistoryScreen" component={ActivityHistoryScreen} />

      {/* Full-screen Profile & Settings Flow */}
      <Stack.Screen name="EditProfileScreen" component={EditProfileScreen} />
      <Stack.Screen name="SkillsAndCertificationsScreen" component={SkillsAndCertificationsScreen} />
      <Stack.Screen name="DocumentsScreen" component={DocumentsScreen} />
      <Stack.Screen name="SettingsScreen" component={SettingsScreen} />
      <Stack.Screen name="PreferencesScreen" component={PreferencesScreen} />
      <Stack.Screen name="SecurityScreen" component={SecurityScreen} />
      <Stack.Screen name="AboutScreen" component={AboutScreen} />

      {/* Full-screen Sync Flow */}
      <Stack.Screen name="SyncCentreScreen" component={SyncCentreScreen} />
    </Stack.Navigator>
  );
};

export default AppStack;
