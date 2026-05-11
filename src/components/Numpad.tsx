import { MaterialIcons } from '@expo/vector-icons';
import { Dimensions, TouchableOpacity, View } from 'react-native';
import styled from 'styled-components/native';

const SCREEN_WIDTH = Dimensions.get('window').width;
const SCREEN_HEIGHT = Dimensions.get('window').height;
const KEY_SIZE = Math.floor((SCREEN_WIDTH - 100) / 4);

const BUTTONS = [
  '7', '8', '9', '+',
  '4', '5', '6', '-',
  '1', '2', '3', '×',
  'BACKSPACE', '0', '=', '÷',
];

interface NumberPadProps {
  onPress: (item: string | 'BACKSPACE' | '=' | '+' | '-' | '×' | '÷') => void;
}

export default function NumberPad({ onPress }: NumberPadProps) {
  return (
    <KeyPad>
      {BUTTONS.map((item, index) => {
        if (item === 'BACKSPACE') {
          return (
            <Key key={index} size={KEY_SIZE} onPress={() => onPress('BACKSPACE')} activeOpacity={0.6}>
              <MaterialIcons name="backspace" size={24} color="#ffffff" />
            </Key>
          );
        }

        if (item === '=' || item === '+' || item === '-' || item === '×' || item === '÷') {
          return (
            <OperationKey key={index} size={KEY_SIZE} onPress={() => onPress(item)} activeOpacity={0.6}>
              <KeyLabel>{item}</KeyLabel>
            </OperationKey>
          );
        }

        return (
          <Key key={index} size={KEY_SIZE} onPress={() => onPress(item)} activeOpacity={0.6}>
            <KeyLabel>{item}</KeyLabel>
          </Key>
        );
      })}
    </KeyPad>
  );
}

interface KeyProps {
  size: number;
}

const KeyPad = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  padding: 16px;
  border-radius: 10px;
  width: 100%;
  justify-content: center;
  gap: 12px;
`;

const Key = styled(TouchableOpacity)<KeyProps>`
  width: ${(p: KeyProps) => p.size}px;
  height: ${(p: KeyProps) => p.size}px;
  align-items: center;
  justify-content: center;
  background-color: #007AFF;
  border-radius: 8px;
`;

const OperationKey = styled(TouchableOpacity)<KeyProps>`
  width: ${(p: KeyProps) => p.size}px;
  height: ${(p: KeyProps) => p.size}px;
  align-items: center;
  justify-content: center;
  background-color: #ff9500;
  border-radius: 8px;
`;

const EmptyKey = styled(View)<KeyProps>`
  width: ${(p: KeyProps) => p.size}px;
  height: ${(p: KeyProps) => p.size}px;
`;

const KeyLabel = styled.Text`
  color: #ffffff;
  font-size: 28px;
  font-weight: 300;
`;