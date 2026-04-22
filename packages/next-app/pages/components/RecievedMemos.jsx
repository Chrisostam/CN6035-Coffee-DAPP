import React, { useState, useEffect } from "react";
import {
    Avatar,
    Box,
    chakra,
    Flex,
    SimpleGrid,
    useColorModeValue,
    Badge,
    Text,
    Stack,
    Icon
  } from '@chakra-ui/react';
import { FaQuoteLeft } from 'react-icons/fa';

// Utils & Helpers
import { images } from "../../utils/images"
import formatTimestamp from "../../helpers/formatTimestamp";

// Wagmi & Contracts
import { useContract, useSigner, useAccount } from 'wagmi';
import { contractAddress } from '../../utils/contractAddress.js';
import contractABI from '../../contracts/ABI/BuyMeCoffee.json';

function TestimonialCard(memoInfo) {
  const cardBg = useColorModeValue('white', 'rgba(26, 32, 44, 0.8)');
  const borderColor = useColorModeValue('gray.100', 'gray.700');
  const accentColor = memoInfo.tier === "Large" ? "purple.400" : memoInfo.tier === "Medium" ? "blue.400" : "green.400";

  return (
    <Box
      position="relative"
      bg={cardBg}
      backdropFilter="blur(10px)"
      border="1px solid"
      borderColor={borderColor}
      boxShadow="xl"
      rounded="2xl"
      p={6}
      transition="all 0.3s ease"
      _hover={{ transform: 'translateY(-5px)', boxShadow: '2xl' }}
      overflow="hidden"
    >
      {/* Accent bar */}
      <Box
        position="absolute"
        top={0}
        left={0}
        w="full"
        h="4px"
        bg={accentColor}
      />

      <Stack spacing={4}>
        <Flex justifyContent="space-between" alignItems="center">
          <Flex alignItems="center" gap={3}>
            <Avatar
              src={images[memoInfo.index % 7]}
              size="md"
              border="2px solid"
              borderColor={accentColor}
            />
            <Stack spacing={0}>
              <Text fontWeight="bold" fontSize="md" color={useColorModeValue('gray.700', 'white')}>
                {memoInfo.name}
              </Text>
              <Text fontSize="xs" color="gray.500" noOfLines={1} maxW="150px">
                {memoInfo.from.substring(0, 6)}...{memoInfo.from.substring(38)}
              </Text>
            </Stack>
          </Flex>
          <Badge
            variant="subtle"
            colorScheme={memoInfo.tier === "Large" ? "purple" : memoInfo.tier === "Medium" ? "blue" : "green"}
            px={3}
            py={1}
            rounded="full"
            fontSize="xs"
            textTransform="uppercase"
          >
            {memoInfo.tier}
          </Badge>
        </Flex>

        <Box position="relative">
          <Icon
            as={FaQuoteLeft}
            position="absolute"
            top={-2}
            left={-2}
            fontSize="3xl"
            color={useColorModeValue('gray.50', 'gray.700')}
            zIndex={0}
          />
          <Text
            position="relative"
            zIndex={1}
            fontSize="sm"
            color={useColorModeValue('gray.600', 'gray.300')}
            fontStyle="italic"
            lineHeight="tall"
          >
            &quot;{memoInfo.message}&quot;
          </Text>
        </Box>

        <Flex justifyContent="flex-end" pt={2} borderTop="1px solid" borderColor={borderColor}>
          <Text fontSize="10px" color="gray.500" fontWeight="bold" textTransform="uppercase" letterSpacing="wider">
            {formatTimestamp(memoInfo.timestamp)}
          </Text>
        </Flex>
      </Stack>
    </Box>
  );
}
  
  export default function RecievedMemos() {
    const { isConnected } = useAccount();
    const [memos, setMemos] = useState(null);
    const signer = useSigner();
    const contractOnMumbai = useContract({
      addressOrName: contractAddress,
      contractInterface: contractABI,
      signerOrProvider: signer.data,
    });

  const getMemos = async () => {
    try {
      if (contractOnMumbai && isConnected) {        
        console.log("fetching memos from the blockchain..");
        const res = await contractOnMumbai.getMemos();
        console.log("fetched!");
        setMemos(res);
      } else {
        console.log("Metamask is not connected");
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
      if(isConnected){
        getMemos();
      }
  }, [isConnected, getMemos]);


    return (
      <Flex
        textAlign={'center'}
        pt={10}
        justifyContent={'center'}
        direction={'column'}
        width={'full'}>
        <Box width={{ base: 'full', sm: 'lg', lg: 'xl' }} margin={'auto'}>
            <chakra.h3
                fontFamily={'Work Sans'}
                fontWeight={'bold'}
                fontSize={20}
                textTransform={'uppercase'}
                color={'purple.400'}>
                All Coffees Recieved ☕️
            </chakra.h3>
        </Box>
        <SimpleGrid
            columns={{ base: 1, xl: 2 }}
            spacing={'20'}
            mt={16}
            mx={'auto'}>
        {memos && memos.map((memoInfo, index) => (
          <TestimonialCard {...memoInfo} key={index} index={index}/>
        ))}
        </SimpleGrid>
      </Flex>
    );
  }