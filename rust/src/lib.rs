pub mod domopool;

#[cfg(test)]
mod tests {
    use protobuf::{EnumOrUnknown, Message};

    use super::domopool::{Config, Network, Relay, Relay_names, Relay_states};

    #[test]
    fn network_roundtrip_preserves_fields() {
        let mut message = Network::new();
        message.dhcp = true;
        message.ip = "192.0.2.10".into();
        message.netmask = "255.255.255.0".into();
        message.gateway = "192.0.2.1".into();
        message.dns = "192.0.2.53".into();
        message.allow_post = true;

        let bytes = message.write_to_bytes().expect("encode Network");
        let decoded = Network::parse_from_bytes(&bytes).expect("decode Network");

        assert_eq!(decoded, message);
    }

    #[test]
    fn config_roundtrip_preserves_nested_messages_and_enums() {
        let mut network = Network::new();
        network.ip = "192.0.2.10".into();

        let mut relay = Relay::new();
        relay.state = EnumOrUnknown::new(Relay_states::start);
        relay.relay = EnumOrUnknown::new(Relay_names::filter);
        relay.duration = 30;

        let mut config = Config::new();
        config.network = protobuf::MessageField::some(network.clone());

        let decoded_config =
            Config::parse_from_bytes(&config.write_to_bytes().expect("encode Config"))
                .expect("decode Config");
        let decoded_relay =
            Relay::parse_from_bytes(&relay.write_to_bytes().expect("encode Relay"))
                .expect("decode Relay");

        assert_eq!(decoded_config.network.as_ref(), Some(&network));
        assert_eq!(decoded_relay, relay);
    }
}
