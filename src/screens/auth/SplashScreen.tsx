import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../../context/AuthContext';
import AppText from '../../components/common/AppText';
import Icon from '../../components/common/Icon';

export const SplashScreen = () => {
  const navigation = useNavigation<any>();
  const { isAuthenticated } = useAuth();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 6,
        useNativeDriver: true,
      }),
    ]).start();

    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();

    const timer = setTimeout(() => {
      if (isAuthenticated) {
        navigation.replace('AppStack');
      } else {
        navigation.replace('AuthStack');
      }
    }, 1800);

    return () => {
      clearTimeout(timer);
      pulse.stop();
    };
  }, [fadeAnim, scaleAnim, pulseAnim, isAuthenticated, navigation]);

  return (
    <View style={[styles.container, { backgroundColor: '#172554' }]}>
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <Animated.View
          style={[
            styles.logoContainer,
            {
              transform: [{ scale: pulseAnim }],
            },
          ]}
        >
          <View style={styles.iconCircle}>
            <Icon name="wrench" size={42} color="#FFFFFF" strokeWidth={2.2} />
          </View>
        </Animated.View>

        <AppText
          variant="h1"
          style={styles.brandTitle}
        >
          GroundOps
        </AppText>

        <AppText
          variant="caption"
          style={styles.brandSubtitle}
        >
          FIELD OPERATIONS & MAINTENANCE MANAGEMENT
        </AppText>

        <View style={styles.taglineBox}>
          <AppText
            variant="caption"
            style={styles.enterpriseTag}
          >
            Internal Enterprise Edition
          </AppText>
        </View>
      </Animated.View>

      <View style={styles.footer}>
        <AppText variant="caption" style={styles.copyright}>
          v2.4.0 • Authorized Personnel Only
        </AppText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  content: {
    alignItems: 'center',
  },
  logoContainer: {
    marginBottom: 20,
  },
  iconCircle: {
    width: 88,
    height: 88,
    borderRadius: 24,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  brandTitle: {
    fontSize: 34,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  brandSubtitle: {
    color: '#94A3B8',
    letterSpacing: 1.5,
    marginTop: 6,
    fontSize: 10,
    fontWeight: '600',
    textAlign: 'center',
  },
  taglineBox: {
    marginTop: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  enterpriseTag: {
    color: '#38BDF8',
    fontSize: 11,
    fontWeight: '700',
  },
  footer: {
    position: 'absolute',
    bottom: 34,
  },
  copyright: {
    color: '#64748B',
    fontSize: 11,
  },
});

export default SplashScreen;
