import { TextProps } from 'react-native';
import styled from 'styled-components/native';

interface StyledTextProps extends TextProps {
  color?: string;
  margin?: number | string;
  padding?: number | string;
  title?: boolean;
  large?: boolean;
  medium?: boolean;
  mid?: boolean;
  small?: boolean;
  tiny?: boolean;
  light?: boolean;
  bold?: boolean;
  heavy?: boolean;
  black?: boolean;
  center?: boolean;
  right?: boolean;
}

export default function TextStyle({ ...props }: StyledTextProps) {
    return <Text {...props}> {props.children} </Text>;
}

const Text = styled.Text<StyledTextProps>`
    color: ${(props) => props.color ?? "#DBDBDB"};
    margin: ${(props) => props.margin ?? 0};
    padding: ${(props) => props.padding ?? 0};

    ${({ title, large, medium, mid, small, tiny }) => {
        switch (true) {
            case title:
                return `font-size: 32px;`;
            case large:
                return `font-size: 18px;`;
            case medium:
                return `font-size: 15px;`;
            case mid:
                return `font-size: 14px;`;
            case small:
                return `font-size: 11px;`;
            case tiny:
                return `font-size: 10px;`;
            default:
                return `font-size: 13px;`;
        }
    }}

    ${({ light, bold, heavy, black }) => {
        switch (true) {
            case light:
                return `font-weight: 200;`;
            case bold:
                return `font-weight: 600;`;
            case heavy:
                return `font-weight: 700;`;
            case black:
                return `font-weight: 900;`;
            default:
                return `font-weight: 400;`;
        }
    }}

    ${({ center, right }) => {
        switch (true) {
            case center:
                return `text-align: center;`;
            case right:
                return `text-align: right;`;
            default:
                return `text-align: left;`;
        }
    }}
`;