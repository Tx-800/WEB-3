import { createWalletClient, custom } from "https://esm.sh/viem@1.19.6";
import { sepolia } from "https://esm.sh/viem@1.19.6/chains";

const connectButton= document.getElementById("connectButton")

let walletClient

 async function connect(params) {
    if (typeof window.ethereum !== "undefined") {
    walletClient= createWalletClient({
        chain: sepolia,
        transport: custom(window.ethereum),
       })
       await walletClient.requestAddresses()
       console.log("Hey")
    }else{
        connectButton.innerHTML="Please install Metamask"
    }
   
}
connectButton.onclick =connect;