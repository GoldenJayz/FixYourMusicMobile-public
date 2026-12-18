//
//  PacketTunnelProvider.swift
//  network-extension
//
//  Created by Jaden Daniels on 9/17/25.
//

import NetworkExtension
import WireGuardKit

enum PacketTunnelProviderError: String, Error {
    case invalidProtocolConfiguration
    case cantParseWgQuickConfig
}

public class PacketTunnelProvider: NEPacketTunnelProvider {
    override init() {
        super.init()
        NSLog("PacketTunnelProvier Init")
    }
    private lazy var adapter: WireGuardAdapter = {
        return WireGuardAdapter(with: self) { [weak self] _, message in
            self?.log(message)
        }
    }()
  
  func log(_ message: String) {
      NSLog("WireGuard Tunnel: %@\n", message)
  }
  
    override public func startTunnel(options: [String : NSObject]?, completionHandler: @escaping (Error?) -> Void) {
        // Add code here to start the process of connecting the tunnel.
        NSLog("hi from packettunenl")
      log("starting tunnel")
      
      guard let protocolConfiguration = self.protocolConfiguration as? NETunnelProviderProtocol,
            let providerConfiguration = protocolConfiguration.providerConfiguration,
            let wgQuickConfig = providerConfiguration["wgQuickConfig"] as? String else {
          log("Invalid provider configuration")
          completionHandler(PacketTunnelProviderError.invalidProtocolConfiguration)
          return
      }

      guard let tunnelConfiguration = try? TunnelConfiguration(fromWgQuickConfig: wgQuickConfig) else {
          log("wg-quick config not parseable")
          completionHandler(PacketTunnelProviderError.cantParseWgQuickConfig)
          return
      }

      adapter.start(tunnelConfiguration: tunnelConfiguration) { [weak self] adapterError in
          guard let self = self else { return }
          if let adapterError = adapterError {
              self.log("WireGuard adapter error: \(adapterError.localizedDescription)")
          } else {
              let interfaceName = self.adapter.interfaceName ?? "unknown"
              self.log("Tunnel interface is \(interfaceName)")
          }
          completionHandler(adapterError)
      }
    }
    
    override public func stopTunnel(with reason: NEProviderStopReason, completionHandler: @escaping () -> Void) {
        // Add code here to start the process of stopping the tunnel.
        completionHandler()
    }
    
    override public func handleAppMessage(_ messageData: Data, completionHandler: ((Data?) -> Void)?) {
        // Add code here to handle the message.
        if let handler = completionHandler {
            handler(messageData)
        }
    }
    
    override public func sleep(completionHandler: @escaping () -> Void) {
        // Add code here to get ready to sleep.
        completionHandler()
    }
    
    override public func wake() {
        // Add code here to wake up.
    }
}
