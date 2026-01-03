import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Alert,
  SafeAreaView,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const [targetNumber, setTargetNumber] = useState(null);
  const [attempts, setAttempts] = useState(3);
  const [gameOver, setGameOver] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const [guessedNumbers, setGuessedNumbers] = useState([]);

  useEffect(() => {
    startNewGame();
  }, []);

  const startNewGame = () => {
    const randomNumber = Math.floor(Math.random() * 10) + 1;
    setTargetNumber(randomNumber);
    setAttempts(3);
    setGameOver(false);
    setGameWon(false);
    setGuessedNumbers([]);
  };

  const handleGuess = (number) => {
    if (gameOver || gameWon) {
      return;
    }

    if (guessedNumbers.includes(number)) {
      Alert.alert('Already Guessed', 'You have already guessed this number!');
      return;
    }

    const newGuessedNumbers = [...guessedNumbers, number];
    setGuessedNumbers(newGuessedNumbers);

    if (number === targetNumber) {
      setGameWon(true);
      setGameOver(true);
      Alert.alert('🎉 Congratulations!', 'You won!', [
        { text: 'Play Again', onPress: startNewGame },
      ]);
    } else {
      const remainingAttempts = attempts - 1;
      setAttempts(remainingAttempts);

      if (remainingAttempts === 0) {
        setGameOver(true);
        Alert.alert(
          'Game Over',
          `Sorry, better luck next time! The number was ${targetNumber}.`,
          [{ text: 'Try Again', onPress: startNewGame }]
        );
      } else {
        Alert.alert(
          'Wrong Guess',
          `Try again! You have ${remainingAttempts} attempt${remainingAttempts > 1 ? 's' : ''} left.`
        );
      }
    }
  };

  const getButtonStyle = (number) => {
    if (guessedNumbers.includes(number)) {
      if (number === targetNumber && gameWon) {
        return [styles.numberButton, styles.correctButton];
      }
      return [styles.numberButton, styles.guessedButton];
    }
    if (gameOver) {
      return [styles.numberButton, styles.disabledButton];
    }
    return [styles.numberButton, styles.activeButton];
  };

  const getButtonTextStyle = (number) => {
    if (guessedNumbers.includes(number) && number === targetNumber && gameWon) {
      return styles.correctButtonText;
    }
    if (guessedNumbers.includes(number) || gameOver) {
      return styles.disabledButtonText;
    }
    return styles.activeButtonText;
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <View style={styles.content}>
        <Text style={styles.title}>Number Guessing Game</Text>
        <Text style={styles.subtitle}>Guess a number between 1 and 10</Text>

        <View style={styles.statusContainer}>
          <View style={styles.statusBox}>
            <Text style={styles.statusLabel}>Attempts Left</Text>
            <Text style={styles.statusValue}>{attempts}</Text>
          </View>
          {gameWon && (
            <View style={[styles.statusBox, styles.winBox]}>
              <Text style={styles.winText}>🎉 You Won! 🎉</Text>
            </View>
          )}
          {gameOver && !gameWon && (
            <View style={[styles.statusBox, styles.loseBox]}>
              <Text style={styles.loseText}>Game Over</Text>
            </View>
          )}
        </View>

        <View style={styles.numberGrid}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((number) => (
            <TouchableOpacity
              key={number}
              style={getButtonStyle(number)}
              onPress={() => handleGuess(number)}
              disabled={gameOver || gameWon || guessedNumbers.includes(number)}
            >
              <Text style={getButtonTextStyle(number)}>{number}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.resetButton} onPress={startNewGame}>
          <Text style={styles.resetButtonText}>New Game</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
    marginBottom: 30,
    textAlign: 'center',
  },
  statusContainer: {
    width: '100%',
    marginBottom: 30,
    alignItems: 'center',
  },
  statusBox: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    width: '100%',
    maxWidth: 300,
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  statusLabel: {
    fontSize: 16,
    color: '#666',
    marginBottom: 5,
  },
  statusValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  winBox: {
    backgroundColor: '#4CAF50',
  },
  winText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  loseBox: {
    backgroundColor: '#f44336',
  },
  loseText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  numberGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    width: '100%',
    maxWidth: 350,
    marginBottom: 30,
  },
  numberButton: {
    width: 60,
    height: 60,
    margin: 8,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  activeButton: {
    backgroundColor: '#2196F3',
  },
  activeButtonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  guessedButton: {
    backgroundColor: '#e0e0e0',
  },
  disabledButton: {
    backgroundColor: '#e0e0e0',
  },
  disabledButtonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#999',
  },
  correctButton: {
    backgroundColor: '#4CAF50',
  },
  correctButtonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  resetButton: {
    backgroundColor: '#FF9800',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  resetButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
});

