import React, { useState, useRef } from "react";
import { 
    Modal, 
    ModalOverlay, 
    ModalContent, 
    ModalHeader, 
    ModalCloseButton,
    ModalBody,
    ModalFooter,
    Button,
    useToast, 
    useDisclosure,
    FormControl,
    FormLabel,
    Input
} from "@chakra-ui/react";
// Wagmi 
import { useContract, useSigner, useAccount } from 'wagmi';
// Address + ABI 
import { contractAddress } from '../../utils/contractAddress.js';
import contractABI from '../../contracts/ABI/BuyMeCoffee.json';
// Ethers
import { ethers } from "ethers";

export default function SubmitDonation() {
  const toast = useToast();
  const toastIdRef = useRef();
  const [name, setName] = useState(null);
  const [memo, setMemo] = useState(null);
  const { isOpen, onOpen, onClose } = useDisclosure();

  const { isConnected } = useAccount();
  const { data: signer } = useSigner();
  const contractOnMumbai = useContract({
    addressOrName: contractAddress,
    contractInterface: contractABI,
    signerOrProvider: signer,
  });

  const buyACoffee = async (tier) => {
    try {
      if (!isConnected) {
        toast({
          title: "Connect Wallet",
          description: "Please connect your wallet first!",
          status: "warning",
          duration: 3000,
          isClosable: true,
        });
        return;
      }

      // Show initial loading toast
      toastIdRef.current = toast({
        title: "Waiting...",
        description: "Please confirm the transaction in your wallet.",
        status: "loading",
        duration: null,
        isClosable: false,
        position: "bottom-right",
      });

      if (contractOnMumbai) {
        let deposit;
        if(tier === "Small") {
          deposit = ethers.utils.parseEther("0.001");
        } else if (tier === "Medium") {
          deposit = ethers.utils.parseEther("0.003");
        } else {
          deposit = ethers.utils.parseEther("0.005");
        }

        const txn = await contractOnMumbai.buyCoffee(name, memo, tier, { value: deposit, gasLimit: 900000 });
        
        // Update toast status while waiting for block
        toast.update(toastIdRef.current, {
          title: "Mining...",
          description: "Transaction sent! Waiting for confirmation.",
          status: "loading",
        });

        await txn.wait();

        // Close loading and show success
        toast.close(toastIdRef.current);
        toast({
          title: "Success!",
          description: `Your ${tier} coffee has been sent!`,
          status: "success",
          duration: 4000,
          isClosable: true,
          position: "bottom-right",
        });

        onClose();
      } else {
        toast.close(toastIdRef.current);
        alert("Contract connection failed. Please make sure your wallet is connected to Localhost 8545.");
      }
    } catch (error) {
      console.error(error);
      if (toastIdRef.current) toast.close(toastIdRef.current);
      toast({
        title: "Transaction Failed",
        description: error.reason || "Make sure you have enough MATIC and are on the right network.",
        status: "error",
        duration: 5000,
        isClosable: true,
        position: "bottom-right",
      });
    }
  }

  return (
    <>
      <Button
        onClick={onOpen}
        colorScheme={'pink'}
        bg={'pink.300'}
        rounded={'full'}
        px={6}
        _hover={{
          bg: 'pink.500',
        }}>
          Send Coffee
      </Button>
      {/* Modal Form */}
      <Modal
        isOpen={isOpen}
        onClose={onClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Send Coffee ☕️</ModalHeader>
          <ModalCloseButton />
          <ModalBody pb={6}>
            <p>
              Small Coffee = 0.001 MATIC
              <br></br>
              Medium Coffee = 0.003 MATIC
              <br></br>
              Large Coffee = 0.005 MATIC
              <br></br>
              <br></br>
            </p>
            {/* Q1 */}
            <FormControl>
              <FormLabel><b>From</b></FormLabel>
              <Input onChange={(e)=>setName(e.target.value)} placeholder='Your Name' />
            </FormControl>
            {/* Q2 */}
            <FormControl mt={4}>
              <FormLabel><b>Memo</b></FormLabel>
              <Input onChange={(e)=>setMemo(e.target.value)} placeholder='Type a Short Message' />
            </FormControl>
          </ModalBody>
          <ModalFooter>
            {/* Donate Small Coffee */}
            <Button 
              colorScheme={'pink'}
              bg={'pink.100'} 
              color={'pink.700'}
              mr={2}
              size="sm"
              onClick={()=>buyACoffee("Small")}
              _hover={{
                bg: 'pink.200',
            }}>
              Small
            </Button>
            {/* Donate Medium Coffee */}
            <Button 
              colorScheme={'pink'}
              bg={'pink.300'} 
              mr={2}
              size="md"
              onClick={()=>buyACoffee("Medium")}
              _hover={{
                bg: 'pink.400',
            }}>
              Medium
            </Button>
            {/* Donate Large Coffee*/}
            <Button 
              colorScheme={'pink'}
              bg={'pink.500'} 
              color={'white'}
              mr={2}
              size="lg"
              onClick={()=>buyACoffee("Large")}
              _hover={{
                bg: 'pink.600',
            }}>
              Large
            </Button>
            <Button onClick={onClose} variant="ghost">Cancel</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}