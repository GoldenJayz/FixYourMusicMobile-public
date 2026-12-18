import type { TurboModule } from 'react-native';
import { TurboModuleRegistry, Platform } from 'react-native';

export interface Spec extends TurboModule {
  multiply(a: number, b: number): number;
  connectToTunnel(wgConfig: String): Promise<Boolean>;
  removeTunnel(): void;
}


export default Platform.OS === 'ios' ? TurboModuleRegistry.getEnforcing<Spec>('Tunnel') : null;;
