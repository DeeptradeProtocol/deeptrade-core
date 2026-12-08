import { MultiSigPublicKey } from "@mysten/sui/multisig";
import { PublicKey } from "@mysten/sui/cryptography";
import { publicKeyFromSuiBytes } from "@mysten/sui/verify";
/**
 * Creates a public key instance from a Sui-standard Base64 string.
 * @param pk - The Base64-encoded, flagged public key.
 * @returns A PublicKey instance.
 */
export function getPublicKey(pk: string): PublicKey {
  return publicKeyFromSuiBytes(pk);
}

/**
 * Derives a multisig address from the provided public keys, weights, and threshold.
 * @returns The derived multisig address.
 */
export function deriveMultisigAddress(publicKeys: PublicKey[], weights: number[], threshold: number): string {
  const multisigPublicKey = MultiSigPublicKey.fromPublicKeys({
    publicKeys: publicKeys.map((pk, i) => ({
      publicKey: pk,
      weight: weights[i],
    })),
    threshold,
  });

  return multisigPublicKey.toSuiAddress();
}
