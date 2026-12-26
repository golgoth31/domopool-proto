#!/usr/bin/env node
"use strict";

const assert = require("node:assert/strict");
const proto = require("..");

function roundtrip(Message, fill) {
  const message = new Message();
  fill(message);
  const decoded = Message.deserializeBinary(message.serializeBinary());
  assert.deepEqual(decoded.toObject(), message.toObject());
  return decoded;
}

roundtrip(proto.Network, (message) => {
  message.setDhcp(true);
  message.setIp("192.168.100.100");
  message.setNetmask("255.255.255.0");
  message.setGateway("192.168.100.1");
  message.setDns("192.168.100.53");
  message.setAllowPost(true);
});

roundtrip(proto.Relay, (message) => {
  message.setState(proto.Relay_states.START);
  message.setRelay(proto.Relay_names.FILTER);
  message.setDuration(30);
});

const config = new proto.Config();
const network = new proto.Network();
network.setIp("192.168.100.100");
config.setNetwork(network);
const decoded = proto.Config.deserializeBinary(config.serializeBinary());
assert.equal(decoded.getNetwork().getIp(), "192.168.100.100");
assert.equal(proto.Relay_states.START, 1);
assert.equal(proto.Relay_names.FILTER, 0);

console.log("javascript protobuf roundtrip ok");
