import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import CalcButton from './src/components/CalcButton';
import HistoryModal from './src/components/HistoryModal';
import {
  calculateBinary,
  formatDisplayNumber,
} from './src/utils/calculatorEngine';

export default function App() {
  const { width } = useWindowDimensions();

  // Compute responsive circular button diameter for 4 columns
  const horizontalPadding = 24;
  const columnGap = 14;
  const maxGridWidth = Math.min(width, 430);
  const buttonSize = Math.floor(
    (maxGridWidth - horizontalPadding * 2 - columnGap * 3) / 4
  );

  // Calculator state
  const [currentValue, setCurrentValue] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForNext, setWaitingForNext] = useState(false);
  const [expression, setExpression] = useState('');
  const [history, setHistory] = useState([]);
  const [historyVisible, setHistoryVisible] = useState(false);
  const [showExtras, setShowExtras] = useState(false);

  // Handle digit taps (0-9)
  function handleDigit(digit) {
    if (currentValue === 'Error') {
      setCurrentValue(digit);
      setExpression('');
      setWaitingForNext(false);
      return;
    }

    if (waitingForNext) {
      setCurrentValue(digit);
      setWaitingForNext(false);
    } else {
      setCurrentValue((prev) => (prev === '0' ? digit : prev + digit));
    }
  }

  // Handle decimal point
  function handleDecimal() {
    if (currentValue === 'Error') {
      setCurrentValue('0.');
      setExpression('');
      setWaitingForNext(false);
      return;
    }

    if (waitingForNext) {
      setCurrentValue('0.');
      setWaitingForNext(false);
      return;
    }

    if (!currentValue.includes('.')) {
      setCurrentValue((prev) => prev + '.');
    }
  }

  // Handle AC (All Clear)
  function handleClear() {
    setCurrentValue('0');
    setPreviousValue(null);
    setOperator(null);
    setWaitingForNext(false);
    setExpression('');
  }

  // Handle Backspace (one digit at a time)
  function handleBackspace() {
    if (currentValue === 'Error' || waitingForNext) {
      setCurrentValue('0');
      setWaitingForNext(false);
      return;
    }

    if (currentValue.length <= 1 || (currentValue.length === 2 && currentValue.startsWith('-'))) {
      setCurrentValue('0');
    } else {
      setCurrentValue((prev) => prev.slice(0, -1));
    }
  }

  // Toggle positive / negative sign
  function handleToggleSign() {
    if (currentValue === '0' || currentValue === 'Error') return;
    setCurrentValue((prev) => (prev.startsWith('-') ? prev.slice(1) : `-${prev}`));
  }

  // Convert current number to percentage
  function handlePercent() {
    if (currentValue === 'Error') return;
    const numeric = parseFloat(currentValue);
    if (Number.isNaN(numeric)) return;

    const percentValue =
      previousValue !== null && operator
        ? (parseFloat(previousValue) * numeric) / 100
        : numeric / 100;

    setCurrentValue(String(parseFloat(percentValue.toFixed(10))));
  }

  // Extra quick functions toggled by the calculator icon button
  function handleSquare() {
    if (currentValue === 'Error') return;
    const n = parseFloat(currentValue);
    if (Number.isNaN(n)) return;
    const squared = String(parseFloat((n * n).toFixed(10)));
    setExpression(`sqr(${formatDisplayNumber(currentValue)})`);
    setCurrentValue(squared);
    setWaitingForNext(true);
  }

  function handleSquareRoot() {
    if (currentValue === 'Error') return;
    const n = parseFloat(currentValue);
    if (Number.isNaN(n) || n < 0) {
      setCurrentValue('Error');
      return;
    }
    const root = String(parseFloat(Math.sqrt(n).toFixed(10)));
    setExpression(`√(${formatDisplayNumber(currentValue)})`);
    setCurrentValue(root);
    setWaitingForNext(true);
  }

  // Handle +, -, ×, ÷ operator buttons
  function handleOperator(nextOperator) {
    if (currentValue === 'Error') {
      handleClear();
      return;
    }

    if (previousValue !== null && operator && !waitingForNext) {
      const computed = calculateBinary(previousValue, operator, currentValue);
      setCurrentValue(computed);
      setPreviousValue(computed === 'Error' ? null : computed);
      setOperator(computed === 'Error' ? null : nextOperator);
      setExpression(
        computed === 'Error'
          ? ''
          : `${formatDisplayNumber(computed)} ${nextOperator}`
      );
      setWaitingForNext(true);
      return;
    }

    setPreviousValue(currentValue);
    setOperator(nextOperator);
    setExpression(`${formatDisplayNumber(currentValue)} ${nextOperator}`);
    setWaitingForNext(true);
  }

  // Handle = button
  function handleEquals() {
    if (previousValue === null || !operator) return;

    const fullExpression = `${formatDisplayNumber(
      previousValue
    )} ${operator} ${formatDisplayNumber(currentValue)}`;
    const result = calculateBinary(previousValue, operator, currentValue);

    setExpression(fullExpression);
    setCurrentValue(result);
    setPreviousValue(null);
    setOperator(null);
    setWaitingForNext(true);

    if (result !== 'Error') {
      setHistory((prev) => [
        {
          id: String(Date.now()),
          expression: fullExpression,
          result: formatDisplayNumber(result),
          rawResult: result,
        },
        ...prev,
      ]);
    }
  }

  // Expression text shown above the big main number
  const topExpression =
    operator && previousValue !== null && !waitingForNext
      ? `${formatDisplayNumber(previousValue)} ${operator} ${formatDisplayNumber(currentValue)}`
      : expression;

  return (
    <SafeAreaProvider>
      <View style={styles.root}>
        <StatusBar style="light" />

        <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
          {/* Top Display Section with Teal-to-Black Gradient */}
          <LinearGradient
            colors={['#0A2C37', '#040F14', '#000000']}
            locations={[0, 0.6, 1]}
            style={styles.displaySection}
          >
            {/* Top-left Hamburger Menu */}
            <View style={styles.topBar}>
              <TouchableOpacity
                style={styles.menuBtn}
                onPress={() => setHistoryVisible(true)}
                accessibilityLabel="Open calculation history"
              >
                <View style={styles.menuBar} />
                <View style={styles.menuBar} />
                <View style={styles.menuBar} />
              </TouchableOpacity>
            </View>

            {/* Right-aligned Expression & Result */}
            <View style={styles.displayContainer}>
              <Text
                style={styles.expressionText}
                numberOfLines={1}
                adjustsFontSizeToFit
              >
                {topExpression}
              </Text>
              <Text
                style={styles.resultText}
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.45}
              >
                {formatDisplayNumber(currentValue)}
              </Text>
            </View>
          </LinearGradient>

          {/* Subtle Divider */}
          <View style={styles.divider} />

          {/* Bottom Keypad Section */}
          <View style={styles.keypadSection}>
            {/* Optional Quick Scientific Row toggled by the calculator icon */}
            {showExtras && (
              <View style={styles.extraRow}>
                <TouchableOpacity style={styles.extraPill} onPress={handleSquare}>
                  <Text style={styles.extraText}>x²</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.extraPill} onPress={handleSquareRoot}>
                  <Text style={styles.extraText}>√x</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.extraPill} onPress={handleBackspace}>
                  <MaterialCommunityIcons
                    name="backspace-outline"
                    size={18}
                    color="#E2E8F0"
                  />
                </TouchableOpacity>
              </View>
            )}

            <View style={[styles.grid, { gap: columnGap }]}>
              {/* Row 1: AC, +/-, %, + */}
              <View style={[styles.row, { gap: columnGap }]}>
                <CalcButton
                  label="AC"
                  variant="ac"
                  size={buttonSize}
                  onPress={handleClear}
                />
                <CalcButton
                  label="+/-"
                  variant="operator"
                  size={buttonSize}
                  onPress={handleToggleSign}
                />
                <CalcButton
                  label="%"
                  variant="operator"
                  size={buttonSize}
                  onPress={handlePercent}
                />
                <CalcButton
                  label="+"
                  variant="operator"
                  size={buttonSize}
                  onPress={() => handleOperator('+')}
                />
              </View>

              {/* Row 2: 7, 8, 9, - */}
              <View style={[styles.row, { gap: columnGap }]}>
                <CalcButton label="7" size={buttonSize} onPress={() => handleDigit('7')} />
                <CalcButton label="8" size={buttonSize} onPress={() => handleDigit('8')} />
                <CalcButton label="9" size={buttonSize} onPress={() => handleDigit('9')} />
                <CalcButton
                  label="−"
                  variant="operator"
                  size={buttonSize}
                  onPress={() => handleOperator('-')}
                />
              </View>

              {/* Row 3: 4, 5, 6, × */}
              <View style={[styles.row, { gap: columnGap }]}>
                <CalcButton label="4" size={buttonSize} onPress={() => handleDigit('4')} />
                <CalcButton label="5" size={buttonSize} onPress={() => handleDigit('5')} />
                <CalcButton label="6" size={buttonSize} onPress={() => handleDigit('6')} />
                <CalcButton
                  label="×"
                  variant="operator"
                  size={buttonSize}
                  onPress={() => handleOperator('×')}
                />
              </View>

              {/* Row 4: 1, 2, 3, ÷ */}
              <View style={[styles.row, { gap: columnGap }]}>
                <CalcButton label="1" size={buttonSize} onPress={() => handleDigit('1')} />
                <CalcButton label="2" size={buttonSize} onPress={() => handleDigit('2')} />
                <CalcButton label="3" size={buttonSize} onPress={() => handleDigit('3')} />
                <CalcButton
                  label="÷"
                  variant="operator"
                  size={buttonSize}
                  onPress={() => handleOperator('÷')}
                />
              </View>

              {/* Row 5: ., 0, Extra/Mode icon, = */}
              <View style={[styles.row, { gap: columnGap }]}>
                <CalcButton label="." size={buttonSize} onPress={handleDecimal} />
                <CalcButton label="0" size={buttonSize} onPress={() => handleDigit('0')} />
                <CalcButton
                  label="Extra tools"
                  size={buttonSize}
                  onPress={() => setShowExtras((prev) => !prev)}
                  icon={
                    <MaterialCommunityIcons
                      name="calculator-variant-outline"
                      size={Math.round(buttonSize * 0.36)}
                      color={showExtras ? '#22D366' : '#FFFFFF'}
                    />
                  }
                />
                <CalcButton
                  label="="
                  variant="equals"
                  size={buttonSize}
                  onPress={handleEquals}
                />
              </View>
            </View>
          </View>
        </SafeAreaView>

        {/* Calculation History Modal */}
        <HistoryModal
          visible={historyVisible}
          history={history}
          onClose={() => setHistoryVisible(false)}
          onSelectEntry={(item) => {
            setCurrentValue(item.rawResult);
            setExpression(item.expression);
            setPreviousValue(null);
            setOperator(null);
            setWaitingForNext(true);
            setHistoryVisible(false);
          }}
          onClearHistory={() => setHistory([])}
        />
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#050B0E',
  },
  safeArea: {
    flex: 1,
  },
  displaySection: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 18,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    gap: 5,
  },
  menuBar: {
    width: 24,
    height: 2.5,
    backgroundColor: '#FFFFFF',
    borderRadius: 2,
  },
  displayContainer: {
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    gap: 8,
  },
  expressionText: {
    color: '#8B959A',
    fontSize: 19,
    fontWeight: '400',
    minHeight: 26,
  },
  resultText: {
    color: '#FFFFFF',
    fontSize: 54,
    fontWeight: '400',
    letterSpacing: 0.5,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  keypadSection: {
    backgroundColor: '#050C0F',
    paddingHorizontal: 24,
    paddingTop: 18,
    paddingBottom: 16,
    alignItems: 'center',
  },
  extraRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    width: '100%',
    maxWidth: 430,
    gap: 10,
    marginBottom: 12,
  },
  extraPill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 16,
    backgroundColor: '#172125',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  extraText: {
    color: '#E2E8F0',
    fontSize: 14,
    fontWeight: '600',
  },
  grid: {
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
