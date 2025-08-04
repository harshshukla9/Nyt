import {
  createThirdwebClient,
  getContract,
} from "thirdweb";
import { defineChain } from "thirdweb/chains";

import { inAppWallet, createWallet } from "thirdweb/wallets";
export const client = createThirdwebClient({
  clientId: process.env.NEXT_PUBLIC_THIRDWEB_CLIENT_ID!,
});

//Base sepolia 
//Smart contract of market
export const NotYourTypeContract = getContract({
  client,
  chain: defineChain(128123),
  address: "0xad550e091e8eBa780a4D9e7ca93637685eb62938",
});

//ERC20
export const BaseBettingTokenContract = getContract({
  client,
  chain: defineChain(128123),
  address: "0xd95c8A535De7b002B5F06a1729F7Ea70FF289D01",
});


export const wallets = [
  inAppWallet({
    auth: {
      options: ["google", "email"],
    },
  }),
  createWallet("io.metamask"),
  createWallet("com.coinbase.wallet"),
  createWallet("me.rainbow"),
  createWallet("io.rabby"),
  createWallet("io.zerion.wallet"),
];
