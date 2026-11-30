import { Icon } from "@raycast/api";
import { DeepLinkOnly } from "./lib/transformers";

// TODO: inline view not yet implemented (needs SAN / key type / CA fields and
// two PEM outputs; the desktop tool handles that layout better for now).
export default function Command() {
  return (
    <DeepLinkOnly
      action="x509.generate"
      formTitle="Hostname (common name)"
      submitTitle="Open in Hexkit"
      icon={Icon.Shield}
      placeholder="localhost"
      fieldKind="textfield"
      paramKey="common_name"
      rationale="Generate a self-signed certificate and PKCS#8 key in Hexkit, with SANs, validity, key type (ECDSA, RSA, Ed25519) and a CA option."
    />
  );
}
