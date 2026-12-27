import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import React, {forwardRef, useImperativeHandle, useRef} from 'react';
import {StyleSheet, TextInput, View, Pressable, findNodeHandle} from 'react-native';
import {BlurView} from 'expo-blur';
import {useM3Colors} from '../../theme/M3PaletteContext';
import {isLightHex} from '../../theme/seeds';
interface SearchFieldProps {
  value: string;
  onChangeText: (value: string) => void;
  onSubmit: (value: string) => void;
  onClear?: () => void;
  onFocusChange?: (focused: boolean) => void;
  placeholder?: string;
  nextFocusDown?: number | null;
  nextFocusUp?: number | null;
  nextFocusLeft?: number | null;
  nextFocusRight?: number | null;
  onNodeHandle?: (handle: number | null) => void;
  hasTVPreferredFocus?: boolean;
}

export interface SearchFieldRef {
  focus: () => void;
  blur: () => void;
  getNodeHandle: () => number | null;
}

export default forwardRef<SearchFieldRef, SearchFieldProps>(function SearchField(
  {value, onChangeText, onSubmit, onClear, onFocusChange, placeholder = 'Search', onNodeHandle},
  ref,
) {
  const input = useRef<TextInput>(null);
  const c = useM3Colors();
  const isLight = isLightHex(c.background);
  useImperativeHandle(ref, () => ({
    focus: () => input.current?.focus(),
    blur: () => input.current?.blur(),
    getNodeHandle: () => findNodeHandle(input.current),
  }));
  return (
    <View
      style={{
        width: '100%',
        borderRadius: 26,
        overflow: 'hidden',
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: isLight
          ? 'rgba(255, 255, 255, 0.7)'
          : 'rgba(255, 255, 255, 0.2)',
        backgroundColor: isLight
          ? 'rgba(255, 255, 255, 0.5)'
          : 'rgba(20, 20, 20, 0.45)',
      }}>
      <BlurView
        tint={
          isLight
            ? 'systemUltraThinMaterialLight'
            : 'systemUltraThinMaterialDark'
        }
        intensity={45}
        style={StyleSheet.absoluteFill}
      />
      <View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          {
            backgroundColor: isLight
              ? 'rgba(255, 255, 255, 0.35)'
              : 'rgba(229, 9, 20, 0.08)',
          },
        ]}
      />
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          width: '100%',
          paddingHorizontal: 14,
        }}>
        <MaterialCommunityIcons
          name="magnify"
          size={22}
          color={c.onSurfaceVariant}
          style={{marginRight: 10}}
        />
        <TextInput
          ref={input}
          accessibilityLabel={placeholder}
          value={value}
          onChangeText={onChangeText}
          onLayout={() => onNodeHandle?.(findNodeHandle(input.current))}
          onSubmitEditing={() => onSubmit(value)}
          onFocus={() => onFocusChange?.(true)}
          onBlur={() => onFocusChange?.(false)}
          placeholder={placeholder}
          placeholderTextColor={c.onSurfaceVariant}
          returnKeyType="search"
          autoCorrect={false}
          autoCapitalize="none"
          selectionColor={c.primary}
          style={{flex: 1, minHeight: 52, fontSize: 16, color: c.onSurface}}
        />
        {!!value && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Clear search"
            onPress={() => {
              onChangeText('');
              onClear?.();
            }}
            style={{
              minHeight: 44,
              minWidth: 44,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <MaterialCommunityIcons
              name="close"
              size={20}
              color={c.onSurfaceVariant}
            />
          </Pressable>
        )}
      </View>
    </View>
  );
});
