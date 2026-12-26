import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { create, fromBinary, toBinary } from "@bufbuild/protobuf";
import {
  ConfigSchema,
  NetworkSchema,
  Relay_names,
  Relay_states,
  RelaySchema,
} from "../ts/domopool_pb.ts";

const require = createRequire(import.meta.url);
const js = require("..") as {
  Network: {
    new (): {
      setDhcp(value: boolean): void;
      setIp(value: string): void;
      setNetmask(value: string): void;
      setGateway(value: string): void;
      setDns(value: string): void;
      setAllowPost(value: boolean): void;
      serializeBinary(): Uint8Array;
    };
    deserializeBinary(bytes: Uint8Array): {
      getIp(): string;
      getAllowPost(): boolean;
    };
  };
  Relay: {
    new (): {
      setState(value: number): void;
      setRelay(value: number): void;
      setDuration(value: number): void;
      serializeBinary(): Uint8Array;
    };
    deserializeBinary(bytes: Uint8Array): {
      getState(): number;
      getRelay(): number;
      getDuration(): number;
    };
  };
  Relay_states: { START: number };
  Relay_names: { FILTER: number };
};

const network = create(NetworkSchema, {
  dhcp: true,
  ip: "192.168.100.100",
  netmask: "255.255.255.0",
  gateway: "192.168.100.1",
  dns: "192.168.100.53",
  allowPost: true,
});
const decodedNetwork = fromBinary(NetworkSchema, toBinary(NetworkSchema, network));
assert.equal(decodedNetwork.ip, "192.168.100.100");
assert.equal(decodedNetwork.allowPost, true);

const relay = create(RelaySchema, {
  state: Relay_states.start,
  relay: Relay_names.filter,
  duration: 30,
});
const decodedRelay = fromBinary(RelaySchema, toBinary(RelaySchema, relay));
assert.equal(decodedRelay.state, Relay_states.start);
assert.equal(decodedRelay.relay, Relay_names.filter);
assert.equal(decodedRelay.duration, 30);

const config = create(ConfigSchema, {
  network: { ip: "192.168.100.100" },
});
const decodedConfig = fromBinary(ConfigSchema, toBinary(ConfigSchema, config));
assert.equal(decodedConfig.network?.ip, "192.168.100.100");

const jsNetwork = new js.Network();
jsNetwork.setDhcp(true);
jsNetwork.setIp("192.168.100.100");
jsNetwork.setNetmask("255.255.255.0");
jsNetwork.setGateway("192.168.100.1");
jsNetwork.setDns("192.168.100.53");
jsNetwork.setAllowPost(true);
const fromJs = fromBinary(NetworkSchema, jsNetwork.serializeBinary());
assert.equal(fromJs.ip, "192.168.100.100");
assert.equal(fromJs.allowPost, true);

const jsFromTs = js.Network.deserializeBinary(toBinary(NetworkSchema, network));
assert.equal(jsFromTs.getIp(), "192.168.100.100");
assert.equal(jsFromTs.getAllowPost(), true);

const jsRelay = new js.Relay();
jsRelay.setState(js.Relay_states.START);
jsRelay.setRelay(js.Relay_names.FILTER);
jsRelay.setDuration(30);
const relayFromJs = fromBinary(RelaySchema, jsRelay.serializeBinary());
assert.equal(relayFromJs.state, Relay_states.start);
assert.equal(relayFromJs.relay, Relay_names.filter);

const jsRelayFromTs = js.Relay.deserializeBinary(toBinary(RelaySchema, relay));
assert.equal(jsRelayFromTs.getState(), js.Relay_states.START);
assert.equal(jsRelayFromTs.getRelay(), js.Relay_names.FILTER);
assert.equal(jsRelayFromTs.getDuration(), 30);

console.log("typescript protobuf roundtrip ok");
