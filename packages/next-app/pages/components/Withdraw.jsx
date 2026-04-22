import React, { useRef } from "react";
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
    useDisclosure
} from "@chakra-ui/react";
// Wagmi 
import { useContract, useSigner } from 'wagmi';
// Address + ABI 
import { contractAddress } from '../../utils/contractAddress.js';
import contractABI from '../../contracts/ABI/BuyMeCoffee.json';

export default function Withdraw() {
  const toast = useToast();
  const toastIdRef = useRef();
  const { isOpen, onOpen, onClose } = useDisclosure();

  const signer = useSigner();
  const contractOnMumbai = useContract({
    addressOrName: contractAddress,
    contractInterface: contractABI,
    signerOrProvider: signer.data,
  });

  const withdrawFunds = async () => {
    try {
      // Show initial loading toast
      toastIdRef.current = toast({
        title: "Processing Withdrawal...",
        description: "Please confirm the transaction in your wallet.",
        status: "loading",
        duration: null,
        isClosable: false,
        position: "bottom-right",
      });

      if (contractOnMumbai) {
        const txn = await contractOnMumbai.withdrawTips({ gasLimit: 900000 });
        
        // Update toast status while waiting for block
        toast.update(toastIdRef.current, {
          title: "Mining...",
          description: "Withdrawal sent! Waiting for confirmation.",
          status: "loading",
        });

        await txn.wait();

        // Close loading and show success
        toast.close(toastIdRef.current);
        toast({
          title: "Success!",
          description: "All funds have been transferred to your wallet.",
          status: "success",
          duration: 4000,
          isClosable: true,
          position: "bottom-right",
        });

        onClose();
      } else {
        toast.close(toastIdRef.current);
        alert("Oops! Something went wrong. Please refresh & try again.");
      }
    } catch (error) {
      console.error(error);
      if (toastIdRef.current) toast.close(toastIdRef.current);
      
      const errorMessage = error.reason?.includes("Only the owner") 
        ? "Access Denied: Only the contract owner can withdraw funds."
        : "Transaction failed. Please make sure you are the owner and have enough MATIC in your wallet for the network fee.";

      toast({
        title: "Withdrawal Failed",
        description: errorMessage,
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
        bg={'purple.300'}
        rounded={'full'}
        px={6}
        _hover={{
          bg: 'purple.500',
        }}>
          Withdraw
      </Button>
      {/* Modal Message + Withdraw */}
      <Modal
        isOpen={isOpen}
        onClose={onClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Withdraw Your Crypto 🤑</ModalHeader>
          <ModalCloseButton />
          <ModalBody pb={6}>
            <p>
              <b>Warning:</b> Only the owner can withdraw earnings. If you&apos;re not the owner the transaction will fail!
              <br></br>
              <br></br>
            </p>
          </ModalBody>
          <ModalFooter>
            {/* Withdraw */}
            <Button 
              colorScheme={'pink'}
              bg={'pink.300'} 
              mr={3}
              onClick={()=>withdrawFunds()}
              _hover={{
                bg: 'pink.500',
            }}>
              Withdraw
            </Button>
            {/* Close */}
            <Button onClick={onClose}>Cancel</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}