export interface WireGuardConfigInterface {
    PrivateKey: string;
    Address: string;
    DNS: string;
}

export interface WireGuardConfigPeer {
    PublicKey: string;
    Endpoint: string;
}

export interface WireGuardConfig {
    config: {
        interface: WireGuardConfigInterface;
        Peer: WireGuardConfigPeer;
    }
}
