import { useState } from "react";
import { View } from "react-native";
import NumberPad from "../src/components/Numpad";
import TextStyle from "../src/components/Text";

const styles = {
	container: {
		flex: 1,
		justifyContent: 'space-between',
		alignItems: 'center',
		width: '100%',
		height: '100%',
		paddingHorizontal: 16,
		paddingVertical: 20,
	},
	display: {
		width: '100%',
		backgroundColor: '#1a1a1a',
		borderRadius: 10,
		padding: 30,
		alignItems: 'flex-end',
		justifyContent: 'center',
		minHeight: 150,
	},
};

export default function Index() {
	const [display, setDisplay] = useState("0");
	const [previousValue, setPreviousValue] = useState<number | null>(null);
	const [operation, setOperation] = useState<string | null>(null);
	const [waitingForNewValue, setWaitingForNewValue] = useState(false);

	const handleNumPress = (num: string | 'BACKSPACE' | '=' | '+' | '-' | '×' | '÷') => {
		if (num === 'BACKSPACE') {
			setDisplay(prev => prev.length > 1 ? prev.slice(0, -1) : '0');
			return;
		}

		if (num === '=') {
			handleEquals();
			return;
		}

		if (num === '+' || num === '-' || num === '×' || num === '÷') {
			handleOperation(num);
			return;
		}

		if (waitingForNewValue) {
			setDisplay(num);
			setWaitingForNewValue(false);
		} else {
			setDisplay(prev => prev === '0' ? num : prev + num);
		}
	};

	const handleOperation = (op: string) => {
		const currentValue = parseFloat(display);

		if (previousValue === null) {
			setPreviousValue(currentValue);
		} else if (operation) {
			const result = calculate(previousValue, currentValue, operation);
			setDisplay(String(result));
			setPreviousValue(result);
		}

		setOperation(op);
		setWaitingForNewValue(true);
	};

	const calculate = (prev: number, current: number, op: string): number => {
		switch (op) {
			case '+':
				return prev + current;
			case '-':
				return prev - current;
			case '×':
				return prev * current;
			case '÷':
				return current !== 0 ? prev / current : 0;
			default:
				return current;
		}
	};

	const handleEquals = () => {
		if (operation && previousValue !== null) {
			const currentValue = parseFloat(display);
			const result = calculate(previousValue, currentValue, operation);
			setDisplay(String(result));
			setPreviousValue(null);
			setOperation(null);
			setWaitingForNewValue(true);
		}
	};

	return (
		<View style={styles.container}>
			<View style={styles.display}>
				<TextStyle title color="#ffffff">
					{display}
				</TextStyle>
			</View>

			<NumberPad onPress={handleNumPress} />
		</View>
	);
}
