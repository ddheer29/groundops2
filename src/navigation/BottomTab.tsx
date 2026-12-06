import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../theme/ThemeContext';
import { BottomTabParamList } from '../types/navigation';
import DashboardScreen from '../screens/dashboard/DashboardScreen';
import JobsListScreen from '../screens/jobs/JobsListScreen';
import AssetsListScreen from '../screens/assets/AssetsListScreen';
import CalendarScreen from '../screens/schedule/CalendarScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import Icon, { IconName } from '../components/common/Icon';

const Tab = createBottomTabNavigator<BottomTabParamList>();

export const BottomTab = () => {
  const { colors, mode } = useTheme();
  const insets = useSafeAreaInsets();

  const isDark = mode === 'dark';

  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarShowLabel: true,
        tabBarActiveTintColor: colors.secondary,
        tabBarInactiveTintColor: colors.textTertiary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          height: 64 + insets.bottom,
          paddingTop: 8,
          paddingBottom: Math.max(insets.bottom, 8),
          borderTopWidth: 1,
          borderTopColor: colors.borderSubtle,
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          elevation: 12,
          shadowColor: '#0F172A',
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: isDark ? 0.3 : 0.08,
          shadowRadius: 10,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          marginTop: 2,
        },
        tabBarButton: props => (
          <Pressable
            {...props}
            android_ripple={{ color: colors.ripple }}
            style={[
              props.style,
              {
                flex: 1,
                alignItems: 'center',
                justifyContent: 'center',
              },
            ]}
          >
            {props.children}
          </Pressable>
        ),
        tabBarIcon: ({ focused, color, size: _size }) => {
          let iconName: IconName = 'home';
          if (route.name === 'Home') {
            iconName = 'home';
          } else if (route.name === 'Jobs') {
            iconName = 'briefcase';
          } else if (route.name === 'Assets') {
            iconName = 'layers';
          } else if (route.name === 'Schedule') {
            iconName = 'calendar';
          } else if (route.name === 'Profile') {
            iconName = 'user';
          }

          return (
            <View style={styles.iconContainer}>
              <Icon
                name={iconName}
                size={22}
                color={color}
                strokeWidth={focused ? 2.4 : 1.8}
              />
              {focused && (
                <View
                  style={[
                    styles.activeIndicator,
                    { backgroundColor: colors.secondary },
                  ]}
                />
              )}
            </View>
          );
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={DashboardScreen}
        options={{ tabBarLabel: 'Home' }}
      />
      <Tab.Screen
        name="Jobs"
        component={JobsListScreen}
        options={{ tabBarLabel: 'Jobs' }}
      />
      <Tab.Screen
        name="Assets"
        component={AssetsListScreen}
        options={{ tabBarLabel: 'Assets' }}
      />
      <Tab.Screen
        name="Schedule"
        component={CalendarScreen}
        options={{ tabBarLabel: 'Schedule' }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ tabBarLabel: 'Profile' }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 28,
    position: 'relative',
  },
  activeIndicator: {
    position: 'absolute',
    bottom: -6,
    width: 14,
    height: 2.5,
    borderRadius: 1.5,
  },
});

export default BottomTab;
