import * as React from 'react';
import { Text, View, StyleSheet, 
  ImageBackground, Image,  
  Platform, TouchableOpacity, Modal, 
  TextInput, Pressable } from 'react-native';
import Containers from '../Components/Containers';
import { WireGuardConfigInterface, WireGuardConfigPeer } from '../Utility/Types';
import WireGuard from '../Utility/WireGuard';


const NewView: React.FC = () => {
  const [connected, setConnected] = React.useState(false);
  const [showPrompt, setShowPrompt] = React.useState(false);
  const [promptValue, setPromptValue] = React.useState<string>('');
  const [wgConfigJson, setWgConfigJson] = React.useState<{ config: { interface: WireGuardConfigInterface; Peer: WireGuardConfigPeer } } | undefined>();
  const [wgConfig, setWgConfig] = React.useState('');
  const [refresh, setRefresh] = React.useState(0);
  const [uptime, setUptime] = React.useState<number>(0);
  const [tunnel, setTunnel] = React.useState<WireGuard>(new WireGuard());

  // Every useEffect check if wgConfigJson is not undefined then set to connected if it is 
  // Queue for fixmymusic instead of uptime button
  // Have a useEffect to check if a vpn connection is active right now



  React.useEffect(() => {
    if (tunnel.wgConfigJson != undefined && connected == false) {
      console.log("new method")
      tunnel.connect();
      setConnected(true)
    }
    else if (tunnel.wgConfigJson != undefined && connected == true) {
      console.log('in destroy')
      tunnel.disconnect();
      setConnected(false);
    }
  }, [ refresh ]);

  return (
    <>
      <View style={styles.BlackBar}></View>
      <ImageBackground source={require('../Images/background.png')} style={styles.ImageStyle}>
        <View style={styles.BoxContainers}>
          <Containers height={250}>
            <Text style={styles.FixMusicHeading}>
              Fix My Music
            </Text>
            <Text style={styles.FixMusicDesc}>
                  Fix My Music is an app that fixes music streaming
                  on college campuses, dorms, and large networks
                  that are not properly setup. It allows for 
                  seemless listening and isolates your device
                  from the other devices on the network.
            </Text>
            <Image source={require("../Images/fixmusicimage.png")} style={styles.FixMusicImage} />
          </Containers>
          
          <TouchableOpacity onPress={() => {
            if (tunnel.wgConfigJson == undefined) {
              setShowPrompt(true);
            }
            else {
              setRefresh(e => e + 1);
            }
          }}>
            <Containers height={75} containerColor={connected ? "#57ff62ff" : "red"}>
                <View style={styles.ContainersView}>
                  <Image source={require("../Images/restart.png")} style={styles.ButtonIcon}>
                  </Image>
                  <Text style={{
                    marginRight: 45,
                    color: "black"
                  }}>{ connected ? "Connected" : "Disconnected" }</Text>
                  <View></View>
                </View>
            </Containers>
          </TouchableOpacity>
          
          <TouchableOpacity onPress={() => {
            // Open the input prompt modal instead of native Alert.prompt (cross-platform)
            setPromptValue('');
            setShowPrompt(true);

          }}>
            <Containers height={75}>
              <View style={styles.ContainersView}>
                <Image source={require("../Images/folder-settings.png")} style={styles.ButtonIcon}>
                </Image>

                <Text style={styles.FixRightMargin}>Configuration</Text>
                <View>

                </View>
              </View>
            </Containers>
          </TouchableOpacity>

          {/* Cross-platform input Modal */}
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
                      .then((body) => {
                        let inter = body.config.interface;
                        let peer = body.config.Peer;
                        let configString = `[Interface]\nAddress = ${inter.Address}\nDNS = ${inter.DNS}\nPrivateKey = ${inter.PrivateKey}\n\n[Peer]\nEndpoint = ${peer.Endpoint}\nAllowedIPs = 0.0.0.0/0\nPublicKey = ${peer.PublicKey}`;
                        
                        tunnel.wgConfig = configString;
                        tunnel.wgConfigJson = body;

                        setRefresh(e => e + 1);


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

          <Containers height={75}>
            <View style={styles.ContainersView}>
              <Image source={require("../Images/clock.png")} style={styles.ButtonIcon}>
              </Image>
                <View style={styles.FixRightMargin}>
                  <Text>Uptime</Text>
                  <Text style={{textAlign:"center"}}>01:23</Text>
                </View>
              <View>
              </View>
            </View>
          </Containers>
        </View>
        <Text style={{bottom: 35,textAlign: "center"}}>Aurum Innovations LLC | BETA 1.1</Text>
      </ImageBackground>
    </>
  )
}

// StyleSheet

const styles = StyleSheet.create({
  BlackBar: {
    backgroundColor: "black",
    height: 35
  },
    ImageStyle: {
        flex: 1,
        width: '100%', 
        height: '100%',
  },
  BoxContainers: {
    display: "flex",
    height: "100%",
    width: "100%",
    alignContent: "center",
    justifyContent: "center",
    alignItems: "center"
  },
  SmallButton: {
    flex: 1,
    display: "flex",
    alignContent: "center",
    alignItems: "center",
    justifyContent: 'center',
  },
  FixRightMargin: {
    marginRight: 45,
  },
  ButtonIcon: {
    height: 25,
    width: 25,
    left: 0,
    marginLeft: 20
  },

  // Specific Classes

  FixMusicHeading: {
    fontSize: 30,
    fontWeight: 500,
    textAlign: "center",
    marginTop: 15,
    color: "#000000ff"
  },
  FixMusicDesc: {
    textAlign: "center",
    marginLeft: 30,
    marginRight: 30,
  }, 
  FixMusicImage: {
    marginLeft: "auto",
    marginRight: "auto",
    height: 80,
    width: 155,
    marginTop: 10,
    borderRadius: 20
  },
  ContainersView: {
    flex: 1,
    display: "flex",
    alignContent: "space-between",
    alignItems: "center",
    justifyContent: 'space-between',
    flexDirection: "row",
    width: "100%",
  },
  // Modal styles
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

export default NewView;
