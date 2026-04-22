import { chain, createClient, configureChains } from "wagmi";
import { getDefaultWallets } from "@rainbow-me/rainbowkit";
import { alchemyProvider } from "wagmi/providers/alchemy";
import { publicProvider } from "wagmi/providers/public";

const providers = [];
if (process.env.NEXT_PUBLIC_ALCHEMY_ID) {
  providers.push(alchemyProvider({ apiKey: process.env.NEXT_PUBLIC_ALCHEMY_ID }));
}
providers.push(publicProvider());

export const { chains, provider } = configureChains(
  [
    chain.localhost,
    chain.hardhat
  ],
  providers
);
const { connectors } = getDefaultWallets({
  appName: "Buy Me A Coffee",
  chains,
});
export const wagmiClient = createClient({
  // autoConnect: true,
  connectors,
  provider,
});
