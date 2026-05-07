let count = 1;
const price = 0.05;

// Elements
const qtyText = document.getElementById('qty');
const mintBtn = document.getElementById('mint-btn');

// Counter Logic
document.getElementById('plus').onclick = () => { if(count < 10) count++; qtyText.innerText = count; };
document.getElementById('minus').onclick = () => { if(count > 1) count--; qtyText.innerText = count; };

// Minting Logic
mintBtn.onclick = async () => {
    if (typeof window.ethereum !== 'undefined') {
        const provider = new ethers.providers.Web3Provider(window.ethereum);
        await provider.send("eth_requestAccounts", []);
        const signer = provider.getSigner();

        // Address of your deployed LuminaNFT contract
        const contractAddress = "0xYourContractAddressHere";
        const abi = [ "function mint(uint256 quantity) external payable" ];
        
        const contract = new ethers.Contract(contractAddress, abi, signer);

        try {
            const tx = await contract.mint(count, {
                value: ethers.utils.parseEther((price * count).toString())
            });
            mintBtn.innerText = "Processing...";
            await tx.wait();
            alert("Artifact Acquired!");
            mintBtn.innerText = "MINT NOW";
        } catch (err) {
            console.error(err);
            alert("Mint Failed");
        }
    } else {
        alert("Please install MetaMask");
    }
};
