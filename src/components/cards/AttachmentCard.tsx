import React from 'react';
import { View, Image, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../../theme/ThemeContext';
import AppText from '../common/AppText';
import Icon from '../common/Icon';
import { AttachmentItem } from '../../types/job';

interface AttachmentCardProps {
  attachment: AttachmentItem;
  onRemove?: () => void;
  onPress?: () => void;
  style?: ViewStyle;
}

export const AttachmentCard: React.FC<AttachmentCardProps> = ({
  attachment,
  onRemove,
  onPress,
  style,
}) => {
  const { colors, borderRadius, spacing } = useTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={!onPress}
      style={[
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.borderSubtle,
          borderRadius: borderRadius.md,
          padding: spacing.sm,
          marginBottom: spacing.sm,
        },
        style,
      ]}
    >
      <View
        style={[
          styles.thumbnailWrapper,
          {
            backgroundColor: colors.surfaceSubtle,
            borderRadius: borderRadius.sm,
          },
        ]}
      >
        {attachment.type === 'image' && attachment.uri ? (
          <Image
            source={{ uri: attachment.uri }}
            style={[styles.thumbnail, { borderRadius: borderRadius.sm }]}
          />
        ) : (
          <Icon name="file-text" size={20} color={colors.secondary} />
        )}
      </View>

      <View style={styles.infoCol}>
        <AppText variant="bodySmall" weight="600" numberOfLines={1}>
          {attachment.caption || 'Attachment'}
        </AppText>
        <AppText variant="caption" color="tertiary" style={{ marginTop: 2 }}>
          {attachment.size ? `${attachment.size} • ` : ''}
          {attachment.createdAt}
        </AppText>
      </View>

      {onRemove && (
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onRemove}
          style={{ padding: spacing.xs }}
        >
          <Icon name="trash-2" size={16} color={colors.danger} />
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  thumbnailWrapper: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  infoCol: {
    flex: 1,
    marginLeft: 10,
  },
});

export default AttachmentCard;
