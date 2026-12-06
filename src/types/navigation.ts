import { NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParamList = {
  SplashScreen: undefined;
  AuthStack: NavigatorScreenParams<AuthStackParamList>;
  AppStack: NavigatorScreenParams<AppStackParamList>;
};

export type AuthStackParamList = {
  LoginScreen: undefined;
  InvitationAcceptanceScreen: { inviteCode?: string; email?: string } | undefined;
  SetPasswordScreen: { email: string; token?: string };
  ForgotPasswordScreen: undefined;
  ResetPasswordScreen: { email: string };
};

export type BottomTabParamList = {
  Home: undefined;
  Jobs: undefined;
  Assets: undefined;
  Schedule: undefined;
  Profile: undefined;
};

export type AppStackParamList = {
  BottomTab: NavigatorScreenParams<BottomTabParamList> | undefined;
  
  // Job Flow
  JobDetailsScreen: { jobId: string };
  JobExecutionScreen: { jobId: string };
  JobChecklistScreen: { jobId: string };
  AddNotesScreen: { jobId: string };
  AddMaterialsScreen: { jobId: string };
  AddAttachmentsScreen: { jobId: string };
  JobCompletionScreen: { jobId: string };
  CompletionSummaryScreen: { jobId: string; duration: string };
  JobHistoryScreen: undefined;
  ServiceReportScreen: { jobId: string };
  ReportPreviewScreen: { jobId: string };
  
  // Asset Flow
  AssetDetailsScreen: { assetId: string };
  QRScannerScreen: undefined;
  MaintenanceHistoryScreen: { assetId: string };
  ReportIssueScreen: { assetId?: string; equipmentName?: string };
  
  // Schedule Flow
  ScheduleDetailsScreen: { scheduleId: string };
  JobRouteScreen: { scheduleId: string };
  
  // Notification Flow
  NotificationCentreScreen: undefined;
  NotificationDetailsScreen: { notificationId: string };
  
  // Activity Flow
  ActivityHistoryScreen: undefined;
  
  // Profile & Settings Flow
  EditProfileScreen: undefined;
  SkillsAndCertificationsScreen: undefined;
  DocumentsScreen: undefined;
  SettingsScreen: undefined;
  PreferencesScreen: undefined;
  SecurityScreen: undefined;
  AboutScreen: undefined;
  
  // Sync Flow
  SyncCentreScreen: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList, AppStackParamList, AuthStackParamList {}
  }
}
