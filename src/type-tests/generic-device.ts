import type {
    BluetoothLowEnergy,
    Cloud,
    ComponentLike,
    DevicePower,
    Ethernet,
    GenericDevice,
    HtUi,
    Mqtt,
    OutboundWebSocket,
    System,
    Ui,
    WiFi,
} from '../index';
import { GenericDevice as GenericDeviceBase } from '../index';

// Existing custom generic devices may implement the original broad signature.
export class CustomGenericDevice extends GenericDeviceBase {
    override getComponent(key: string): ComponentLike | undefined {
        return super.getComponent(key);
    }
}

// Compiled by cq:tsc; these functions are not executed.
export function checkKnownServiceInference(device: GenericDevice): void {
    const wifi = device.get('wifi');
    const cloud = device.get('cloud');
    const typedWifi: WiFi = wifi;
    const typedCloud: Cloud = cloud;
    const system: System = device.get('sys');
    const ethernet: Ethernet = device.get('eth');
    const ble: BluetoothLowEnergy = device.get('ble');
    const mqtt: Mqtt = device.get('mqtt');
    const ws: OutboundWebSocket = device.get('ws');
    const ui: Ui = device.get('ui');
    const htUi: HtUi = device.get('ht_ui');
    const power: DevicePower = device.get('devicepower:0');
    void [typedWifi, typedCloud, system, ethernet, ble, mqtt, ws, ui, htUi, power];
    void wifi.scan();
    void cloud.setConfig({ enable: true });
    // @ts-expect-error Cloud enable must be a boolean.
    void cloud.setConfig({ enable: 'true' });
    // @ts-expect-error The WiFi scan response is not a string.
    const incorrect: PromiseLike<string> = wifi.scan();
    void incorrect;
    const unknown: ComponentLike = device.get('vendor:5');
    void unknown;
}
