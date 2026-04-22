//SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract BuyMeCoffee {
    // Event to emit when a Memo is created
    event NewMemo(
        address from,
        uint256 timestamp,
        string name,
        string message,
        string tier
    );

    // Memo struct
    struct Memo {
        address from;
        uint256 timestamp;
        string name;
        string message;
        string tier;
    }

    // List of all memos recieved by friends
    Memo[] memos;

    // Mapping to track total contributed by each address (for leaderboard)
    mapping(address => uint256) public totalContributed;
    // Array to track all unique supporters
    address[] public supporters;

    // Address of contract deployer
    address public owner;

    // Deploy logic
    constructor() {
        owner = payable(msg.sender); 
    }
    
    /**
    * @dev buy a coffee for contract owner
    * @param _name name of the coffee buyer
    * @param _message a nice message from the coffee buyer 
    * @param _tier the size of the coffee (Small, Medium, Large)
    */
    function buyCoffee(string memory _name, string memory _message, string memory _tier) public payable {
        require(msg.value > 0, "Can't buy coffee with 0 MATIC.");
        
        // If this is a new supporter, add them to the list
        if (totalContributed[msg.sender] == 0) {
            supporters.push(msg.sender);
        }

        // Update total contribution for this address
        totalContributed[msg.sender] += msg.value;

        // Add the memo to storage
        memos.push(Memo(
            msg.sender,
            block.timestamp,
            _name,
            _message,
            _tier
        ));

        // Emit log event when new memo is created
        emit NewMemo(
            msg.sender,
            block.timestamp,
            _name,
            _message,
            _tier
        );
    }

    /**
    * @dev send the entire balance stored in this contract to the owner
    */
    function withdrawTips() public {
        require(msg.sender == owner, "Only the owner can withdraw tips.");
        (bool success, ) = payable(owner).call{value: address(this).balance}("");
        require(success, "Withdrawal failed.");
    }

    /**
    * @dev retrieve all the unique supporters
    */
    function getSupporters() public view returns(address[] memory){
        return supporters;
    }

    /**
    * @dev retrieve all the memos recieved and stored on the blockchain
    */
    function getMemos() public view returns(Memo[] memory){
        return memos;
    }    
}