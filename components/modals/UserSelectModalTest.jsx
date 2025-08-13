import { View, Text, Modal, TouchableOpacity } from "react-native"

export const UserSelectModalTest = ({ visible, onClose, users, onUserSelect }) => {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      onRequestClose={onClose}
      presentationStyle="pageSheet" // safe for iOS
    >
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "white" }}>
        <Text style={{ fontSize: 20, marginBottom: 20 }}>Seleccionar Usuario</Text>

        {users.map((user) => (
          <TouchableOpacity
            key={user.id}
            onPress={() => onUserSelect(user)}
            style={{
              padding: 12,
              backgroundColor: "#eee",
              marginVertical: 6,
              borderRadius: 8,
              width: 200,
              alignItems: "center",
            }}
          >
            <Text style={{ fontSize: 16 }}>{user.name}</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          onPress={onClose}
          style={{
            marginTop: 20,
            padding: 12,
            backgroundColor: "#ccc",
            borderRadius: 8,
            width: 100,
            alignItems: "center",
          }}
        >
          <Text>Cerrar</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  )
}
