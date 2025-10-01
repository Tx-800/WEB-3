import {
  createWalletClient,
  custom,
  createPublicClient,
  parseEther,
  defineChain
} from "https://esm.sh/viem@1.19.6";

import { contractAddress, coffeabi } from "./constant-js.js";

const anvil = defineChain({
  id: 31337,
  name: "Anvil",
  nativeCurrency: {
    name: "Ethereum",
    symbol: "ETH",
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: ["http://127.0.0.1:8545"],
    },
  },
});

const connectButton = document.getElementById("connectButton");
const fundButton = document.getElementById("fundButton");
const ethAmountInput = document.getElementById("ethAmount");

let publicClient;
let walletClient;

async function connect() {
  if (typeof window.ethereum !== "undefined") {
    walletClient = createWalletClient({
      chain: anvil,
      transport: custom(window.ethereum),
    });
    await walletClient.requestAddresses();
    console.log("Connected");
    connectButton.innerHTML = "Connected";
  } else {
    connectButton.innerHTML = "Please install MetaMask";
  }
}

async function fund() {
  const ethAmount = ethAmountInput.value;
  console.log(`Funding with ${ethAmount}`);

  if (typeof window.ethereum !== "undefined") {
    walletClient = createWalletClient({
      chain: anvil,
      transport: custom(window.ethereum),
    });

    publicClient = createPublicClient({
      chain: anvil,
      transport: custom(window.ethereum),
    });

    const [ConnectedAccount] = await walletClient.requestAddresses();

    // Optional: check that it's really a contract
    const code = await publicClient.getBytecode({ address: contractAddress });
    if (!code || code === "0x") {
      console.error("❌ Provided address is not a contract!");
      return;
    }

    const { request } = await publicClient.simulateContract({
      address: contractAddress,
      abi: coffeabi,
      functionName: "fund",
      account: ConnectedAccount,
      value: parseEther(ethAmount),
    });

    const hash = await walletClient.writeContract(request);
    console.log("Transaction hash:", hash);
      console.log(request)
  } else {
    connectButton.innerHTML = "Please install MetaMask";
  }

}

connectButton.onclick = connect;
fundButton.onclick = fund;
