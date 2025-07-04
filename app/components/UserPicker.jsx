import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet, ScrollView, Dimensions, Platform } from 'react-native';

const { width, height } = Dimensions.get('window');

// Base font size based on screen width for more fluid scaling max = 20
const baseFontSize = Math.min(20, width / 50);

// UserPicker Component
const UserPicker = ({ users, onUserSelect, selectedUser }) => {
    const [isOpen, setIsOpen] = useState(false);
    const displayLabel = selectedUser ? selectedUser.name : 'SELECCIONAR USUARIO';

    return (
        <View style={styles.pickerContainer}>
            <TouchableOpacity
                style={styles.pickerButton}
                onPress={() => setIsOpen(true)}
                activeOpacity={0.7}
            >
                <View style={styles.pickerButtonContent}>
                    <Text style={styles.pickerIcon}>👤</Text>
                    <Text
                        style={styles.pickerLabel}
                        numberOfLines={2}
                        ellipsizeMode="middle"
                        adjustsFontSizeToFit
                        minimumFontScale={0.6}
                    >
                        {displayLabel}
                    </Text>
                </View>
                <Text style={styles.dropdownArrow}>▼</Text>
            </TouchableOpacity>

            {isOpen && (
                <UserListPopup
                    users={users}
                    onSelect={(user) => {
                        onUserSelect(user);
                        setIsOpen(false);
                    }}
                    onClose={() => setIsOpen(false)}
                />
            )}
        </View>
    );
};

// UserListPopup Component
const UserListPopup = ({ users, onSelect, onClose }) => {
    return (
        <Modal
            animationType="fade"
            transparent={true}
            visible={true}
            onRequestClose={onClose}
        >
            <TouchableOpacity
                style={styles.modalOverlay}
                activeOpacity={1}
                onPress={onClose}
            >
                <View
                    style={styles.modalContent}
                    onStartShouldSetResponder={() => true}
                >
                    <Text style={styles.modalTitle}>Seleccionar Usuario</Text>
                    <ScrollView style={styles.userListScrollView}>
                        {users.map((user) => (
                            <TouchableOpacity
                                key={user.id}
                                style={styles.userListItemButton}
                                onPress={() => onSelect(user)}
                                activeOpacity={0.7}
                            >
                                <Text
                                    style={styles.userListItemText}
                                    numberOfLines={2}
                                    ellipsizeMode="middle"
                                    adjustsFontSizeToFit
                                    minimumFontScale={0.6}
                                >
                                    {user.name}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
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

// Styles with responsive enhancements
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
        paddingVertical: width > 768 ? baseFontSize * 1.2 : (width > 480 ? baseFontSize * 1.0 : baseFontSize * 0.8),
        paddingHorizontal: width > 768 ? baseFontSize * 1.2 : (width > 480 ? baseFontSize * 1.0 : baseFontSize * 0.8),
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
    dropdownArrow: {
        fontSize: baseFontSize * 1.2,
        color: '#4B5563',
        marginLeft: baseFontSize * 0.5,
        flexShrink: 0,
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
        paddingVertical: width * 0.05,
        paddingHorizontal: width * 0.04,
        width: '95%', // Use more horizontal space
        maxHeight: height * 0.85, // Use more vertical space
        maxWidth: width > 1024 ? 768 : (width > 768 ? 640 : (width > 640 ? 512 : 384)), // Larger max widths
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
        fontSize: baseFontSize * 1.6, // Slightly bigger title
        fontWeight: '700',
        marginBottom: width * 0.04,
        textAlign: 'center',
        color: '#1F2937',
    },
    userListScrollView: {
        maxHeight: height * 0.6, // Allow scroll area to take more space
    },
    userListItemButton: {
        width: '100%',
        paddingVertical: baseFontSize * 2,
        paddingHorizontal: baseFontSize * 1,
        backgroundColor: '#E8F5E9',
        borderRadius: 12,
        marginBottom: width * 0.02,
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
    userListItemText: {
        fontSize: baseFontSize * 1.5, // Slightly bigger text for readability
        fontWeight: '600',
        color: '#2E7D32',
    },
    closeButton: {
        marginTop: width * 0.06,
        width: '100%',
        paddingVertical: baseFontSize * 0.8,
        paddingHorizontal: baseFontSize * 1,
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

export default UserPicker;
