import { Platform } from "react-native";
import Tunnel from "../../specs/Tunnel"; // For iOS Tunnel Implementation
import { NativeModules } from "react-native";
import { WireGuardConfig } from "./Types";
const { FixMusicTunnel } = NativeModules; // For Android Tunnel Implementation


export default class WireGuard {
    public wgConfig: string;
    public wgConfigJson: WireGuardConfig | undefined;
    public connected: boolean = false;
    public modalVisible: boolean;
    
    constructor() {
        this.wgConfig = "";
        this.wgConfigJson = undefined;
        this.modalVisible = false;
    }

    public connect() {
        if (Platform.OS == "android" && this.wgConfigJson != undefined) {
            let configuration = this.wgConfigJson.config;
            FixMusicTunnel.connectToTunnel(configuration.interface.Address, configuration.interface.PrivateKey, configuration.Peer.PublicKey, configuration.Peer.Endpoint);
        }
        else if (Platform.OS == "ios" && this.wgConfigJson != undefined) {
            Tunnel?.connectToTunnel(this.wgConfig).then(f => console.log(f)).catch(err => console.error(err));
            console.log("connecting while in ios");
        }
    }

    public disconnect() {
        if (this.wgConfigJson == undefined) { return console.error("wgConfigJson is undefined"); }


        let requestOptions = {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                config: this.wgConfigJson
            })
        };


        fetch('https://auruminnovations.org/returnConfig', requestOptions)
        .then(body => console.log(body))
        .catch(err => console.error(err));

        if (Platform.OS == "android") { FixMusicTunnel.removeTunnel(); }
        else if (Platform.OS == "ios") { Tunnel?.removeTunnel(); }

        this.wgConfig = "";
        this.wgConfigJson = undefined;
    }
}
