import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    Modal,
    StyleSheet,
    Dimensions,
    Platform,
} from 'react-native';

const { width, height } = Dimensions.get('window');
const baseFontSize = Math.min(20, width / 50);

const PasswordInput = ({ password, onPasswordChange, passwordLength = 4 }) => {
    const [isOpen, setIsOpen] = useState(false);

    const displayLabel = password ? '●'.repeat(password.length) : 'Password';

    const handleKeyPress = (key) => {
        if (key === 'DEL') {
            onPasswordChange(password.slice(0, -1));
        } else if (password.length < passwordLength) {
            onPasswordChange(password + key);
        }
    };

    return (
        <View style={styles.pickerContainer}>
            <TouchableOpacity
                style={styles.pickerButton}
                onPress={() => setIsOpen(true)}
                activeOpacity={0.7}
            >
                <View style={styles.pickerButtonContent}>
                    <Text style={styles.pickerIcon}>🔒</Text>
                    <Text style={styles.pickerLabel}>{displayLabel}</Text>
                </View>
            </TouchableOpacity>

            {isOpen && (
                <PasswordPopup
                    password={password}
                    onKeyPress={handleKeyPress}
                    onClose={() => setIsOpen(false)}
                />
            )}
        </View>
    );
};

const PasswordPopup = ({ password, onKeyPress, onClose }) => {
    const keys = [
        ['1', '2', '3'],
        ['4', '5', '6'],
        ['7', '8', '9'],
        ['DEL', '0', ' '],
    ];

    return (
        <Modal animationType="fade" transparent={true} visible={true} onRequestClose={onClose}>
            <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={onClose}>
                <View
                    style={styles.modalContent}
                    onStartShouldSetResponder={() => true}
                >
                    <Text style={styles.modalTitle}>Ingrese su contraseña</Text>
                    <Text style={styles.passwordDots}>
                        {password.replace(/./g, '●')}
                    </Text>
                    <View style={styles.keypad}>
                        {keys.map((row, rowIndex) => (
                            <View key={rowIndex} style={styles.keypadRow}>
                                {row.map((key) => (
                                    <TouchableOpacity
                                        key={key}
                                        style={[
                                            styles.keyButton,
                                            key === 'DEL' && styles.deleteButton,
                                        ]}
                                        onPress={() => onKeyPress(key)}
                                        activeOpacity={0.7}
                                    >
                                        <Text style={styles.keyText}>{key}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        ))}
                    </View>
                    <TouchableOpacity
                        style={styles.closeButton}
                        onPress={onClose}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.closeButtonText}>Cerrar</Text>
                    </TouchableOpacity>
                </View>
            </TouchableOpacity>
        </Modal>
    );
};

const styles = StyleSheet.create({
    pickerContainer: {
        width: '100%',
        zIndex: 10,
    },
    pickerButton: {
        maxHeight: '70px',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        paddingVertical: width > 768 ? baseFontSize * 1.2 : baseFontSize,
        paddingHorizontal: width > 768 ? baseFontSize * 1.2 : baseFontSize,
        backgroundColor: '#F3F4F6',
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#E5E7EB',
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 3 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
            },
            android: {
                elevation: 3,
            },
        }),
    },
    pickerButtonContent: {
        flexDirection: 'row',
        alignItems: 'center',
        flexGrow: 1,
        minWidth: 0,
        flexShrink: 1,
    },
    pickerIcon: {
        fontSize: baseFontSize * 1.8,
        marginRight: baseFontSize * 0.6,
        color: '#4B5563',
    },
    pickerLabel: {
        fontSize: baseFontSize * 1.2,
        fontWeight: '600',
        color: '#1F2937',
        flexShrink: 1,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: width * 0.04,
    },
    modalContent: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        paddingVertical: baseFontSize * 1.2,
        paddingHorizontal: baseFontSize,
        width: width * 0.9,
        maxWidth: 400,
        maxHeight: height * 0.9,
        justifyContent: 'center',
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 10 },
                shadowOpacity: 0.25,
                shadowRadius: 15,
            },
            android: {
                elevation: 12,
            },
        }),
    },
    modalTitle: {
        fontSize: baseFontSize * 1.6,
        fontWeight: '700',
        marginBottom: baseFontSize,
        textAlign: 'center',
        color: '#1Fff37',
        //color: '#1F2937',
        backgroundColor: '#F3F4F6',
    },
    passwordDots: {
        fontSize: baseFontSize * 2,
        textAlign: 'center',
        marginVertical: baseFontSize * 0.5,
        letterSpacing: 8,
    },
    keypad: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    keypadRow: {
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        marginVertical: baseFontSize * 0.2,
        width: '100%',
    },
    keyButton: {
        width: 60,
        height: 60,
        backgroundColor: '#E8F5E9',
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginHorizontal: baseFontSize * 0.3,
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 3,
            },
            android: {
                elevation: 2,
            },
        }),
    },
    deleteButton: {
        backgroundColor: '#FFCDD2',
    },
    keyText: {
        fontSize: baseFontSize * 1.5,
        fontWeight: '600',
        color: '#1F2937',
    },
    closeButton: {
        marginTop: baseFontSize,
        width: '100%',
        paddingVertical: baseFontSize * 0.8,
        backgroundColor: '#E5E7EB',
        borderRadius: 12,
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 3 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
            },
            android: {
                elevation: 3,
            },
        }),
    },
    closeButtonText: {
        fontSize: baseFontSize * 1.2,
        fontWeight: '600',
        color: '#1F2937',
        textAlign: 'center',
    },
});

export default PasswordInput;
