import React, { useState, useEffect } from "react";
import { ethers } from "ethers";
import {
    Box,
    chakra,
    Flex,
    Table,
    Thead,
    Tbody,
    Tr,
    Th,
    Td,
    TableContainer,
    Avatar,
    Text,
    useColorModeValue,
    Heading,
    Spinner,
    Button
} from '@chakra-ui/react';
// Wagmi 
import { useContract, useProvider, useAccount } from 'wagmi';
// Address
import { contractAddress } from '../../utils/contractAddress.js';

// INLINED ABI to bypass caching issues
const contractABI = [
  {
    "inputs": [],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": false,
        "internalType": "address",
        "name": "from",
        "type": "address"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "timestamp",
        "type": "uint256"
      },
      {
        "indexed": false,
        "internalType": "string",
        "name": "name",
        "type": "string"
      },
      {
        "indexed": false,
        "internalType": "string",
        "name": "message",
        "type": "string"
      },
      {
        "indexed": false,
        "internalType": "string",
        "name": "tier",
        "type": "string"
      }
    ],
    "name": "NewMemo",
    "type": "event"
  },
  {
    "inputs": [
      {
        "internalType": "string",
        "name": "_name",
        "type": "string"
      },
      {
        "internalType": "string",
        "name": "_message",
        "type": "string"
      },
      {
        "internalType": "string",
        "name": "_tier",
        "type": "string"
      }
    ],
    "name": "buyCoffee",
    "outputs": [],
    "stateMutability": "payable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getMemos",
    "outputs": [
      {
        "components": [
          {
            "internalType": "address",
            "name": "from",
            "type": "address"
          },
          {
            "internalType": "uint256",
            "name": "timestamp",
            "type": "uint256"
          },
          {
            "internalType": "string",
            "name": "name",
            "type": "string"
          },
          {
            "internalType": "string",
            "name": "message",
            "type": "string"
          },
          {
            "internalType": "string",
            "name": "tier",
            "type": "string"
          }
        ],
        "internalType": "struct BuyMeCoffee.Memo[]",
        "name": "",
        "type": "tuple[]"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getSupporters",
    "outputs": [
      {
        "internalType": "address[]",
        "name": "",
        "type": "address[]"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "name": "supporters",
    "outputs": [
      {
        "internalType": "address",
        "name": "",
        "type": "address"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "",
        "type": "address"
      }
    ],
    "name": "totalContributed",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "withdrawTips",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  }
];

// Ethers


export default function Leaderboard() {
    const { isConnected } = useAccount();
    const [leaders, setLeaders] = useState([]);
    const [loading, setLoading] = useState(false);
    const provider = useProvider();
    
    const getLeaderboard = async () => {
        console.log("getLeaderboard() function triggered");
        try {
            // Create contract manually with ethers to ensure it uses the latest ABI
            const contract = new ethers.Contract(contractAddress, contractABI, provider);
            
            if (contract) {
                console.log("Contract initialized manually with ethers!");
                setLoading(true);
                const supporters = await contract.getSupporters();
                console.log("Supporters found on blockchain:", supporters);
                
                const supporterData = await Promise.all(
                    supporters.map(async (address) => {
                        const amount = await contract.totalContributed(address);
                        return {
                            address,
                            amount: ethers.utils.formatEther(amount)
                        };
                    })
                );
                console.log("Mapped Supporter Data:", supporterData);

                // Sort by amount descending and take top 5
                const sorted = supporterData
                    .sort((a, b) => parseFloat(b.amount) - parseFloat(a.amount))
                    .slice(0, 5);

                setLeaders(sorted);
                setLoading(false);
            } else {
                console.log("Contract is NOT ready yet");
            }
        } catch (error) {
            console.error("Leaderboard fetch error:", error);
            setLoading(false);
        }
    };

    useEffect(() => {
        console.log("Leaderboard useEffect triggered on mount");
        getLeaderboard();
        const interval = setInterval(() => {
            getLeaderboard();
        }, 5000);
        return () => clearInterval(interval);
    }, [provider]);

    // Removed the isConnected check to allow viewing while disconnected
    // if (!isConnected) return null;

    return (
        <Flex
            textAlign={'center'}
            pt={10}
            pb={10}
            justifyContent={'center'}
            direction={'column'}
            width={'full'}>
            <Box width={{ base: 'full', sm: 'lg', lg: 'xl' }} margin={'auto'}>
                <Flex align="center" justify="center" mb={6}>
                    <chakra.h3
                        fontFamily={'Work Sans'}
                        fontWeight={'bold'}
                        fontSize={20}
                        textTransform={'uppercase'}
                        mr={4}
                        color={'pink.400'}>
                        Top Supporters 🏆
                    </chakra.h3>
                    <Button size="xs" onClick={getLeaderboard} isLoading={loading} colorScheme="pink" variant="outline">
                        Refresh
                    </Button>
                </Flex>
                
                {loading && leaders.length === 0 ? (
                    <Spinner color="pink.500" />
                ) : (
                    <TableContainer bg={useColorModeValue('white', 'gray.800')} rounded="xl" boxShadow="lg">
                        <Table variant='simple'>
                            <Thead>
                                <Tr>
                                    <Th>Rank</Th>
                                    <Th>Supporter</Th>
                                    <Th isNumeric>Total MATIC</Th>
                                </Tr>
                            </Thead>
                            <Tbody>
                                {leaders.map((leader, index) => (
                                    <Tr key={leader.address}>
                                        <Td fontWeight="bold">#{index + 1}</Td>
                                        <Td title={leader.address}>
                                            <Flex align="center">
                                                <Avatar size="xs" mr={2} />
                                                <Text fontSize="sm" isTruncated maxW="150px">
                                                    {leader.address.substring(0, 6)}...{leader.address.substring(38)}
                                                </Text>
                                            </Flex>
                                        </Td>
                                        <Td isNumeric fontWeight="bold" color="pink.500">
                                            {parseFloat(leader.amount).toFixed(3)}
                                        </Td>
                                    </Tr>
                                ))}
                                {leaders.length === 0 && (
                                    <Tr>
                                        <Td colSpan={3} textAlign="center">
                                            No supporters found yet.<br/>
                                            Try sending a coffee!
                                        </Td>
                                    </Tr>
                                )}
                            </Tbody>
                        </Table>
                    </TableContainer>
                )}
            </Box>
        </Flex>
    );
}
