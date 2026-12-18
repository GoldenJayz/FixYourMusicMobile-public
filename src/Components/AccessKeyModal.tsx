import * as React from 'react';
import { Text, View, StyleSheet, Modal, Pressable, TextInput } from 'react-native';
import WireGuard from '../Utility/WireGuard';

interface AccessKeyModalProps {
    wgClient: WireGuard
}

const AccessKeyModal: React.FC<AccessKeyModalProps> = ({wgClient}: AccessKeyModalProps) => {
    const [promptValue, setPromptValue] = React.useState('');
    const [showPrompt, setShowPrompt] = React.useState(false);

    return (
        <Modal
            visible={showPrompt}
            transparent={true}
            animationType="fade"
            onRequestClose={() => setShowPrompt(false)}
            >
            <View style={styles.modalOverlay}>
                <View style={styles.modalContainer}>
                <Text style={styles.modalTitle}>Enter your access key</Text>
                <Text style={styles.modalMessage}>Enter your access key to confirm</Text>
                <TextInput
                    value={promptValue}
                    onChangeText={setPromptValue}
                    placeholder="Access key"
                    style={styles.modalInput}
                    autoFocus={true}
                    secureTextEntry={true}
                    keyboardType="default"
                />
                <View style={styles.modalButtons}>
                    <Pressable style={[styles.modalButton, styles.cancelButton]} onPress={() => { console.log('Cancel Pressed'); setShowPrompt(false); }}>
                    <Text style={styles.modalButtonText}>Cancel</Text>
                    </Pressable>
                    <Pressable
                    style={[styles.modalButton, styles.destructiveButton, !promptValue ? {opacity: 0.6} : {}]}
                    onPress={() => { 
                        fetch("https://auruminnovations.org/authKey", {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ auth: promptValue })
                        })
                        .then((res) => res.json())
                        .then(async (body) => {
                            let inter = body.config.interface;
                            let peer = body.config.Peer;
                            wgClient.wgConfig = `[Interface]\nPublicKey = ${inter.Address}\nDNS = ${inter.DNS}\nPrivateKey = ${inter.PrivateKey}\n\n[Peer]\nEndpoint = ${peer.Endpoint}\nPublicKey = ${peer.PublicKey}`;
                            wgClient.wgConfigJson = body;


                        });

                        setShowPrompt(false); 
                    }}
                    disabled={!promptValue}
                    >
                    <Text style={[styles.modalButtonText, {color: 'white'}]}>Confirm</Text>
                    </Pressable>
                </View>
                </View>
            </View>
        </Modal>
    )
}

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center'
      },
      modalContainer: {
        width: '85%',
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 16,
        elevation: 5
      },
      modalTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 6
      },
      modalMessage: {
        marginBottom: 12,
        color: '#444'
      },
      modalInput: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 6,
        paddingHorizontal: 8,
        paddingVertical: 6,
        marginBottom: 12,
        color: "black"
      },
      modalButtons: {
        flexDirection: 'row',
        justifyContent: 'flex-end'
      },
      modalButton: {
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 6,
        marginLeft: 8
      },
      cancelButton: {
        backgroundColor: '#eee'
      },
      destructiveButton: {
        backgroundColor: '#007c38ff'
      },
      modalButtonText: {
        color: '#333',
        fontWeight: '600'
      }
});

export default AccessKeyModal;
