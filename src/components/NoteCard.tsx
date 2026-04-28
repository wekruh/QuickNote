import React, { useRef } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Animated,
  PanResponder,
  Dimensions,
  Alert,
} from 'react-native';
import { Note } from '../types';
import { getColors } from '../constants/colors';
import { TYPOGRAPHY } from '../constants/typography';
import { RADIUS, SHADOWS, SPACING } from '../constants/layout';
import { useTheme } from '../context/ThemeContext';
import { formatDate } from '../utils/formatDate';

const screenWidth = Dimensions.get('window').width;
const DELETE_THRESHOLD = screenWidth * 0.55;
const SWIPE_ACTIVATION_THRESHOLD = 12;
const SWIPE_INTENT_RATIO = 1.2;
const OFFSCREEN_PADDING = 40;

interface NoteCardProps {
  note: Note;
  onPress: () => void;
  onDelete?: (id: string) => void;
}

const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const NoteCard: React.FC<NoteCardProps> = ({
  note,
  onPress,
  onDelete,
}) => {
  const { theme } = useTheme();
  const colors = getColors(theme);
  const translateX = useRef(new Animated.Value(0)).current;
  const isSwiping = useRef(false);
  const didSwipe = useRef(false);
  const deleteBackgroundOpacity = translateX.interpolate({
    inputRange: [-SWIPE_ACTIVATION_THRESHOLD, 0, SWIPE_ACTIVATION_THRESHOLD],
    outputRange: [1, 0, 1],
    extrapolate: 'clamp',
  });

  const resetSwipe = () => {
    Animated.spring(translateX, {
      toValue: 0,
      useNativeDriver: true,
      tension: 80,
      friction: 10,
    }).start(() => {
      isSwiping.current = false;
      setTimeout(() => {
        didSwipe.current = false;
      }, 0);
    });
  };

  const confirmSwipeDelete = (direction: number) => {
    Alert.alert(
      'Not silinsin mi?',
      'Bu işlem geri alınamaz.',
      [
        {
          text: 'Vazgeç',
          style: 'cancel',
          onPress: resetSwipe,
        },
        {
          text: 'Sil',
          style: 'destructive',
          onPress: () => {
            Animated.timing(translateX, {
              toValue: direction * (screenWidth + OFFSCREEN_PADDING),
              duration: 180,
              useNativeDriver: true,
            }).start(({ finished }) => {
              if (finished) {
                onDelete?.(note.id);
              }
            });
          },
        },
      ],
      { cancelable: true, onDismiss: resetSwipe }
    );
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => false,
      onMoveShouldSetPanResponder: (_, gestureState) => {
        if (!onDelete) {
          return false;
        }

        const dx = Math.abs(gestureState.dx);
        const dy = Math.abs(gestureState.dy);

        if (dx < SWIPE_ACTIVATION_THRESHOLD) {
          return false;
        }

        return dx > dy * SWIPE_INTENT_RATIO;
      },
      onPanResponderGrant: () => {
        isSwiping.current = true;
        didSwipe.current = true;
        translateX.stopAnimation();
        translateX.setValue(0);
      },
      onPanResponderMove: (_, gestureState) => {
        translateX.setValue(gestureState.dx);
      },
      onPanResponderRelease: (_, gestureState) => {
        finishSwipe(gestureState.dx);
      },
      onPanResponderTerminate: (_, gestureState) => {
        finishSwipe(gestureState.dx);
      },
    })
  ).current;

  function finishSwipe(dx: number) {
    const shouldDelete = onDelete && Math.abs(dx) >= DELETE_THRESHOLD;
    const direction = dx >= 0 ? 1 : -1;

    if (shouldDelete) {
      confirmSwipeDelete(direction);
      return;
    }

    resetSwipe();
  }

  const handlePress = () => {
    if (!isSwiping.current && !didSwipe.current) {
      onPress();
    }
  };

  return (
    <View style={styles.container}>
      <Animated.View
        pointerEvents="none"
        style={[
          styles.deleteContainer,
          {
            backgroundColor: colors.danger,
            opacity: deleteBackgroundOpacity,
          },
        ]}
      >
        <View style={styles.deleteTextLeft}>
          <Text style={[styles.deleteText, { color: colors.dangerForeground }]}>Sil</Text>
        </View>
        <View style={styles.deleteTextRight}>
          <Text style={[styles.deleteText, { color: colors.dangerForeground }]}>Sil</Text>
        </View>
      </Animated.View>
      <Animated.View
        style={[
          styles.cardWrapper,
          {
            transform: [{ translateX }],
          },
        ]}
        {...panResponder.panHandlers}
      >
        <Pressable
          style={({ pressed }) => [
            styles.card,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
            },
            pressed && styles.pressed,
          ]}
          onPress={handlePress}
        >
          <View style={styles.content}>
            <Text
              style={[styles.title, { color: colors.textPrimary }]}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {note.title}
            </Text>
            <Text
              style={[styles.preview, { color: colors.textSecondary }]}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {truncateText(note.content, 50)}
            </Text>
            <Text style={[styles.date, { color: colors.textSecondary }]}>
              {formatDate(note.createdAt)}
            </Text>
          </View>
          <Text style={[styles.chevron, { color: colors.textSecondary }]}>›</Text>
        </Pressable>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 13,
    overflow: 'hidden',
  },
  deleteContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    borderRadius: RADIUS.card,
  },
  deleteTextLeft: {
    position: 'absolute',
    left: SPACING.xl,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  },
  deleteTextRight: {
    position: 'absolute',
    right: SPACING.xl,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  },
  deleteText: {
    fontSize: 16,
    fontWeight: '600',
  },
  cardWrapper: {
    width: '100%',
  },
  card: {
    minHeight: 96,
    borderRadius: RADIUS.card,
    borderWidth: 1,
    paddingHorizontal: 15,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
    ...SHADOWS.card,
  },
  pressed: {
    opacity: 0.7,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: TYPOGRAPHY.noteTitle.fontSize,
    fontWeight: TYPOGRAPHY.noteTitle.fontWeight,
    lineHeight: TYPOGRAPHY.noteTitle.lineHeight,
    marginBottom: 2,
  },
  preview: {
    fontSize: TYPOGRAPHY.body.fontSize,
    fontWeight: TYPOGRAPHY.body.fontWeight,
    lineHeight: TYPOGRAPHY.body.lineHeight,
    marginBottom: 5,
  },
  date: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    fontWeight: TYPOGRAPHY.caption.fontWeight,
    lineHeight: TYPOGRAPHY.caption.lineHeight,
  },
  chevron: {
    fontSize: 26,
    fontWeight: '600',
    marginLeft: SPACING.sm,
    marginRight: -1,
  },
});
