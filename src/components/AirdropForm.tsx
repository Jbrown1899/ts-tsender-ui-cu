"use client"

import InputField from "./Ui/InputField"
import {useState} from "react"
import {chainsToTSender, tsenderAbi, erc20Abi} from "@/constants"
import {useChainId, useConfig, useAccount} from 'wagmi'
import {readContract} from "@wagmi/core"

export default function AirdropForm(){
    const [tokenAddress, setTokenAddress] = useState("")
    const [recipients, setRecipients] = useState("")
    const [amounts, setAmounts] = useState("")
    const chainId = useChainId()
    const config = useConfig()
    const account = useAccount()
    
    async function getApprovedAmount(tSenderAddress:string | null): Promise<number>{
        if(!tSenderAddress){
            alert("No address found, please use a supported chain")
            return 0

        }
        const response = await readContract(config, {
            abi:erc20Abi,
            address: tokenAddress as `0x${string}`,
            functionName: "allowance",
            args: [account.address, tSenderAddress as `0x${string}`]

        })
        return response as number
    }

    async function handleSubmit(){
        //approve the tsender contract to send the tokens
        //if already approved move to next step
        //call the airdop function on the tsender contract
        //wait for the transaction to be mined
        const tSenderAddress = chainsToTSender[chainId]["tsender"]
        const approvedAmount = await getApprovedAmount(tSenderAddress)
        console.log("tSenderAddress", tSenderAddress)
        console.log(chainId)
        console.log(approvedAmount)
    }

    return(
        <div>
            <InputField
                label="Token Address"
                placeholder="0x"
                value={tokenAddress}
                onChange={e => setTokenAddress(e.target.value)}
            />
            <InputField
                label="Recipients"
                placeholder="0x, 0x, 0x, etc"
                value={recipients}
                onChange={e => setRecipients(e.target.value)}
                large={true}
            />
            <InputField
                label="Amounts"
                placeholder="100, 200, 300, etc"
                value={amounts}
                onChange={e => setAmounts(e.target.value)}
                large={true}
            />
            <button onClick={handleSubmit}
                className="px-5 py-2 rounded-lg bg-blue-600 text-white font-medium shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-1 transition">
                Send Tokens
            </button>
        </div>
    )
}