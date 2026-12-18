package com.fixyourmusic;

import static com.wireguard.android.backend.Tunnel.State.DOWN;
import static com.wireguard.android.backend.Tunnel.State.UP;

import android.content.Context;
import android.content.Intent;
import android.os.AsyncTask;
import android.util.Log;
import android.view.View;
import androidx.annotation.NonNull;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.modules.core.DeviceEventManagerModule;
import com.wireguard.android.backend.Backend;
import com.wireguard.android.backend.GoBackend;
import com.wireguard.android.backend.Tunnel;
import com.wireguard.config.Config;
import com.wireguard.config.InetAddresses;
import com.wireguard.config.InetEndpoint;
import com.wireguard.config.InetNetwork;
import com.wireguard.config.Interface;
import com.wireguard.config.Peer;
import com.wireguard.crypto.KeyPair;


public class FixMusicTunnel extends ReactContextBaseJavaModule  {
    FixMusicTunnel(ReactApplicationContext context) {
        super(context);
    }

    private final KeyPair keys = new KeyPair();
    private Backend backend = new GoBackend(this.getReactApplicationContext());
    private Tunnel tunnel = new WgTunnel();

    @NonNull
    @Override
    public String getName() {
        return "FixMusicTunnel";
    }

    public Config buildConfig(String iAddress, String iPrivateKey, String pPublicKey, String pEndpoint) {
        Config.Builder configBuilder = new Config.Builder();
        Interface.Builder interfaceBuilder = new Interface.Builder();
        Peer.Builder peerBuilder = new Peer.Builder();


        try {
            configBuilder
                    .setInterface(interfaceBuilder
                            .addAddress(InetNetwork.parse(iAddress))
//                            .parsePrivateKey(keys.getPrivateKey().toBase64())
                            .parsePrivateKey(iPrivateKey)
                            .addDnsServer(InetAddresses.parse("8.8.8.8"))
                            .build()
                    )
                    .addPeer(peerBuilder
//                            .parsePublicKey(keys.getPublicKey().toBase64())
                            .parsePublicKey(pPublicKey)
                            .addAllowedIp(InetNetwork.parse("0.0.0.0/0"))
                            .setEndpoint(InetEndpoint.parse(pEndpoint))
                            .build()
                    );

        } catch (Exception e) {
            e.printStackTrace();
        }

        return configBuilder.build();
    }

    @ReactMethod(isBlockingSynchronousMethod = true)
    public String passPublicKeyToFrontEnd() {
        return keys.getPublicKey().toBase64();
    }


    @ReactMethod(isBlockingSynchronousMethod = true)
    public void connectToTunnel(String iAddress, String iPrivateKey, String pPublicKey, String pEndpoint)  {
        Log.d("connectToTunnel", "In method");
//        Tunnel tunnel = new WgTunnel();
        Intent intent = GoBackend.VpnService.prepare(this.getReactApplicationContext());
//        Backend backend = new GoBackend(this.getReactApplicationContext());

        if(intent != null) {
            this.getReactApplicationContext().startActivityForResult(intent, 0, null);
        }
        AsyncTask.execute(new Runnable() {
            @Override
            public void run() {
                try {
                    backend.setState(tunnel, UP, buildConfig(iAddress, iPrivateKey, pPublicKey, pEndpoint));

                } catch (Exception e) {
                    e.printStackTrace();
                }
            }
        });
    }

    @ReactMethod(isBlockingSynchronousMethod = true)
    public void removeTunnel() {
        try {
            backend.setState(tunnel, DOWN, null);

        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    @ReactMethod(isBlockingSynchronousMethod = true)
    public void createTest() {
        Log.d("Fuck", "FUCK");
    }
}